import React from 'react';
import { Wand2, X } from 'lucide-react';
import { SIDEBAR_ITEMS } from '../constants';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, activeTab, onTabChange }) => {
  return (
    <aside 
      className={`
        absolute md:relative z-50 h-full
        w-72 md:w-72 bg-rose-200 flex flex-col shrink-0 border-r border-rose-300/30
        transition-transform duration-300 ease-in-out shadow-2xl md:shadow-none
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}
    >
      {/* Header */}
      <div className="p-8 pb-4 flex items-center justify-between">
        <div className="flex items-center gap-3 text-gray-800">
          <div className="p-2 bg-white/40 rounded-full shadow-sm">
             <Wand2 className="w-6 h-6 text-rose-500" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-800 leading-none">Al DA Studio</h1>
            <span className="text-xs text-rose-500 font-semibold ml-0.5">versi 3.0</span>
          </div>
        </div>
        
        {/* Mobile Close Button */}
        <button 
          onClick={onClose}
          className="md:hidden p-2 rounded-full hover:bg-rose-300/50 text-rose-700 transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 pb-8 space-y-1 overflow-y-auto">
        {SIDEBAR_ITEMS.map((item, index) => {
          const isActive = activeTab === item.label;
          return (
            <button
              key={index}
              onClick={() => onTabChange(item.label)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-200
                ${
                  isActive
                    ? 'bg-teal-100 text-teal-800 shadow-sm shadow-teal-100/50'
                    : 'text-gray-600 hover:bg-rose-100 hover:text-gray-800'
                }
              `}
            >
              <item.icon className={`w-5 h-5 ${isActive ? 'text-teal-600' : 'text-gray-500'}`} />
              <span>{item.label}</span>
              {item.badge && (
                <span className="ml-auto text-[10px] bg-rose-300 text-rose-800 px-2 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;