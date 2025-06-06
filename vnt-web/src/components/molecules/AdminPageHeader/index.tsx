import Button from '@/components/atoms/Button';

interface AdminPageHeaderProps {
  title: string;
  subtitle?: string;
  primaryAction?: {
    label: string;
    onClick: () => void;
  };
  children?: React.ReactNode;
}

const AdminPageHeader: React.FC<AdminPageHeaderProps> = ({
  title,
  subtitle,
  primaryAction,
  children,
}) => {
  return (
    <div className="bg-white shadow rounded-lg border border-gray-200 w-full px-6 py-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
          {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
        </div>
        {primaryAction && (
          <div>
            <Button onClick={primaryAction.onClick} variant="primary">
              {primaryAction.label}
            </Button>
          </div>
        )}
      </div>
      {children && <div className="mt-6">{children}</div>}
    </div>
  );
};

export default AdminPageHeader;
