import React from 'react';

interface GShieldLogoProps {
  size?: number;
  className?: string;
  color?: string;
}

export const GShieldLogo: React.FC<GShieldLogoProps> = ({ 
  size = 48, 
  className = "", 
  color = "currentColor" 
}) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 144 144" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <polygon fill={color} points="41.66,143.61 0.32,143.61 0.37,0.59" />
      <polygon fill={color} points="143.68,0.34 102.39,143.36 143.72,143.36" />
      <polygon fill={color} points="71.46,98.11 93.64,36.18 87.29,39.32 95.96,0.57 47.65,0.57 62.18,73.05 67.34,68.55" />
    </svg>
  );
};

export default GShieldLogo;
