import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const AppLayout = ({ children, sidebar }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc', fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        .mobile-overlay {
          display: none;
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.3);
          z-index: 40;
          backdrop-filter: blur(4px);
        }
        .mobile-overlay.open { display: block; }
        .sidebar-container {
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          transform: translateX(-100%);
          transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
          z-index: 50;
        }
        .sidebar-container.open { transform: translateX(0); }
        @media (min-width: 1024px) {
          .sidebar-container {
            position: static;
            transform: none !important;
          }
          .mobile-overlay { display: none !important; }
          .hamburger-btn { display: none !important; }
          .main-padded { padding-top: 0 !important; }
        }
      `}</style>

      {/* Hamburger — mobile only */}
      <button
        className="hamburger-btn"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        style={{
          position: 'fixed', top: 14, left: 14, zIndex: 60,
          padding: '10px', background: 'white', border: '1px solid #e2e8f0',
          borderRadius: 10, cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}
      >
        {isSidebarOpen ? <X size={20} color="#374151" /> : <Menu size={20} color="#374151" />}
      </button>

      {/* Mobile overlay */}
      <div className={`mobile-overlay${isSidebarOpen ? ' open' : ''}`} onClick={() => setIsSidebarOpen(false)} />

      {/* Sidebar */}
      <div className={`sidebar-container${isSidebarOpen ? ' open' : ''}`}>
        {React.cloneElement(sidebar, {
          onMobileClose: () => setIsSidebarOpen(false),
          isMobileOpen: isSidebarOpen
        })}
      </div>

      {/* Main content */}
      <div className="main-padded" style={{ flex: 1, overflowY: 'auto', paddingTop: 56 }}>
        {children}
      </div>
    </div>
  );
};

export default AppLayout;