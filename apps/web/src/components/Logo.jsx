import React from 'react';

export const Logo = ({ className = "w-8 h-8", iconClassName = "w-2/3 h-2/3" }) => (
  <div className={`relative flex items-center justify-center ${className}`}>
    <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-orange-500 rounded-lg shadow-sm"></div>
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={`relative text-white ${iconClassName}`}
    >
      <path d="M4 19V5C4 3.89543 4.89543 3 6 3H19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 15L9 9L15 13L21 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17 6H21V10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
);

export default Logo;