import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const { pathname, hash } = useLocation();

  // Prevent browser hanging states on explicit hash changes
  useEffect(() => {
    const handleHashNavigation = () => {
      const currentHash = window.location.hash;
      if (!currentHash) return;

      const targetId = currentHash.replace('#', '');
      const targetElement = document.getElementById(targetId);
      
      if (targetElement) {
        setTimeout(() => {
          targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    };

    window.addEventListener('hashchange', handleHashNavigation);
    handleHashNavigation();

    return () => window.removeEventListener('hashchange', handleHashNavigation);
  }, [pathname, hash]);

  return (
    <div className="relative min-h-screen bg-white text-[#1d1d1f]">
      {children}
    </div>
  );
}
