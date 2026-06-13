import React from 'react';

interface HeaderSmokeProps {
  active?: boolean;
  intensified?: boolean;
}

export const HeaderSmoke: React.FC<HeaderSmokeProps> = () => {
  return (
    <div className="absolute inset-0 z-0 bg-black" aria-hidden="true" />
  );
};
