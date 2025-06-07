import React, { Fragment } from 'react';
import Link from 'next/link';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

function Breadcrumb({ items, className = '' }: BreadcrumbProps) {
  return (
    <nav className={`flex items-center min-w-0 gap-1 ${className}`}>
      {items.map((item, index) => (
        <Fragment key={index}>
          {index > 0 && (
            <span className="text-gray-400 flex-shrink-0 text-xs sm:text-sm">
              /
            </span>
          )}
          {item.href ? (
            <Link
              href={item.href}
              className="text-black hover:text-blue-600 transition-colors flex-shrink-0"
              style={{
                fontWeight: 500,
              }}
            >
              <span className="text-xs sm:text-sm whitespace-nowrap">
                {item.label}
              </span>
            </Link>
          ) : (
            <span
              className="text-[#006BF6] min-w-0 overflow-hidden flex items-center"
              style={{
                fontWeight: 700,
              }}
            >
              <span
                className="text-xs sm:text-sm truncate block max-w-full"
                title={item.label}
              >
                {item.label}
              </span>
            </span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}

export default Breadcrumb;
