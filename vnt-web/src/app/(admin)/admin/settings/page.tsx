// Force dynamic rendering for admin routes that use cookies/session
export const dynamic = 'force-dynamic';

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">
          Cài đặt hệ thống
        </h1>
        <p className="mt-2 text-sm text-gray-700">
          Quản lý các cài đặt và cấu hình hệ thống
        </p>
      </div>

      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Cài đặt chung
          </h3>
          <div className="mt-5">
            <p className="text-sm text-gray-500">
              Chức năng này sẽ được phát triển trong phiên bản tiếp theo.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
