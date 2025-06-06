import React from 'react';

interface TabButtonProps {
  active?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

const TabButton: React.FC<TabButtonProps> = ({
  active = false,
  onClick,
  children,
}) => {
  return (
    <button
      onClick={onClick}
      className={`
        h-[35px] px-3 lg:px-4 rounded-md font-semibold text-[13px] lg:text-[14px] transition-colors whitespace-nowrap flex-shrink-0
        ${
          active
            ? 'bg-[#003959] text-white'
            : 'border border-[#003959] text-[#003959]'
        }
      `}
    >
      {children}
    </button>
  );
};

export default TabButton;
