import React, { useState, useEffect, useLayoutEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useTransform, useMotionValue, animate, AnimatePresence } from 'framer-motion';
import { ArrowRight, Twitter, Linkedin, Instagram, Globe, ArrowUpRight, Facebook, Cpu, BarChart3, Palette, Phone, Layout as LayoutIcon, Zap, Bot, Brain, Search, Share2, Layers, MessageSquare, Terminal, ChevronDown } from 'lucide-react';
import Button from './Button';
import AiAssistant from './AiAssistant';
import BookACallModal from './BookACallModal';
import FluidCursor from './FluidCursor';
import { CustomCursor } from './CustomCursor';
import { LogoReveal } from './LogoReveal';
import ExpertiseMegaMenu from './ExpertiseMegaMenu';
import { useLanguage } from '../contexts/LanguageContext';
import AccessibilityWidget from './AccessibilityWidget';
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export const LayoutContext = React.createContext<boolean>(false);

interface LayoutProps {
  children: React.ReactNode;
  fluidInteractive?: boolean;
  className?: string;
  bgColor?: string;
}

const Layout: React.FC<LayoutProps> = ({ children, fluidInteractive = true, className = "", bgColor = "bg-black" }) => {
  const isNested = React.useContext(LayoutContext);
  const [isScrolled, setIsScrolled] = useState(false);
  const [canInteract, setCanInteract] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isIntroDone, setIsIntroDone] = useState(false);
  const [showIntroOverlay, setShowIntroOverlay] = useState(false);
  const [showParticles, setShowParticles] = useState(false);
  const [particlesInit, setParticlesInit] = useState(false);
  const [isExpertiseOpen, setIsExpertiseOpen] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const { t, language, setLanguage } = useLanguage();
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isBuild = location.pathname === '/build';
  const isSprint = location.pathname === '/sprint';

  const { scrollY } = useScroll();
  
  // intro Fade-in logic
  const introMV = useMotionValue(0);
  
  // Particle Visibility: 100% at top, fades to 15% floor at 400px
  // ONLY visible once intro and fade-out are 100% done
  const particleOpacity = useTransform([scrollY, introMV], ([s, i]) => {
    const isMain = isHome || isSprint;
    if (!isMain || !showParticles) return 0; 
    
    const scrollBase = s as number;
    const introBase = i as number;
    
    // Calculate scroll-based opacity floor (1.0 -> 0.15 floor)
    let scrollOpacity = 1;
    if (scrollBase <= 400) {
      scrollOpacity = 1 - (scrollBase / 400) * 0.85;
    } else {
      scrollOpacity = 0.15;
    }
    
    // Combine with introBase for smooth 2s fade-in (introMV animates from 0 to 1)
    return introBase * scrollOpacity;
  });

  const startIntroSequence = () => {
    window.scrollTo(0, 0);
    setIsIntroDone(false);
    setShowIntroOverlay(true);
    setShowParticles(false);
    introMV.set(0);
    
    try {
      sessionStorage.setItem('vsual_has_seen_intro', 'true');
    } catch (e) {}
    
    // Sequence:
    // 1. Logo runs (3s)
    // 2. Magenta overlay fades out (1.5s transition window)
    // 3. At 4.5s, clean background revealed, particles start ignite.
    
    const overlayTimer = setTimeout(() => {
      setShowIntroOverlay(false);
    }, 3000); // Start fading out the Magenta screen at 3s

    const particleTimer = setTimeout(() => {
      setIsIntroDone(true);
      setShowParticles(true);
      animate(introMV, 1, { 
        duration: 2, // Smooth 2s particle reveal duration
        ease: "easeInOut"
      });
    }, 4500); // Fully revealed at 4.5s
    
    return () => {
      clearTimeout(overlayTimer);
      clearTimeout(particleTimer);
    };
  };
  
  useEffect(() => {
    // Detect page reload command (Command + Shift + R, F5, etc.) to bypass/reset intro cache
    let isReload = false;
    try {
      const navigationEntries = performance.getEntriesByType('navigation');
      if (navigationEntries && navigationEntries.length > 0) {
        const navTiming = navigationEntries[0] as PerformanceNavigationTiming;
        if (navTiming.type === 'reload') {
          isReload = true;
        }
      } else if (performance.navigation && performance.navigation.type === 1) {
        isReload = true;
      }
    } catch (e) {}

    if (isReload) {
      try {
        sessionStorage.removeItem('vsual_has_seen_intro');
      } catch (e) {}
    }

    let hasSeenIntro = false;
    try {
      hasSeenIntro = sessionStorage.getItem('vsual_has_seen_intro') === 'true';
    } catch (e) {}

    if ((isHome || isSprint) && !hasSeenIntro) {
      const cleanup = startIntroSequence();
      return cleanup;
    } else {
      introMV.set(1);
      setIsIntroDone(true);
      setShowParticles(true);
      setShowIntroOverlay(false);
    }
  }, [isHome, isSprint, isBuild]);

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      setCanInteract(latest < 400);
    });
    return () => unsubscribe();
  }, [scrollY]);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setParticlesInit(true);
    });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [location.pathname]);

  if (isNested) {
    return (
      <div className={`min-h-screen ${bgColor} ${className} flex flex-col font-sans relative`}>
        <main className="flex-grow relative z-[2] visibility-override">
          {children}
        </main>
      </div>
    );
  }

  return (
    <LayoutContext.Provider value={true}>
      <div className={`min-h-screen ${bgColor} ${className} flex flex-col font-sans selection:bg-[#FF1493]/30 selection:text-pink-100 relative overflow-x-hidden`}>
      
      {/* WebGL Fluid Simulation Background */}
      {isHome && (
        <motion.div 
          style={{ opacity: introMV }}
          className="fixed inset-0 z-[0] pointer-events-none"
        >
          <FluidCursor interactive={fluidInteractive} />
        </motion.div>
      )}
      <CustomCursor />

      {/* Intro Overlay */}
      <AnimatePresence>
        {showIntroOverlay && (
          <motion.div 
            key="intro-overlay"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="fixed inset-0 z-[10000] bg-[#FF1493]"
          >
            <LogoReveal />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Floating Particle Nodes */}
      {(isHome || isSprint) && particlesInit && (
        <motion.div 
          style={{ opacity: particleOpacity }}
          className="fixed inset-0 z-[6] pointer-events-none"
        >
          <Particles
            id="tsparticles-global"
            options={{
              fullScreen: { enable: false },
              particles: {
                number: { value: 90, density: { enable: true } }, 
                color: { value: ["#ffffff", "#FF1493"] }, 
                shape: { type: "circle" },
                opacity: { 
                  value: { min: 0.18, max: 0.5 }, 
                  animation: { enable: true, speed: 0.5, sync: false }
                },
                size: { 
                  value: { min: 1.2, max: 4.8 }, 
                  animation: { enable: true, speed: 2, sync: false }
                },
                links: { 
                  enable: true, 
                  distance: 180, 
                  color: "random", 
                  opacity: 0.2, 
                  width: 1.1, 
                  triangles: { enable: false }
                },
                move: {
                  enable: true,
                  speed: 0.35,
                  direction: "none",
                  random: true,
                  straight: false,
                  outModes: { default: "out" },
                  attract: { enable: true, rotate: { x: 600, y: 1200 } } 
                },
                shadow: {
                  enable: true,
                  color: "#FF1493", 
                  blur: 5
                }
              },
              interactivity: {
                events: { 
                  onHover: { enable: true, mode: ["grab", "bubble"] },
                  onDiv: { selectors: ["#nxl-byldr-logo", "#vsual-header-logo"], enable: true, mode: "repulse", type: "circle" }
                },
                modes: { 
                  grab: { 
                    distance: 250,
                    links: { opacity: 0.4 }
                  },
                  bubble: {
                    distance: 200,
                    size: 6,
                    duration: 0.3,
                    opacity: 0.8
                  },
                  repulse: {
                    distance: 200,
                    duration: 0.4
                  }
                }
              },
              retina_detect: true
            }}
            className="w-full h-full"
          />
        </motion.div>
      )}

      {/* Global Noise Texture */}
      {!isBuild && (
        <div className="fixed inset-0 z-[100] pointer-events-none opacity-[0.04] mix-blend-overlay" 
             style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
        </div>
      )}

      {/* Navigation */}
      <header 
        style={{ 
          backgroundColor: '#000000',
          zIndex: 9999
        }}
        className="fixed top-0 left-0 w-full z-[9999] flex flex-col"
      >


        {/* Original main header navigation row */}
        <div className="w-full h-20 max-w-[1800px] mx-auto px-8 flex justify-between items-center gap-8 relative z-[10] shrink-0">
          {/* Left: Logo */}
          <div className="flex items-center gap-12">
            <Link 
              to="/#main-canvas" 
              id="vsual-header-logo"
              onClick={() => {
                try {
                  sessionStorage.setItem('vsual_has_seen_intro', 'true');
                } catch (e) {}
                
                const target = document.getElementById('main-canvas');
                if (target) {
                  target.scrollIntoView({ behavior: 'smooth' });
                } else if (isHome) {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="flex items-center gap-3 group no-underline shrink-0"
            >
              <svg viewBox="0 0 144 144" className="w-10 h-10" xmlns="http://www.w3.org/2000/svg">
                <polygon fill="#FF1493" points="41.66,143.61 0.32,143.61 0.37,0.59" />
                <polygon fill="#FF1493" points="143.68,0.34 102.39,143.36 143.72,143.36" />
                <polygon fill="#FF1493" points="71.46,98.11 93.64,36.18 87.29,39.32 95.96,0.57 47.65,0.57 62.18,73.05 67.34,68.55" />
              </svg>
              <div 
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
                          textDecoration: 'none !important',
                          border: 'none !important'
                        }}
                        className={`text-[10px] font-display font-black tracking-[0.3em] transition-colors duration-300 uppercase !no-underline ${
                          (isServicesActive || isServicesHovered) ? 'text-white' : 'text-white/60 hover:text-white'
                        }`}
                      >
                        EXPERTISE
                      </Link>
                      {(isServicesActive || isServicesHovered) && (
                        <motion.div 
                          layoutId="nav-underline"
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#ff1393]"
                        />
                      )}
                    </div>
                    <Link 
                      to="/nxlbyldr" 
                      onMouseEnter={() => setHoveredPath('/nxlbyldr')}
                      onMouseLeave={() => setHoveredPath(null)}
                      className={`text-[10px] font-display font-black tracking-[0.3em] transition-colors duration-300 uppercase relative py-2 ${
                        (isNxlActive || isNxlHovered) ? 'text-white' : 'text-white/60 hover:text-white'
                      }`}
                    >
                      NXLBYLDR
                      {(isNxlActive || isNxlHovered) && (
                        <motion.div 
                          layoutId="nav-underline"
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#ff1393]"
                        />
                      )}
                    </Link>
                    <Link 
                      to="/faq" 
                      onMouseEnter={() => setHoveredPath('/faq')}
                      onMouseLeave={() => setHoveredPath(null)}
                      className={`text-[10px] font-display font-black tracking-[0.3em] transition-colors duration-300 uppercase relative py-2 ${
                        (isFaqActive || isFaqHovered) ? 'text-white' : 'text-white/60 hover:text-white'
                      }`}
                    >
                      FAQ
                      {(isFaqActive || isFaqHovered) && (
                        <motion.div 
                          layoutId="nav-underline"
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#ff1393]"
                        />
                      )}
                    </Link>
                    <Link 
                      to="/blueprint" 
                      onMouseEnter={() => setHoveredPath('/blueprint')}
                      onMouseLeave={() => setHoveredPath(null)}
                      className={`text-[10px] font-display font-black tracking-[0.3em] transition-all duration-300 uppercase relative py-2 px-3 rounded flex items-center gap-1.5 ${
                        (isBlueprintActive || isBlueprintHovered) 
                          ? 'bg-[#ECE9E2] text-black font-black' 
                          : 'text-white/60 hover:text-white'
                      }`}
                    >
                      THE BLUEPRINT
                      <motion.span
                        animate={{ rotate: (isBlueprintActive || isBlueprintHovered) ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="inline-block"
                      >
                        <ChevronDown size={11} strokeWidth={3} />
                      </motion.span>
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
                className="hidden sm:block text-[10px] font-display font-black uppercase tracking-[0.2em] px-8 py-3 rounded-full transition-all bg-[#FF1493] text-white hover:bg-[#1E293B] shadow-lg shadow-[#FF1493]/20"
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

      {/* Main Content */}
      <main 
        className="flex-grow relative z-[2] visibility-override"
      >
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-white/5 pt-32 pb-12 relative overflow-hidden z-[10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Top Section */}
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-8 w-full mb-24">
            {/* Brand & Certs */}
            <div className="shrink-0 mb-12 md:mb-0">
              <Link to="/" className="flex items-center gap-3 group mb-8">
                <svg viewBox="0 0 144 144" className="w-8 h-8 shrink-0" xmlns="http://www.w3.org/2000/svg">
                  <polygon fill="#FF1493" points="41.66,143.61 0.32,143.61 0.37,0.59" />
                  <polygon fill="#FF1493" points="143.68,0.34 102.39,143.36 143.72,143.36" />
                  <polygon fill="#FF1493" points="71.46,98.11 93.64,36.18 87.29,39.32 95.96,0.57 47.65,0.57 62.18,73.05 67.34,68.55" />
                </svg>
                <div 
                  style={{ textShadow: '0 0 10px rgba(0,0,0,0.8)' }}
                  className="text-lg font-display tracking-[0.2em] flex items-center transition-colors text-white"
                >
                  <span className="font-extrabold uppercase">VSUAL</span>
                  <span className="font-light lowercase">digitalmedia</span>
                </div>
              </Link>
              <div className="flex gap-4 opacity-40 grayscale hover:grayscale-0 transition-all">
                <div className="w-12 h-12 border border-white/20 rounded flex items-center justify-center text-[8px] font-bold text-center leading-tight">NXL<br/>CERT</div>
                <div className="w-12 h-12 border border-white/20 rounded flex items-center justify-center text-[8px] font-bold text-center leading-tight">KAIZEN<br/>APPV</div>
                <div className="w-12 h-12 border border-white/20 rounded flex items-center justify-center text-[8px] font-bold text-center leading-tight">AI<br/>STRAT</div>
              </div>
            </div>

            {/* Links Grid Container */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-x-8 gap-y-6 flex-grow md:pl-12">
              {/* Contact */}
              <div className="md:pl-6">
                <h3 className="text-white font-display font-bold text-sm uppercase mb-8 tracking-widest">{t('footer.contact')}</h3>
                <div className="space-y-6 text-sm text-slate-400">
                  <p>
                    <span className="text-white block font-medium mb-1">{t('footer.la_office')}</span>
                    12510 Mc Cann Dr.<br/>
                    Santa Fe Springs, CA 90670
                  </p>
                  <p>
                    <span className="text-white block font-medium mb-1">{t('footer.oc_office')}</span>
                    Irvine Spectrum Center<br/>
                    Irvine, CA 92618
                  </p>
                  <p>
                    <a href="mailto:info.vsualdm@gmail.com" className="hover:text-white transition-colors">info.vsualdm@gmail.com</a><br/>
                    <a href="tel:+15629440500" className="hover:text-white transition-colors">562.944.0500</a>
                  </p>
                </div>
              </div>

              {/* Services */}
              <div>
                <h3 className="text-white font-display font-bold text-sm uppercase mb-8 tracking-widest">{t('footer.services')}</h3>
                <ul className="space-y-4 text-sm text-slate-400">
                  <li><Link to="/services" className="hover:text-white transition-colors">Performance Websites</Link></li>
                  <li><Link to="/services" className="hover:text-white transition-colors">AI-Driven Marketing</Link></li>
                  <li><Link to="/services" className="hover:text-white transition-colors">Brand Infrastructure</Link></li>
                  <li><Link to="/services" className="hover:text-white transition-colors">Automated Operations</Link></li>
                  <li><Link to="/services" className="hover:text-white transition-colors">Growth Systems</Link></li>
                </ul>
              </div>

              {/* Quick Links */}
              <div>
                <h3 className="text-white font-display font-bold text-sm uppercase mb-8 tracking-widest">{t('footer.quick_links')}</h3>
                <ul className="space-y-4 text-sm text-slate-400">
                  <li><Link to="/engine" className="hover:text-white transition-colors">{t('nav.engine')}</Link></li>
                  <li><Link to="/our-work" className="hover:text-white transition-colors">{t('nav.results')}</Link></li>
                  <li><Link to="/blueprint" className="hover:text-white transition-colors">{t('nav.blueprint')}</Link></li>
                  <li><Link to="/build" className="hover:text-white transition-colors">{t('nav.build')}</Link></li>
                  <li><Link to="/about" className="hover:text-white transition-colors">{t('nav.about')}</Link></li>
                  <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
                  <li><Link to="/faq" className="hover:text-white transition-colors">{t('nav.faq')}</Link></li>
                </ul>
              </div>

              {/* Sector Spotlight */}
              <div>
                <h3 className="text-white font-display font-bold text-sm uppercase mb-8 tracking-widest">{t('footer.sector')}</h3>
                <ul className="space-y-4 text-sm text-slate-400">
                  <li className="flex items-center gap-2 group cursor-pointer">
                    <div className="w-1.5 h-1.5 rounded-full border border-[#FF1493] group-hover:bg-[#FF1493] transition-colors"></div>
                    <span className="group-hover:text-white transition-colors">Home Service Builders</span>
                  </li>
                  <li className="flex items-center gap-2 group cursor-pointer">
                    <div className="w-1.5 h-1.5 rounded-full border border-[#FF1493] group-hover:bg-[#FF1493] transition-colors"></div>
                    <span className="group-hover:text-white transition-colors">SaaS & Tech</span>
                  </li>
                  <li className="flex items-center gap-2 group cursor-pointer">
                    <div className="w-1.5 h-1.5 rounded-full border border-[#FF1493] group-hover:bg-[#FF1493] transition-colors"></div>
                    <span className="group-hover:text-white transition-colors">Professional Services</span>
                  </li>
                  <li className="flex items-center gap-2 group cursor-pointer">
                    <div className="w-1.5 h-1.5 rounded-full border border-[#FF1493] group-hover:bg-[#FF1493] transition-colors"></div>
                    <span className="group-hover:text-white transition-colors">E-commerce Scale</span>
                  </li>
                  <li className="flex items-center gap-2 group cursor-pointer">
                    <div className="w-1.5 h-1.5 rounded-full border border-[#FF1493] group-hover:bg-[#FF1493] transition-colors"></div>
                    <span className="group-hover:text-white transition-colors">Local Authority</span>
                  </li>
                  <li className="flex items-center gap-2 group cursor-pointer">
                    <div className="w-1.5 h-1.5 rounded-full border border-[#FF1493] group-hover:bg-[#FF1493] transition-colors"></div>
                    <span className="group-hover:text-white transition-colors">B2B Lead Gen</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Award Badges Section */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-24">
            {[
              { name: 'Clutch', rating: '5.0', reviews: '50+ Reviews' },
              { name: 'awwwards.', status: 'Multiple Awarded' },
              { name: 'CSSDesignAwards', status: 'Multiple Awarded' },
              { name: 'Tech Behemoths', status: 'Trusted Partner' },
              { name: 'UpCity', status: 'Top Rated Agency' },
              { name: 'DesignRush', status: 'Top Web Design' }
            ].map((award, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-6 flex flex-col items-center justify-center text-center group hover:bg-white/10 transition-colors">
                <span className="text-white font-display font-bold text-lg mb-1">{award.name}</span>
                <div className="flex flex-col">
                  {award.rating && <span className="text-[#FF1493] text-xs font-bold mb-1">★★★★★ {award.rating}</span>}
                  <span className="text-[10px] uppercase tracking-widest text-slate-500 group-hover:text-slate-300 transition-colors">{award.reviews || award.status}</span>
                </div>
              </div>
            ))}
          </div>
          
          {/* Bottom Bar */}
          <div className="flex flex-col lg:flex-row justify-between items-center pt-12 border-t border-white/10 gap-8 mb-8">
            <div className="flex flex-col md:flex-row items-center gap-8 text-[10px] text-slate-500 font-mono uppercase tracking-widest">
              <p>{t('footer.rights')}</p>
              <div className="flex gap-6">
                <Link to="/privacy" className="hover:text-white transition-colors">{t('footer.privacy')}</Link>
                <Link to="/terms" className="hover:text-white transition-colors">{t('footer.terms')}</Link>
                <Link to="#" className="hover:text-white transition-colors">{t('footer.cookie')}</Link>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <a href="#" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                  <Facebook size={14} />
                </a>
                <a href="#" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                  <Instagram size={14} />
                </a>
                <a href="#" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                  <Twitter size={14} />
                </a>
                <a href="#" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                  <Linkedin size={14} />
                </a>
              </div>
              <Link to="/contact">
                <button className="bg-[#FF1493] text-white text-[10px] font-black uppercase tracking-[0.2em] px-6 py-3 rounded-full hover:bg-white hover:text-black transition-all shadow-lg shadow-[#FF1493]/20">
                  {t('footer.speak')}
                </button>
              </Link>
            </div>
          </div>

          {/* Footer Signature */}
          <div className="flex justify-center lg:justify-end">
            <div className="footer-signature flex items-center whitespace-nowrap text-[12px] tracking-[0.5px] font-sans opacity-80">
              <span className="text-[#E2E8F0]">Powered by </span>
              <span className="text-[#FF1493] font-bold mx-1">NXLBYLDR CRM</span>
              <span className="text-[#94A3B8]"> managed by </span>
              <span className="ml-1">
                <span className="font-bold text-white uppercase tracking-tighter">VSUAL</span>
                <span className="text-[#94A3B8]">digitalmedia.com</span>
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* AI Assistant Widget */}
      <AiAssistant isIntroDone={isIntroDone} />

      {/* Book a Call Modal */}
      <BookACallModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* WCAG 2.1 COMPLIANT ACCESSIBILITY WIDGET (Bottom-Left Corner) */}
      <AccessibilityWidget />
    </div>
    </LayoutContext.Provider>
  );
};

export default Layout;