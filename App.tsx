import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';

const App: React.FC = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Fashion');

  return (
    <div className="flex h-screen w-screen items-center justify-center p-0 md:p-6 bg-[#fdf2f8]">
      <div className="relative flex w-full h-full md:max-w-[1600px] md:h-[95vh] bg-white md:rounded-3xl shadow-2xl shadow-rose-100/50 overflow-hidden flex-col md:flex-row border border-white/50">
        
        {/* Mobile Overlay */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <Sidebar 
          isOpen={isSidebarOpen} 
          onClose={() => setSidebarOpen(false)} 
          activeTab={activeTab}
          onTabChange={(tab) => {
            setActiveTab(tab);
            setSidebarOpen(false); // Close sidebar on mobile after selection
          }}
        />
        
        <MainContent 
          activeTab={activeTab}
          onMenuClick={() => setSidebarOpen(true)} 
        />
      </div>
    </div>
  );
};

export default App;