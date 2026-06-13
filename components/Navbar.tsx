import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Facebook, Instagram, Twitter, Linkedin, ChevronDown } from 'lucide-react';
import ExpertiseMegaMenu from './ExpertiseMegaMenu';
import { useLanguage } from '../contexts/LanguageContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isExpertiseOpen, setIsExpertiseOpen] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const { t, language, setLanguage } = useLanguage();
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      style={{ 
        backgroundColor: '#000000',
        zIndex: 9999
      }}
      className="fixed top-0 left-0 w-full z-[9999] flex flex-col"
    >
      {/* 🚀 THE $300 COMPREHENSIVE OFFER ANNOUNCEMENT BAR */}
      <div className="w-full h-9 bg-black border-b border-[#ff1393]/20 relative flex items-center justify-center overflow-hidden px-4 shrink-0">
        {/* Soft neon background ambient spill */}
        <div className="absolute inset-0 bg-[#ff1393]/5 blur-sm pointer-events-none" />
        
        <div className="flex items-center gap-2.5 text-[9px] font-mono tracking-[0.25em] uppercase text-white font-medium relative z-10">
          <span className="inline-flex h-1.5 w-1.5 rounded-full bg-[#ff1393] animate-pulse shadow-[0_0_8px_#ff1393]" />
          <span>LAUNCH SYSTEM: GET THE COMPLETE 9-PART WEB PACKAGE FOR $300</span>
          <Link 
            to="/package-details" 
            className="text-[#ff1393] hover:text-white underline underline-offset-4 transition-all duration-200 font-bold ml-1.5 cursor-pointer"
          >
            SEE WHAT'S INSIDE ➔
          </Link>
        </div>
      </div>

      {/* Original main header navigation row */}
      <div className="w-full h-20 max-w-[1800px] mx-auto px-8 flex justify-between items-center gap-8 relative z-[10] shrink-0">
        {/* Left: Logo */}
        <div className="flex items-center gap-12">
          <Link 
            to="/" 
            id="vsual-header-logo"
            className="flex items-center gap-3 group drop-shadow-[0_0_15px_rgba(255,20,147,0.5)] neon-hover-text no-underline shrink-0"
          >
            <svg viewBox="0 0 144 144" className="w-10 h-10" xmlns="http://www.w3.org/2000/svg">
              <polygon fill="#FF1493" points="41.66,143.61 0.32,143.61 0.37,0.59" />
              <polygon fill="#FF1493" points="143.68,0.34 102.39,143.36 143.72,143.36" />
              <polygon fill="#FF1493" points="71.46,98.11 93.64,36.18 87.29,39.32 95.96,0.57 47.65,0.57 62.18,73.05 67.34,68.55" />
            </svg>
            <div 
              style={{ textShadow: '0 0 10px rgba(0,0,0,0.8)' }}
              className="text-sm font-display tracking-[0.2em] flex items-center transition-colors text-white hidden sm:flex"
            >
              <span className="font-extrabold uppercase">VSUAL</span>
              <span className="font-light lowercase">digitalmedia</span>
            </div>
          </Link>

          {/* Main Nav Links */}
          <nav className="absolute left-1/2 -translate-x-1/2 hidden lg:flex items-center gap-12">
            {(() => {
              const isServicesActive = location.pathname === '/services';
              const isServicesHovered = hoveredPath === '/services' || isExpertiseOpen;

              const isNxlActive = location.pathname === '/nxlbyldr' || location.pathname === '/engine' || location.pathname === '/results';
              const isNxlHovered = hoveredPath === '/nxlbyldr';

              const isBlueprintActive = location.pathname === '/blueprint';
              const isBlueprintHovered = hoveredPath === '/blueprint';

              const isFaqActive = location.pathname === '/faq';
              const isFaqHovered = hoveredPath === '/faq';

              return (
                <>
                  <div 
                    className="relative flex items-center h-full group py-2"
                    onMouseEnter={() => {
                      setIsExpertiseOpen(true);
                      setHoveredPath('/services');
                    }}
                    onMouseLeave={() => {
                      setIsExpertiseOpen(false);
                      setHoveredPath(null);
                    }}
                  >
                    <Link
                      to="/services"
                      style={{ 
                        textShadow: (isServicesActive || isServicesHovered) ? '0 0 10px rgba(255,19,147,0.4)' : '0 0 10px rgba(0,0,0,0.8)',
                        textDecoration: 'none',
                        border: 'none'
                      }}
                      className={`text-[10px] font-display font-black tracking-[0.3em] transition-colors duration-300 uppercase !no-underline py-2 ${
                        (isServicesActive || isServicesHovered) ? 'text-white' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      EXPERTISE
                    </Link>
                    {(isServicesActive || isServicesHovered) && (
                      <motion.div 
                        layoutId="nav-underline-nav"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#ff1393]"
                      />
                    )}
                  </div>
                  <Link 
                    to="/nxlbyldr" 
                    style={{ textShadow: (isNxlActive || isNxlHovered) ? '0 0 10px rgba(255,19,147,0.4)' : '0 0 10px rgba(0,0,0,0.8)' }}
                    onMouseEnter={() => setHoveredPath('/nxlbyldr')}
                    onMouseLeave={() => setHoveredPath(null)}
                    className={`text-[10px] font-display font-black tracking-[0.3em] transition-colors duration-300 uppercase relative py-2 ${
                      (isNxlActive || isNxlHovered) ? 'text-white' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    NXLBYLDR
                    {(isNxlActive || isNxlHovered) && (
                      <motion.div 
                        layoutId="nav-underline-nav"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#ff1393]"
                      />
                    )}
                  </Link>
                  <Link 
                    to="/faq" 
                    style={{ textShadow: (isFaqActive || isFaqHovered) ? '0 0 10px rgba(255,19,147,0.4)' : '0 0 10px rgba(0,0,0,0.8)' }}
                    onMouseEnter={() => setHoveredPath('/faq')}
                    onMouseLeave={() => setHoveredPath(null)}
                    className={`text-[10px] font-display font-black tracking-[0.3em] transition-colors duration-300 uppercase relative py-2 ${
                      (isFaqActive || isFaqHovered) ? 'text-white' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    FAQ
                    {(isFaqActive || isFaqHovered) && (
                      <motion.div 
                        layoutId="nav-underline-nav"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#ff1393]"
                      />
                    )}
                  </Link>
                  <Link 
                    to="/blueprint" 
                    style={{ textShadow: (isBlueprintActive || isBlueprintHovered) ? '0 0 10px rgba(255,19,147,0.4)' : '0 0 10px rgba(0,0,0,0.8)' }}
                    onMouseEnter={() => setHoveredPath('/blueprint')}
                    onMouseLeave={() => setHoveredPath(null)}
                    className={`text-[10px] font-display font-black tracking-[0.3em] transition-colors duration-300 uppercase relative py-2 flex items-center gap-1.5 no-underline ${
                      (isBlueprintActive || isBlueprintHovered) ? 'text-white' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <span>THE BLUEPRINT</span>
                    
                    {/* Color-shifting & 180° Spinning Arrow */}
                    <motion.div
                      animate={{ rotate: (isBlueprintActive || isBlueprintHovered) ? 180 : 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="flex items-center justify-center"
                    >
                      <ChevronDown 
                        size={12} 
                        className={`transition-colors duration-300 ${
                          (isBlueprintActive || isBlueprintHovered) ? 'text-[#ff1393]' : 'text-zinc-400'
                        }`}
                        strokeWidth={3}
                      />
                    </motion.div>

                    {/* Shared Underline Animation */}
                    {(isBlueprintActive || isBlueprintHovered) && (
                      <motion.div 
                        layoutId="nav-underline-nav"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#ff1393]"
                      />
                    )}
                  </Link>
                </>
              );
            })()}
          </nav>
        </div>

        <div className="flex items-center gap-6">
          {/* Right: High-Contrast CTA Button */}
          <Link to="/build">
            <button 
              style={{ textShadow: '0 0 10px rgba(0,0,0,0.8)' }}
              className="hidden sm:block text-[10px] font-display font-black uppercase tracking-[0.2em] px-8 py-3 rounded-full transition-all bg-[#FF1493] text-white hover:bg-white hover:text-black shadow-lg shadow-[#FF1493]/20 drop-shadow-[0_0_15px_rgba(255,20,147,0.6)] neon-hover-text"
            >
              START A PROJECT ➔
            </button>
          </Link>

          {/* Language Switcher */}
          <div className="hidden xl:flex items-center">
            <div className="bg-white/5 border border-white/10 rounded-full p-0.5 flex items-center backdrop-blur-md">
              <button 
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-full text-[8px] font-black tracking-widest transition-all ${language === 'en' ? 'bg-white text-black' : 'text-white/40 hover:text-white'}`}
              >
                EN
              </button>
              <button 
                onClick={() => setLanguage('es')}
                className={`px-3 py-1 rounded-full text-[8px] font-black tracking-widest transition-all ${language === 'es' ? 'bg-white text-black' : 'text-white/40 hover:text-white'}`}
              >
                ES
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Apple-style Mega Menu: Expertise */}
      <AnimatePresence>
        {isExpertiseOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            onMouseEnter={() => setIsExpertiseOpen(true)}
            onMouseLeave={() => setIsExpertiseOpen(false)}
            className="absolute top-full left-0 w-full z-50 p-4"
          >
            <div className="max-w-7xl mx-auto">
              <ExpertiseMegaMenu onItemClick={() => setIsExpertiseOpen(false)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
