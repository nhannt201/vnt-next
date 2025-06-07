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
    <nav className={`flex items-center flex-wrap ${className}`}>
      {items.map((item, index) => (
        <div key={index} className="flex items-center">
          {index > 0 && <span className="text-gray-400 mx-1 sm:mx-2">/</span>}
          {item.href ? (
            <Link
              href={item.href}
              className="text-black hover:text-blue-600 transition-colors truncate"
              style={{
                fontWeight: 500,
                fontSize: '12px',
              }}
            >
              <span className="text-xs sm:text-sm">{item.label}</span>
            </Link>
          ) : (
            <span
              className="text-[#006BF6] truncate"
              style={{
                fontWeight: 700,
                fontSize: '12px',
              }}
            >
              <span className="text-xs sm:text-sm">{item.label}</span>
            </span>
          )}
        </div>
      ))}
    </nav>
  );
}

export default Breadcrumb;
