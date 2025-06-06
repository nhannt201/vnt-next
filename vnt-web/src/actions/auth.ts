'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SignJWT, jwtVerify } from 'jose';
import type {
  AuthLoginResponse,
  SessionPayload,
  LoginResult,
} from '@/types/auth';

const secretKey: string = process.env.AUTH_SECRET || 'your-secret-key-here';
const key: Uint8Array = new TextEncoder().encode(secretKey);

export async function encrypt(payload: SessionPayload): Promise<string> {
  return await new SignJWT(payload as unknown as Record<string, unknown>)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('24h')
    .sign(key);
}

export async function decrypt(input: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(input, key, {
      algorithms: ['HS256'],
    });
    return payload as unknown as SessionPayload;
  } catch {
    return null;
  }
}

export async function loginAction(formData: FormData): Promise<LoginResult> {
  try {
    const identifier: string = formData.get('identifier') as string;
    const password: string = formData.get('password') as string;

    if (!identifier || !password) {
      return { success: false, error: 'Vui lòng nhập đầy đủ thông tin' };
    }

    // Call Strapi authentication API
    const response: Response = await fetch(
      `${process.env.STRAPI_API_URL || 'http://localhost:1337/api'}/auth/local`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          identifier,
          password,
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      return {
        success: false,
        error: errorData.error?.message || 'Đăng nhập không thành công',
      };
    }

    const authData: AuthLoginResponse = await response.json();

    // Check if user has admin privileges (you can customize this logic)
    if (!authData.user.confirmed || authData.user.blocked) {
      return {
        success: false,
        error: 'Tài khoản không có quyền truy cập hoặc đã bị khóa',
      };
    }

    // Create session
    const expires: Date = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
    const session: string = await encrypt({
      user: authData.user,
      jwt: authData.jwt,
      expires: expires.getTime(),
    });

    // Set cookie
    const cookieStore = await cookies();
    cookieStore.set('admin-session', session, {
      expires,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
    });

    return { success: true };
  } catch (error: unknown) {
    console.error('Login error:', error);
    return {
      success: false,
      error: 'Có lỗi xảy ra trong quá trình đăng nhập',
    };
  }
}

export async function logoutAction(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete('admin-session');
  redirect('/admin/login');
}

export async function getSession(): Promise<SessionPayload | null> {
  try {
    const cookieStore = await cookies();
    const session: string | undefined = cookieStore.get('admin-session')?.value;

    if (!session) return null;

    const payload: SessionPayload | null = await decrypt(session);

    // Check if session is expired
    if (!payload || (payload.expires && Date.now() > payload.expires)) {
      // Clear invalid session but don't redirect here
      // Let middleware handle the redirect
      try {
        cookieStore.delete('admin-session');
      } catch {
        // Ignore cookie deletion errors
      }
      return null;
    }
    return payload;
  } catch (error) {
    console.log('getSession error:', error);
    return null;
  }
}

export async function verifySession(): Promise<SessionPayload> {
  const session: SessionPayload | null = await getSession();

  if (!session) {
    redirect('/admin/login');
  }

  return session;
}
