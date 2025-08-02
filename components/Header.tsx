
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="flex items-center space-x-4">
        <div className="p-2 bg-green-500 rounded-full">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Weight Gainer <span className="text-green-400">AI</span>
        </h1>
      </div>
    </header>
  );
};

export default Header;
