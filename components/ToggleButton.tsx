import React from 'react';

interface ToggleButtonProps {
  label: string;
  active: boolean;
  onClick: () => void;
  icon?: React.ReactNode;
  fullWidth?: boolean;
}

const ToggleButton: React.FC<ToggleButtonProps> = ({ label, active, onClick, icon, fullWidth = false }) => {
  return (
    <button
      onClick={onClick}
      className={`
        ${fullWidth ? 'w-full' : 'min-w-[80px] flex-1'}
        py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 border
        ${
          active
            ? 'bg-teal-100 border-teal-200 text-teal-800 shadow-sm'
            : 'bg-white border-transparent text-gray-500 hover:bg-stone-100 hover:text-gray-700'
        }
      `}
    >
      {icon && <span className={active ? 'text-teal-600' : 'text-gray-400'}>{icon}</span>}
      {label}
    </button>
  );
};

export default ToggleButton;
