import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({ children, className = '', noPadding = false, onClick }) => {
  return (
    <div 
      className={`bg-white rounded-xl shadow-soft border border-gray-100 ${noPadding ? '' : 'p-6'} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};