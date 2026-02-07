import React, { useState } from 'react';

export const Logo: React.FC<{ collapsed?: boolean }> = ({ collapsed }) => {
  const primaryLogoUrl = "https://cdn.brandfetch.io/idVRoWq3zJ/theme/dark/logo.svg?c=1bxid64Mup7aczewSAYMX&t=1766650129933";
  const symbolUrl = "https://cdn.brandfetch.io/idVRoWq3zJ/theme/dark/symbol.svg?c=1bxid64Mup7aczewSAYMX&t=1766650151387";
  
  const [hasError, setHasError] = useState(false);

  // Fallback UI if the image fails to load
  if (hasError) {
    return (
      <div className={`flex items-center ${collapsed ? 'justify-center' : ''}`}>
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center text-white font-bold text-xl shadow-sm">
          L
        </div>
        {!collapsed && <span className="ml-2 font-bold text-xl text-brand-dark">Lumofy</span>}
      </div>
    );
  }

  return (
    <div className={`flex items-center transition-all duration-300 ${collapsed ? 'justify-center w-full px-2' : 'px-4'}`}>
      <img 
        src={collapsed ? symbolUrl : primaryLogoUrl} 
        alt="Lumofy" 
        className={`${collapsed ? 'h-8 w-8' : 'h-8 w-auto'} object-contain transition-all duration-300`}
        onError={() => setHasError(true)}
      />
    </div>
  );
};