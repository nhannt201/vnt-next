import { getSession } from '@/actions/auth';
import { cookies } from 'next/headers';

export default async function AdminDebugPage() {
  const session = await getSession();
  const cookieStore = await cookies();
  const rawCookie = cookieStore.get('admin-session')?.value;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white shadow rounded-lg p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            Admin Debug Info
          </h1>

          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-2">
                Raw Cookie Value
              </h2>
              <pre className="bg-gray-100 p-4 rounded text-sm overflow-auto">
                {rawCookie || 'No cookie found'}
              </pre>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-2">
                Parsed Session
              </h2>
              <pre className="bg-gray-100 p-4 rounded text-sm overflow-auto">
                {session
                  ? JSON.stringify(session, null, 2)
                  : 'No session found'}
              </pre>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-2">
                Session Status
              </h2>
              <div className="space-y-2">
                <p>
                  <span className="font-medium">Has Session:</span>{' '}
                  <span className={session ? 'text-green-600' : 'text-red-600'}>
                    {session ? 'Yes' : 'No'}
                  </span>
                </p>
                {session && (
                  <>
                    <p>
                      <span className="font-medium">User:</span>{' '}
                      {session.user?.username || 'Unknown'}
                    </p>
                    <p>
                      <span className="font-medium">Expires:</span>{' '}
                      {session.expires
                        ? new Date(session.expires).toLocaleString()
                        : 'Unknown'}
                    </p>
                    <p>
                      <span className="font-medium">Is Expired:</span>{' '}
                      <span
                        className={
                          session.expires && Date.now() > session.expires
                            ? 'text-red-600'
                            : 'text-green-600'
                        }
                      >
                        {session.expires && Date.now() > session.expires
                          ? 'Yes'
                          : 'No'}
                      </span>
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
