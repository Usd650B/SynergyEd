import React from 'react';

const Logo = () => {
  return (
    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 4.00002C6.13401 4.00002 3 7.13403 3 11C3 14.866 6.13401 18 10 18" stroke="hsl(var(--primary-foreground))" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 20C17.866 20 21 16.866 21 13C21 9.13401 17.866 6 14 6" stroke="hsl(var(--primary-foreground))" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  );
};

export default Logo;
