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
    <nav className={`flex items-center ${className}`}>
      {items.map((item, index) => (
        <div key={index} className="flex items-center">
          {index > 0 && <span className="text-gray-400 mx-2">/</span>}
          {item.href ? (
            <Link
              href={item.href}
              className="text-black hover:text-blue-600 transition-colors"
              style={{
                fontWeight: 500,
                fontSize: '14px',
              }}
            >
              {item.label}
            </Link>
          ) : (
            <span
              className="text-[#006BF6]"
              style={{
                fontWeight: 700,
                fontSize: '14px',
              }}
            >
              {item.label}
            </span>
          )}
        </div>
      ))}
    </nav>
  );
}

export default Breadcrumb;
