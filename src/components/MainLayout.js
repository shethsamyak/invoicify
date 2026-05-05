import React, { useState } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const MainLayout = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="flex h-screen">
      <Navbar toggleSidebar={toggleSidebar} />
      <Sidebar collapsed={sidebarCollapsed} />
      
      {/* This main content area fixes the header overlap and sidebar margin */}
      <main className={`flex-1 overflow-auto pt-16 transition-all duration-300 ease-in-out ${
        !sidebarCollapsed ? 'ml-64' : 'ml-0'
      }`}>
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  );
};

export default MainLayout;