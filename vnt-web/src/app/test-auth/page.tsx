import Link from 'next/link';

export default function TestAuthPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white shadow rounded-lg p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            Test Authentication Flow
          </h1>

          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-2">
                Authentication Test Links
              </h2>
              <div className="space-y-2">
                <div>
                  <Link
                    href="/admin/login"
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    Go to Admin Login
                  </Link>
                  <span className="ml-3 text-sm text-gray-500">
                    Test login page (should be accessible)
                  </span>
                </div>

                <div>
                  <Link
                    href="/admin"
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                  >
                    Go to Admin Dashboard
                  </Link>
                  <span className="ml-3 text-sm text-gray-500">
                    Test protected route (should redirect to login if not
                    authenticated)
                  </span>
                </div>

                <div>
                  <Link
                    href="/admin/tours"
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    Go to Tours Management
                  </Link>
                  <span className="ml-3 text-sm text-gray-500">
                    Test another protected route
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t pt-4">
              <h2 className="text-lg font-semibold text-gray-800 mb-2">
                Test Credentials
              </h2>
              <div className="bg-gray-50 p-4 rounded-md">
                <p className="text-sm text-gray-700">
                  <strong>Email:</strong> admin@example.com
                </p>
                <p className="text-sm text-gray-700">
                  <strong>Password:</strong> admin123
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  Note: These are placeholder credentials. In a real
                  application, you would use actual Strapi user credentials.
                </p>
              </div>
            </div>

            <div className="border-t pt-4">
              <h2 className="text-lg font-semibold text-gray-800 mb-2">
                Expected Behavior
              </h2>
              <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                <li>
                  Accessing protected routes without authentication should
                  redirect to login
                </li>
                <li>
                  Login page should allow authentication with valid credentials
                </li>
                <li>
                  After successful login, user should be redirected to dashboard
                </li>
                <li>Navigation between admin pages should work seamlessly</li>
                <li>Logout should clear session and redirect to login</li>
                <li>Invalid/expired sessions should automatically logout</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
