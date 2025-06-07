import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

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
    <nav className={`flex items-center text-sm ${className}`}>
      {items.map((item, index) => (
        <div key={index} className="flex items-center">
          {index > 0 && (
            <ChevronRight
              className="w-4 h-4 text-gray-400 mx-0.5"
              strokeWidth={1.5}
            />
          )}
          {item.href ? (
            <Link
              href={item.href}
              className="text-gray-600 hover:text-blue-600 transition-colors ml-0.5"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-gray-800 font-medium ml-0.5">
              {item.label}
            </span>
          )}
        </div>
      ))}
    </nav>
  );
}

export default Breadcrumb;
