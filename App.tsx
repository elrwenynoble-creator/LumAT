import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { PlaceholderContent } from './components/PlaceholderContent';
import { View } from './types';
import { useAuth } from './contexts/AuthContext';
import { Login } from './components/Login';
import { Loader2 } from 'lucide-react';

function App() {
  const { user, loading } = useAuth();
  
  // Default view is creating a new course
  const [currentView, setCurrentView] = useState<View>(View.NEW_COURSE);
  
  // Layout State
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle Resize and Mobile State
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) {
        setSidebarCollapsed(false); // Reset collapse state on mobile as we use drawer
      }
    };

    handleResize(); // Initial check
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Show loading spinner while checking auth state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-bg">
        <Loader2 className="w-10 h-10 text-brand-primary animate-spin" />
      </div>
    );
  }

  // Redirect to Login if not authenticated
  if (!user) {
    return <Login />;
  }

  return (
    <div className="min-h-screen bg-brand-bg font-sans text-brand-dark selection:bg-brand-primary selection:text-white overflow-x-hidden">
      
      {/* Sidebar Component */}
      <Sidebar 
        currentView={currentView} 
        setCurrentView={setCurrentView}
        collapsed={sidebarCollapsed}
        toggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        isMobile={isMobile}
        isOpen={mobileMenuOpen}
        closeMobileMenu={() => setMobileMenuOpen(false)}
      />

      {/* Main Content Wrapper */}
      <div 
        className={`
          flex flex-col min-h-screen transition-all duration-300 ease-in-out
          ${isMobile ? 'ml-0' : (sidebarCollapsed ? 'ml-20' : 'ml-64')}
        `}
      >
        {/* TopBar Component - Sticky Positioning */}
        <div className="sticky top-0 z-30 w-full bg-brand-bg/95 backdrop-blur-sm border-b border-gray-200">
          <TopBar 
            currentView={currentView} 
            user={user}
            collapsed={sidebarCollapsed}
            onMenuClick={() => setMobileMenuOpen(true)}
          />
        </div>

        {/* Dynamic Page Content Area */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto animate-in fade-in duration-500">
             <PlaceholderContent 
                view={currentView} 
                setCurrentView={setCurrentView} 
             />
          </div>
        </main>
        
      </div>
    </div>
  );
}

export default App;