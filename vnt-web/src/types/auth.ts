export interface AuthLoginPayload {
  identifier: string;
  password: string;
}

export interface AuthUser {
  id: number;
  documentId: string;
  username: string;
  email: string;
  provider: string;
  confirmed: boolean;
  blocked: boolean;
  createdAt: string | null;
  updatedAt: string | null;
  publishedAt: string | null;
}

export interface AuthLoginResponse {
  jwt: string;
  user: AuthUser;
}

export interface SessionPayload {
  user: AuthUser;
  jwt: string;
  expires: number;
}

export interface LoginResult {
  success: boolean;
  error?: string;
}
