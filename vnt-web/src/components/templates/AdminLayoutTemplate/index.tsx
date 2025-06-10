'use client';

import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { logoutAction } from '@/actions/auth';
import type { AuthUser } from '@/types/auth';

interface AdminLayoutProps {
  children: React.ReactNode;
  user?: AuthUser;
}

const navigation = [
  { name: 'Tổng quan', href: '/admin', icon: '📊' },
  { name: 'Quốc gia', href: '/admin/countries', icon: '🌍' },
  { name: 'Tỉnh/Thành phố', href: '/admin/provinces', icon: '🏙️' },
  { name: 'Sân bay', href: '/admin/airports', icon: '🛬' },
  { name: 'Hãng bay', href: '/admin/airlines', icon: '✈️' },
  { name: 'Vé máy bay', href: '/admin/flight-tickets', icon: '🎫' },
  { name: 'Chi tiết vé', href: '/admin/ticket-articles', icon: '📝' },
  { name: 'Quản lý Media', href: '/admin/media', icon: '📁' },
  { name: 'Cài đặt', href: '/admin/settings', icon: '⚙️' },
];

export default function AdminLayoutTemplate({
  children,
  user,
}: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    await logoutAction();
    router.refresh();
  };

  return (
    <div className="h-screen flex overflow-hidden bg-gray-50">
      {/* Mobile menu overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 flex z-40 md:hidden">
          <div
            className="fixed inset-0 bg-gray-600 bg-opacity-75"
            onClick={() => setSidebarOpen(false)}
          ></div>

          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white shadow-xl">
            <div className="absolute top-0 right-0 -mr-12 pt-2">
              <button
                type="button"
                className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                onClick={() => setSidebarOpen(false)}
              >
                <span className="sr-only">Close sidebar</span>
                <svg
                  className="h-6 w-6 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Mobile menu content */}
            <div className="flex-1 h-0 pt-5 pb-4 overflow-y-auto">
              <div className="flex-shrink-0 flex items-center px-4 mb-8">
                <div className="flex items-center">
                  <div
                    className="h-8 w-8 rounded-lg flex items-center justify-center mr-3"
                    style={{ backgroundColor: '#3264FF' }}
                  >
                    <span className="text-white font-bold text-lg">V</span>
                  </div>
                  <h1 className="text-gray-900 text-xl font-bold">VNT Admin</h1>
                </div>
              </div>
              <nav className="mt-5 px-3 space-y-1">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`group flex items-center px-3 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                      pathname === item.href
                        ? 'text-white shadow-md'
                        : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                    }`}
                    style={
                      pathname === item.href
                        ? { backgroundColor: '#3264FF' }
                        : {}
                    }
                    onClick={() => setSidebarOpen(false)}
                    prefetch
                  >
                    <span className="mr-3 text-lg">{item.icon}</span>
                    {item.name}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <div className="hidden md:flex md:flex-shrink-0">
        <div
          className={`flex flex-col transition-all duration-300 ease-in-out ${
            sidebarCollapsed ? 'w-16' : 'w-64'
          }`}
        >
          <div className="flex flex-col h-0 flex-1 bg-white border-r border-gray-200 shadow-sm">
            {' '}
            {/* Header */}
            <div className="flex items-center justify-between h-16 flex-shrink-0 bg-white border-b border-gray-200">
              {!sidebarCollapsed && (
                <div className="flex items-center px-4">
                  <div
                    className="h-8 w-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: '#3264FF' }}
                  >
                    <span className="text-white font-bold text-lg">V</span>
                  </div>
                  <h1 className="text-gray-900 text-xl font-bold ml-3">
                    VNT Admin
                  </h1>
                </div>
              )}
              {/* Toggle button - always inside header */}
              <div
                className={`${sidebarCollapsed ? 'w-full flex justify-center' : 'px-4'}`}
              >
                <button
                  onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                >
                  <svg
                    className="h-5 w-5 transition-transform duration-200"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    {' '}
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d={sidebarCollapsed ? 'M9 5l7 7-7 7' : 'M15 19l-7-7 7-7'}
                    />
                  </svg>
                </button>
              </div>
            </div>
            {/* Navigation */}
            <div className="flex-1 flex flex-col overflow-y-auto py-4">
              <nav className="flex-1 px-3 space-y-1">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`group flex items-center transition-all duration-200 ${
                      sidebarCollapsed
                        ? `justify-center py-2 ${
                            pathname === item.href
                              ? 'text-white'
                              : 'text-gray-700 hover:text-gray-900'
                          }`
                        : `px-3 py-3 rounded-lg ${
                            pathname === item.href
                              ? 'text-white shadow-md'
                              : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                          }`
                    } text-sm font-medium`}
                    style={
                      pathname === item.href && !sidebarCollapsed
                        ? { backgroundColor: '#3264FF' }
                        : {}
                    }
                    title={sidebarCollapsed ? item.name : undefined}
                  >
                    <span
                      className={`text-lg flex-shrink-0 transition-all duration-200 ${
                        sidebarCollapsed
                          ? `w-10 h-10 flex items-center justify-center rounded-lg ${
                              pathname === item.href
                                ? 'text-white shadow-lg'
                                : ''
                            }`
                          : 'mr-3'
                      }`}
                      style={
                        pathname === item.href && sidebarCollapsed
                          ? { backgroundColor: '#3264FF' }
                          : {}
                      }
                    >
                      {item.icon}
                    </span>
                    {!sidebarCollapsed && (
                      <span className="truncate">{item.name}</span>
                    )}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-col w-0 flex-1 overflow-hidden">
        {/* Top bar */}
        <div className="relative z-10 flex-shrink-0 flex h-16 bg-white shadow-sm border-b border-gray-200">
          <button
            type="button"
            className="px-4 border-r border-gray-200 text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-gray-500 md:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <span className="sr-only">Open sidebar</span>
            <svg
              className="h-6 w-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h7"
              />
            </svg>
          </button>

          <div className="flex-1 px-4 flex justify-between items-center">
            <div className="flex-1 flex">
              {/* Search or breadcrumbs could go here */}
            </div>

            {/* User menu */}
            <div className="ml-4 flex items-center space-x-4">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div
                    className="h-8 w-8 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: '#3264FF' }}
                  >
                    <span className="text-sm font-medium text-white">
                      {user?.username?.charAt(0).toUpperCase() || 'A'}
                    </span>
                  </div>
                </div>
                <div className="ml-3 hidden md:block">
                  <div className="text-sm font-medium text-gray-900">
                    {user?.username || 'Admin'}
                  </div>
                  <div className="text-xs text-gray-500">
                    {user?.email || ''}
                  </div>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-lg text-white transition-colors hover:opacity-90"
                style={{ backgroundColor: '#dc2626' }}
              >
                <svg
                  className="h-4 w-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  />
                </svg>
                Đăng xuất
              </button>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1 relative overflow-y-auto focus:outline-none">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
