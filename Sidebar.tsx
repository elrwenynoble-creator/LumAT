import React from 'react';
import { PlusCircle, BookOpen, Settings, LogOut, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { View } from '../types';
import { Logo } from './Logo';
import { useAuth } from '../contexts/AuthContext';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  collapsed: boolean;
  toggleCollapse: () => void;
  isMobile: boolean;
  isOpen: boolean;
  closeMobileMenu: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  currentView, 
  setCurrentView, 
  collapsed, 
  toggleCollapse,
  isMobile,
  isOpen,
  closeMobileMenu
}) => {
  const { logout } = useAuth();
  
  const navItems = [
    { view: View.MY_COURSES, label: 'My Courses', icon: BookOpen },
    { view: View.SETTINGS, label: 'Settings', icon: Settings },
  ];

  // Determine width based on state
  const sidebarWidth = isMobile ? 'w-64' : (collapsed ? 'w-20' : 'w-64');
  
  // Mobile translation logic
  const translateClass = isMobile 
    ? (isOpen ? 'translate-x-0' : '-translate-x-full') 
    : 'translate-x-0';

  const handleNavClick = (view: View) => {
    setCurrentView(view);
    if (isMobile) closeMobileMenu();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobile && isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm transition-opacity"
          onClick={closeMobileMenu}
        />
      )}

      <aside 
        className={`
          bg-white h-[100dvh] fixed left-0 top-0 border-r border-gray-100 z-50 transition-all duration-300 ease-in-out
          flex flex-col justify-between
          ${sidebarWidth}
          ${translateClass}
          shadow-xl md:shadow-none
        `}
      >
        {/* Header / Logo */}
        <div className={`h-20 flex items-center border-b border-gray-50 transition-all duration-300 relative ${collapsed && !isMobile ? 'justify-center px-0' : 'px-6'}`}>
          <Logo collapsed={collapsed && !isMobile} />
          
          {/* Mobile Close Button */}
          {isMobile && (
            <button 
              onClick={closeMobileMenu}
              className="absolute right-4 text-gray-400 hover:text-brand-dark p-1"
            >
              <X size={24} />
            </button>
          )}
        </div>

        {/* Desktop Collapse Toggle */}
        {!isMobile && (
          <button 
            onClick={toggleCollapse}
            className="absolute -right-3 top-24 bg-white border border-gray-200 text-gray-500 p-1 rounded-full shadow-sm hover:text-brand-primary transition-colors z-50"
          >
            {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>
        )}

        {/* Navigation Content */}
        <div className="flex-1 flex flex-col py-6 px-4 gap-6 overflow-y-auto">
          
          {/* Primary Action Button */}
          <button
            onClick={() => handleNavClick(View.NEW_COURSE)}
            className={`
              flex items-center gap-3 rounded-xl transition-all duration-200 shadow-md shadow-brand-primary/20 hover:shadow-lg hover:shadow-brand-primary/30
              bg-brand-primary text-white font-semibold
              ${collapsed && !isMobile ? 'justify-center p-3 w-12 mx-auto aspect-square' : 'w-full px-4 py-3.5'}
            `}
            title="Create New Course"
          >
            <PlusCircle size={22} className={collapsed && !isMobile ? '' : 'shrink-0'} />
            {(!collapsed || isMobile) && (
              <span className="whitespace-nowrap">New Course</span>
            )}
          </button>

          {/* Nav Links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const isActive = currentView === item.view;
              return (
                <button
                  key={item.view}
                  onClick={() => handleNavClick(item.view)}
                  className={`
                    w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group
                    ${isActive 
                      ? 'bg-blue-50 text-brand-primary font-medium' 
                      : 'text-gray-500 hover:bg-gray-50 hover:text-brand-dark'
                    }
                    ${collapsed && !isMobile ? 'justify-center' : ''}
                  `}
                >
                  <item.icon 
                    size={22} 
                    className={isActive ? 'text-brand-primary' : 'text-gray-400 group-hover:text-brand-dark'}
                  />
                  {(!collapsed || isMobile) && (
                    <span className="whitespace-nowrap">{item.label}</span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer / User Actions */}
        <div className="p-4 border-t border-gray-50 mb-2">
          <button 
            onClick={logout}
            className={`
              w-full flex items-center gap-3 px-3 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-colors
              ${collapsed && !isMobile ? 'justify-center' : ''}
            `}
          >
            <LogOut size={20} />
            {(!collapsed || isMobile) && <span className="font-medium">Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
};