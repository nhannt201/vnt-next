export default function AdminDashboardTemplate() {
  const stats = [
    {
      name: 'Tổng số vé',
      value: '1,247',
      change: '+12%',
      changeType: 'increase',
    },
    {
      name: 'Doanh thu hôm nay',
      value: '₫45,2M',
      change: '+5.2%',
      changeType: 'increase',
    },
    {
      name: 'Khách hàng mới',
      value: '89',
      change: '+23%',
      changeType: 'increase',
    },
    { name: 'Đặt chỗ chờ', value: '12', change: '-8%', changeType: 'decrease' },
  ];

  const recentBookings = [
    {
      id: 'VNT001',
      customer: 'Nguyễn Văn A',
      route: 'SGN → HAN',
      date: '2025-06-10',
      status: 'confirmed',
      amount: '₫2,500,000',
    },
    {
      id: 'VNT002',
      customer: 'Trần Thị B',
      route: 'HAN → DAD',
      date: '2025-06-12',
      status: 'pending',
      amount: '₫1,800,000',
    },
    {
      id: 'VNT003',
      customer: 'Lê Văn C',
      route: 'SGN → PQC',
      date: '2025-06-15',
      status: 'confirmed',
      amount: '₫3,200,000',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">
          Trang tổng quan
        </h1>
        <p className="mt-2 text-sm text-gray-700">
          Xem tổng quan về hoạt động kinh doanh của bạn
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.name}
            className="relative bg-white pt-5 px-4 pb-12 sm:pt-6 sm:px-6 shadow rounded-lg overflow-hidden"
          >
            <dt>
              <p className="text-sm font-medium text-gray-500 truncate">
                {item.name}
              </p>
            </dt>
            <dd className="pb-6 flex items-baseline sm:pb-7">
              <p className="text-2xl font-semibold text-gray-900">
                {item.value}
              </p>
              <p
                className={`ml-2 flex items-baseline text-sm font-semibold ${
                  item.changeType === 'increase'
                    ? 'text-green-600'
                    : 'text-red-600'
                }`}
              >
                <svg
                  className={`self-center flex-shrink-0 h-5 w-5 ${
                    item.changeType === 'increase'
                      ? 'text-green-500'
                      : 'text-red-500'
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  {item.changeType === 'increase' ? (
                    <path
                      fillRule="evenodd"
                      d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z"
                      clipRule="evenodd"
                    />
                  ) : (
                    <path
                      fillRule="evenodd"
                      d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  )}
                </svg>
                <span className="sr-only">
                  {item.changeType === 'increase' ? 'Tăng' : 'Giảm'}
                </span>
                {item.change}
              </p>
            </dd>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent bookings */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:px-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Đặt chỗ gần đây
            </h3>
            <p className="mt-1 max-w-2xl text-sm text-gray-500">
              Các đặt chỗ mới nhất trong hệ thống
            </p>
          </div>
          <div className="border-t border-gray-200">
            <ul className="divide-y divide-gray-200">
              {recentBookings.map((booking) => (
                <li key={booking.id}>
                  <div className="px-4 py-4 sm:px-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                            <span className="text-sm font-medium text-indigo-600">
                              {booking.customer.charAt(0)}
                            </span>
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {booking.customer}
                          </div>
                          <div className="text-sm text-gray-500">
                            {booking.route} • {booking.date}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <div className="text-sm text-gray-900 mr-4">
                          {booking.amount}
                        </div>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            booking.status === 'confirmed'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {booking.status === 'confirmed'
                            ? 'Đã xác nhận'
                            : 'Chờ xử lý'}
                        </span>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-gray-50 px-4 py-3 sm:px-6">
            <div className="text-sm">
              <a
                href="/admin/bookings"
                className="font-medium text-indigo-600 hover:text-indigo-500"
              >
                Xem tất cả đặt chỗ
                <span aria-hidden="true"> &rarr;</span>
              </a>
            </div>
          </div>
        </div>

        {/* Quick actions */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:px-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Thao tác nhanh
            </h3>
            <p className="mt-1 max-w-2xl text-sm text-gray-500">
              Các chức năng thường dùng
            </p>
          </div>
          <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
            <div className="grid grid-cols-1 gap-4">
              <button className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500 rounded-lg border border-gray-300 hover:border-gray-400">
                <div>
                  <span className="rounded-lg inline-flex p-3 bg-blue-50 text-blue-700 ring-4 ring-white">
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                      />
                    </svg>
                  </span>
                </div>
                <div className="mt-8">
                  <h3 className="text-lg font-medium">
                    <a
                      href="/admin/bookings/new"
                      className="focus:outline-none"
                    >
                      <span className="absolute inset-0" aria-hidden="true" />
                      Tạo đặt chỗ mới
                    </a>
                  </h3>
                  <p className="mt-2 text-sm text-gray-500">
                    Tạo đặt chỗ mới cho khách hàng
                  </p>
                </div>
              </button>

              <button className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-500 rounded-lg border border-gray-300 hover:border-gray-400">
                <div>
                  <span className="rounded-lg inline-flex p-3 bg-green-50 text-green-700 ring-4 ring-white">
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                      />
                    </svg>
                  </span>
                </div>
                <div className="mt-8">
                  <h3 className="text-lg font-medium">
                    <a href="/admin/reports" className="focus:outline-none">
                      <span className="absolute inset-0" aria-hidden="true" />
                      Xem báo cáo
                    </a>
                  </h3>
                  <p className="mt-2 text-sm text-gray-500">
                    Xem báo cáo chi tiết về doanh thu và hoạt động
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
