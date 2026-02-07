import React from 'react';
import { Bell, Search, Menu } from 'lucide-react';
import { View, UserProfile } from '../types';

interface TopBarProps {
  currentView: View;
  user: UserProfile;
  collapsed: boolean;
  onMenuClick: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ currentView, user, collapsed, onMenuClick }) => {
  
  const getTitle = (view: View) => {
    switch (view) {
      case View.NEW_COURSE: return 'Create New Course';
      case View.MY_COURSES: return 'My Courses';
      case View.SETTINGS: return 'Account Settings';
      default: return 'Dashboard';
    }
  };

  return (
    <header 
      className="h-20 bg-brand-bg/90 backdrop-blur-md border-b border-transparent flex items-center justify-between px-4 md:px-8 w-full"
    >
      {/* Left: Breadcrumbs / Page Title */}
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="md:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-lg -ml-2"
        >
          <Menu size={24} />
        </button>

        <div className="flex flex-col">
          <div className="flex items-center gap-2 text-sm text-gray-400 hidden sm:flex">
            <span>Home</span>
            <span>/</span>
            <span className="text-brand-primary font-medium">{getTitle(currentView)}</span>
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-brand-dark mt-0.5">{getTitle(currentView)}</h1>
        </div>
      </div>

      {/* Right: Actions & Profile */}
      <div className="flex items-center gap-3 md:gap-6">
        {/* Search Bar - Hidden on mobile */}
        <div className="hidden md:flex items-center bg-white px-4 py-2 rounded-full border border-gray-200 focus-within:border-brand-primary focus-within:ring-2 focus-within:ring-brand-primary/20 transition-all w-64 shadow-sm">
          <Search size={18} className="text-gray-400" />
          <input 
            type="text" 
            placeholder="Search courses..." 
            className="bg-transparent border-none outline-none text-sm ml-2 w-full text-brand-dark placeholder-gray-400"
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2 text-gray-400 hover:text-brand-primary transition-colors">
          <Bell size={22} />
          <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-3 md:pl-6 border-l border-gray-200">
          <div className="text-right hidden lg:block">
            <p className="text-sm font-semibold text-brand-dark">{user.name}</p>
            <p className="text-xs text-gray-500">{user.role}</p>
          </div>
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-brand-secondary to-brand-primary p-0.5 shadow-md cursor-pointer shrink-0">
             <img 
               src={user.avatarUrl} 
               alt={user.name} 
               className="w-full h-full rounded-full object-cover border-2 border-white"
             />
          </div>
        </div>
      </div>
    </header>
  );
};