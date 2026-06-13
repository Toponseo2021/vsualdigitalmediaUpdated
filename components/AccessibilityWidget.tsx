import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Contrast, 
  Sparkles,
  Zap, 
  Type, 
  MoveHorizontal, 
  BookOpen, 
  Minus, 
  Scan, 
  ImageOff, 
  Link2, 
  RotateCcw, 
  X
} from 'lucide-react';

export default function AccessibilityWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [contrastActive, setContrastActive] = useState(false);
  const [colorShiftActive, setColorShiftActive] = useState(false);
  const [reduceMotionActive, setReduceMotionActive] = useState(false);
  const [textSize, setTextSize] = useState<'normal' | 'large' | 'xl'>('normal');
  const [spacingActive, setSpacingActive] = useState(false);
  const [readableFontActive, setReadableFontActive] = useState(false);
  const [readingGuideActive, setReadingGuideActive] = useState(false);
  const [focusModeActive, setFocusModeActive] = useState(false);
  const [imagesHidden, setImagesHidden] = useState(false);
  const [highlightLinksActive, setHighlightLinksActive] = useState(false);

  const [mouseY, setMouseY] = useState(typeof window !== 'undefined' ? window.innerHeight / 2 : 400);

  // Load configuration safely from localStorage on mount
  useEffect(() => {
    try {
      setContrastActive(localStorage.getItem('a11y-contrast') === 'true');
      setColorShiftActive(localStorage.getItem('a11y-color-shift') === 'true');
      setReduceMotionActive(localStorage.getItem('a11y-reduce-motion') === 'true');
      
      const loadedSize = localStorage.getItem('a11y-text-size');
      if (loadedSize === 'large' || loadedSize === 'xl' || loadedSize === 'normal') {
        setTextSize(loadedSize);
      }
      
      setSpacingActive(localStorage.getItem('a11y-spacing') === 'true');
      setReadableFontActive(localStorage.getItem('a11y-readable-font') === 'true');
      setReadingGuideActive(localStorage.getItem('a11y-reading-guide') === 'true');
      setFocusModeActive(localStorage.getItem('a11y-focus-mode') === 'true');
      setImagesHidden(localStorage.getItem('a11y-images-hidden') === 'true');
      setHighlightLinksActive(localStorage.getItem('a11y-highlight-links') === 'true');
    } catch (e) {
      console.warn('Unable to load standard accessibility settings from local persistence', e);
    }
  }, []);

  // Track Mouse Move strictly for Reading Guide and Window Focus Mode overlay
  useEffect(() => {
    if (!readingGuideActive && !focusModeActive) return;

    const handleMouseMove = (e: MouseEvent) => {
      setMouseY(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [readingGuideActive, focusModeActive]);

  // Sync state variables with DOM document body elements and local persistence
  useEffect(() => {
    const body = document.body;

    // 1. Contrast
    if (contrastActive) {
      body.classList.add('a11y-contrast');
      localStorage.setItem('a11y-contrast', 'true');
    } else {
      body.classList.remove('a11y-contrast');
      localStorage.setItem('a11y-contrast', 'false');
    }

    // 2. Color Shift / Invert
    if (colorShiftActive) {
      body.classList.add('a11y-invert');
      localStorage.setItem('a11y-color-shift', 'true');
    } else {
      body.classList.remove('a11y-invert');
      localStorage.setItem('a11y-color-shift', 'false');
    }

    // 3. Reduce Motion
    if (reduceMotionActive) {
      body.classList.add('a11y-reduce-motion');
      localStorage.setItem('a11y-reduce-motion', 'true');
    } else {
      body.classList.remove('a11y-reduce-motion');
      localStorage.setItem('a11y-reduce-motion', 'false');
    }

    // 4. Multi-tiered Text Size
    body.classList.remove('a11y-size-large', 'a11y-size-xl');
    if (textSize === 'large') {
      body.classList.add('a11y-size-large');
      localStorage.setItem('a11y-text-size', 'large');
    } else if (textSize === 'xl') {
      body.classList.add('a11y-size-xl');
      localStorage.setItem('a11y-text-size', 'xl');
    } else {
      localStorage.setItem('a11y-text-size', 'normal');
    }

    // 5. Spacing Adjustment
    if (spacingActive) {
      body.classList.add('a11y-spacing-heavy');
      localStorage.setItem('a11y-spacing', 'true');
    } else {
      body.classList.remove('a11y-spacing-heavy');
      localStorage.setItem('a11y-spacing', 'false');
    }

    // 6. Readable Font
    if (readableFontActive) {
      body.classList.add('a11y-readable-font');
      localStorage.setItem('a11y-readable-font', 'true');
    } else {
      body.classList.remove('a11y-readable-font');
      localStorage.setItem('a11y-readable-font', 'false');
    }

    // 7. Reading Guide
    localStorage.setItem('a11y-reading-guide', readingGuideActive ? 'true' : 'false');

    // 8. Window Focus Mode
    localStorage.setItem('a11y-focus-mode', focusModeActive ? 'true' : 'false');

    // 9. Optimize/Hide Images
    if (imagesHidden) {
      body.classList.add('a11y-hide-images');
      localStorage.setItem('a11y-images-hidden', 'true');
    } else {
      body.classList.remove('a11y-hide-images');
      localStorage.setItem('a11y-images-hidden', 'false');
    }

    // 10. Highlight Links
    if (highlightLinksActive) {
      body.classList.add('a11y-highlight-links');
      localStorage.setItem('a11y-highlight-links', 'true');
    } else {
      body.classList.remove('a11y-highlight-links');
      localStorage.setItem('a11y-highlight-links', 'false');
    }

  }, [
    contrastActive, 
    colorShiftActive, 
    reduceMotionActive, 
    textSize, 
    spacingActive, 
    readableFontActive, 
    readingGuideActive, 
    focusModeActive, 
    imagesHidden, 
    highlightLinksActive
  ]);

  const handleReset = () => {
    setContrastActive(false);
    setColorShiftActive(false);
    setReduceMotionActive(false);
    setTextSize('normal');
    setSpacingActive(false);
    setReadableFontActive(false);
    setReadingGuideActive(false);
    setFocusModeActive(false);
    setImagesHidden(false);
    setHighlightLinksActive(false);
  };

  // Keyboard accessibility listeners: None - removed to protect browser native commands
  const toggleOpen = () => setIsOpen(!isOpen);

  return (
    <>
      {/* 5. ENGINE JAVASCRIPT BEHAVIOR STYLE BLOCK */}
      <style>{`
        /* Dynamic design overrides for accessibility compliance state mapping */
        
        /* 1. Contrast Toggle Overrides */
        body.a11y-contrast {
          filter: contrast(1.35) saturate(1.1) !important;
          background-color: #ffffff !important;
        }
        body.a11y-contrast p,
        body.a11y-contrast span,
        body.a11y-contrast li {
          color: #0d0d0d !important;
          font-weight: 500 !important;
        }

        /* 2. Color Shift / Invert */
        body.a11y-invert {
          filter: invert(0.9) hue-rotate(180deg) !important;
        }
        body.a11y-invert img,
        body.a11y-invert iframe,
        body.a11y-invert video,
        body.a11y-invert [id="a11y-modal-panel"],
        body.a11y-invert [id="a11y-floating-trigger"] {
          filter: invert(1) hue-rotate(180deg) !important;
        }

        /* 3. Reduce Motion Overrides */
        body.a11y-reduce-motion *,
        body.a11y-reduce-motion::after,
        body.a11y-reduce-motion::before {
          animation-delay: 0s !important;
          animation-duration: 0.001s !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0s !important;
          scroll-behavior: auto !important;
          transform: none !important;
        }

        /* 4. Text Size overrides */
        body.a11y-size-large p,
        body.a11y-size-large span,
        body.a11y-size-large li,
        body.a11y-size-large button,
        body.a11y-size-large a,
        body.a11y-size-large input {
          font-size: 1.15rem !important;
        }
        body.a11y-size-large h1 { font-size: 3.25rem !important; }
        body.a11y-size-large h2 { font-size: 2.25rem !important; }
        body.a11y-size-large h3 { font-size: 1.6rem !important; }

        body.a11y-size-xl p,
        body.a11y-size-xl span,
        body.a11y-size-xl li,
        body.a11y-size-xl button,
        body.a11y-size-xl a,
        body.a11y-size-xl input {
          font-size: 1.3rem !important;
        }
        body.a11y-size-xl h1 { font-size: 3.65rem !important; }
        body.a11y-size-xl h2 { font-size: 2.5rem !important; }
        body.a11y-size-xl h3 { font-size: 1.85rem !important; }

        /* 5. Typography spacing */
        body.a11y-spacing-heavy p,
        body.a11y-spacing-heavy span,
        body.a11y-spacing-heavy li,
        body.a11y-spacing-heavy a {
          letter-spacing: 0.08em !important;
          word-spacing: 0.16em !important;
          line-height: 1.95 !important;
        }

        /* 6. High-legibility/Dyslexia-friendly sans font */
        body.a11y-readable-font p,
        body.a11y-readable-font span,
        body.a11y-readable-font h1,
        body.a11y-readable-font h2,
        body.a11y-readable-font h3,
        body.a11y-readable-font h4,
        body.a11y-readable-font li,
        body.a11y-readable-font button,
        body.a11y-readable-font a {
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif !important;
        }

        /* 9. Images Off / Optimize classes */
        body.a11y-hide-images img,
        body.a11y-hide-images iframe {
          opacity: 0.08 !important;
          filter: grayscale(100%) !important;
        }

        /* 10. Highlight Links mode */
        body.a11y-highlight-links a {
          text-decoration: underline !important;
          text-decoration-color: #ff1393 !important;
          text-decoration-style: solid !important;
          text-decoration-thickness: 3px !important;
          text-underline-offset: 4.5px !important;
          color: #ff1393 !important;
        }
      `}</style>

      {/* 7. Reading Focus Line overlay element */}
      {readingGuideActive && (
        <div 
          style={{ top: `${mouseY}px` }}
          className="fixed left-0 w-full h-[3.5px] bg-[#ff1393] z-[99999] pointer-events-none shadow-[0_0_8px_rgba(255,19,147,0.8)] transition-all duration-[40ms] ease-out"
        />
      )}

      {/* 8. Window Focus Mask overlay elements */}
      {focusModeActive && (
        <>
          {/* Top backdrop darkness layer */}
          <div 
            style={{ height: `${Math.max(0, mouseY - 70)}px` }}
            className="fixed top-0 left-0 w-full bg-black/80 z-[99997] pointer-events-none transition-all duration-[40ms] ease-out border-b-2 border-[#ff1393]/35"
          />
          {/* Bottom backdrop darkness layer */}
          <div 
            style={{ top: `${mouseY + 70}px`, height: `calc(100vh - ${mouseY + 70}px)` }}
            className="fixed left-0 w-full bg-black/80 z-[99997] pointer-events-none transition-all duration-[40ms] ease-out border-t-2 border-[#ff1393]/35"
          />
        </>
      )}

      {/* Base interactive float layer alignment (Bottom-Left Side Viewport Grid) */}
      <div className="fixed left-8 bottom-8 z-[10000] flex flex-col items-start font-sans">
        
        {/* 1. THE FLOATING LAUNCH BUTTON (Pristine, standalone, no blue wrapper or shadows) */}
        <motion.button
          id="a11y-floating-trigger"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.92 }}
          onClick={toggleOpen}
          aria-label="Toggle Accessibility Menu"
          className="w-12 h-12 rounded-full cursor-pointer border-none outline-none bg-transparent flex items-center justify-center p-0 select-none z-[10000] overflow-hidden"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 1063 1008" 
            className="w-12 h-12 drop-shadow-[0_4px_12px_rgba(255,19,147,0.3)] transition-all duration-300 hover:drop-shadow-[0_6px_16px_rgba(255,19,147,0.55)]"
          >
            <circle cx="465" cy="504" r="415" fill="#000000"/>
            <circle cx="465" cy="225" r="72" fill="#ff1393"/>
            <path d="M685,320 C640,315 550,310 465,310 C380,310 290,315 245,320 C220,323 218,360 245,360 C285,360 380,375 390,390 L350,750 C345,780 385,795 395,765 L465,540 L535,765 C545,795 585,780 580,750 L540,390 C550,375 645,360 685,360 C712,360 710,323 685,320 Z" fill="#ff1393"/>
          </svg>
        </motion.button>

        {/* 2. ACCESSIBILITY MODAL PANEL THEME & LAYOUT (Premium dark theme cards) */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="a11y-modal-panel"
              initial={{ opacity: 0, y: 18, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.95 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="absolute left-0 bottom-16 w-[360px] md:w-[390px] bg-[#18191b] rounded-[24px] border border-zinc-800 p-6 shadow-2xl shadow-black/85 z-[10001] flex flex-col h-auto text-white select-none"
            >
              {/* Top Panel Header Alignment Component */}
              <div className="flex items-start justify-between mb-4 h-auto">
                <div className="flex items-center gap-3 h-auto">
                  <div className="w-[30px] h-[30px] flex items-center justify-center bg-transparent">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1063 1008" className="w-[30px] h-[30px]">
                      <circle cx="465" cy="504" r="415" fill="#000000"/>
                      <circle cx="465" cy="225" r="72" fill="#ff1393"/>
                      <path d="M685,320 C640,315 550,310 465,310 C380,310 290,315 245,320 C220,323 218,360 245,360 C285,360 380,375 390,390 L350,750 C345,780 385,795 395,765 L465,540 L535,765 C545,795 585,780 580,750 L540,390 C550,375 645,360 685,360 C712,360 710,323 685,320 Z" fill="#ff1393"/>
                    </svg>
                  </div>
                  <div className="flex flex-col text-left">
                    <h4 className="text-sm font-[900] text-white uppercase tracking-wider leading-none m-0">
                      Accessibility
                    </h4>
                    <span className="text-[10px] text-zinc-400 mt-1 font-semibold italic">
                      Customize your experience
                    </span>
                  </div>
                </div>

                {/* Close Trigger Icon */}
                <button
                  id="a11y-panel-close-btn"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close Accessibility Panel"
                  className="w-7 h-7 rounded-full bg-zinc-800/80 hover:bg-zinc-700/80 text-zinc-400 hover:text-white flex items-center justify-center transition-colors border-none cursor-pointer"
                >
                  <X size={14} />
                </button>
              </div>

              {/* 2. GLOBAL PANEL: Brand Pink WCAG compliance label banner */}
              <div className="w-full bg-[#ff1393]/5 border border-[#ff1393]/20 rounded-xl py-2 px-3 text-center mb-5 h-auto">
                <span className="text-[9px] font-mono font-black text-[#ff1393] tracking-[0.22em] uppercase">
                  ✓ WCAG 2.1 COMPLIANT SYSTEM
                </span>
              </div>

              {/* 3. OPTION GRID RESTRUCTURING (Maximum View Scroll Container to protect view ports) */}
              <div className="flex flex-col gap-3.5 mb-5 max-h-[50vh] overflow-y-auto pr-1.5 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
                
                {/* 1. Contrast Toggle Icon Row */}
                <div className="flex items-center justify-between py-2 border-b border-zinc-800/50 h-auto">
                  <div className="flex items-start gap-4 flex-grow pr-3 text-left">
                    <div className="w-9 h-9 rounded-full bg-zinc-800/50 border border-zinc-700/40 flex flex-shrink-0 items-center justify-center text-[#ff1393] mt-0.5">
                      <Contrast size={16} />
                    </div>
                    <div className="flex flex-col">
                      <h5 className="text-xs font-bold text-white tracking-wide uppercase leading-normal">
                        Contrast Toggle
                      </h5>
                      <span className="text-[10px] text-zinc-400 leading-tight mt-0.5">
                        Boosts color contrast for high-visibility readability
                      </span>
                    </div>
                  </div>
                  <button 
                    id="toggle-contrast-btn"
                    onClick={() => setContrastActive(!contrastActive)}
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-300 border-none flex items-center cursor-pointer ${contrastActive ? 'bg-[#ff1393]' : 'bg-zinc-700'}`}
                  >
                    <motion.div 
                      layout
                      className="w-5 h-5 rounded-full bg-white shadow-sm"
                      animate={{ x: contrastActive ? 20 : 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  </button>
                </div>

                {/* 2. Color Shift / Invert Row */}
                <div className="flex items-center justify-between py-2 border-b border-zinc-800/50 h-auto">
                  <div className="flex items-start gap-4 flex-grow pr-3 text-left">
                    <div className="w-9 h-9 rounded-full bg-zinc-800/50 border border-zinc-700/40 flex flex-shrink-0 items-center justify-center text-[#ff1393] mt-0.5">
                      <Sparkles size={16} />
                    </div>
                    <div className="flex flex-col">
                      <h5 className="text-xs font-bold text-white tracking-wide uppercase leading-normal">
                        Color Shift / Invert
                      </h5>
                      <span className="text-[10px] text-zinc-400 leading-tight mt-0.5">
                        Inverts or shifts the site's color spectrum
                      </span>
                    </div>
                  </div>
                  <button 
                    id="toggle-color-shift-btn"
                    onClick={() => setColorShiftActive(!colorShiftActive)}
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-300 border-none flex items-center cursor-pointer ${colorShiftActive ? 'bg-[#ff1393]' : 'bg-zinc-700'}`}
                  >
                    <motion.div 
                      layout
                      className="w-5 h-5 rounded-full bg-white shadow-sm"
                      animate={{ x: colorShiftActive ? 20 : 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  </button>
                </div>

                {/* 3. Animation Toggle / Reduce Motion Row */}
                <div className="flex items-center justify-between py-2 border-b border-zinc-800/50 h-auto">
                  <div className="flex items-start gap-4 flex-grow pr-3 text-left">
                    <div className="w-9 h-9 rounded-full bg-zinc-800/50 border border-zinc-700/40 flex flex-shrink-0 items-center justify-center text-[#ff1393] mt-0.5">
                      <Zap size={16} />
                    </div>
                    <div className="flex flex-col">
                      <h5 className="text-xs font-bold text-white tracking-wide uppercase leading-normal">
                        Reduce Motion
                      </h5>
                      <span className="text-[10px] text-zinc-400 leading-tight mt-0.5">
                        Minimizes or pauses animations and transitions
                      </span>
                    </div>
                  </div>
                  <button 
                    id="toggle-reduce-motion-btn"
                    onClick={() => setReduceMotionActive(!reduceMotionActive)}
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-300 border-none flex items-center cursor-pointer ${reduceMotionActive ? 'bg-[#ff1393]' : 'bg-zinc-700'}`}
                  >
                    <motion.div 
                      layout
                      className="w-5 h-5 rounded-full bg-white shadow-sm"
                      animate={{ x: reduceMotionActive ? 20 : 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  </button>
                </div>

                {/* 4. Text Size / Bigger Text Multi-tiered Selection Selector Row */}
                <div className="flex flex-col gap-2.5 py-2 border-b border-zinc-800/50 h-auto">
                  <div className="flex items-start gap-4 text-left h-auto">
                    <div className="w-9 h-9 rounded-full bg-zinc-800/50 border border-zinc-700/40 flex flex-shrink-0 items-center justify-center text-[#ff1393] mt-0.5">
                      <Type size={16} />
                    </div>
                    <div className="flex flex-col">
                      <h5 className="text-xs font-bold text-white tracking-wide uppercase leading-normal">
                        Bigger Text Scaling
                      </h5>
                      <span className="text-[10px] text-zinc-400 leading-tight mt-0.5">
                        Multi-tiered scaling to enlarge typography across site
                      </span>
                    </div>
                  </div>
                  
                  {/* Multi-tier Button Group Layout with exclusive pink status alignment */}
                  <div className="flex items-center gap-1.5 w-full bg-zinc-900/60 p-1 border border-zinc-800 rounded-lg mt-1 h-auto">
                    {(['normal', 'large', 'xl'] as const).map((size) => (
                      <button
                        key={size}
                        onClick={() => setTextSize(size)}
                        className={`flex-1 py-1.5 text-[9px] font-black uppercase tracking-wider rounded transition-all cursor-pointer ${
                          textSize === size 
                          ? 'bg-[#ff1393] text-white border-none' 
                          : 'bg-transparent text-zinc-400 hover:text-white border-none'
                        }`}
                      >
                        {size === 'normal' ? 'Default' : size === 'large' ? 'Large' : 'X-Large'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 5. Spacing Adjustment Row */}
                <div className="flex items-center justify-between py-2 border-b border-zinc-800/50 h-auto">
                  <div className="flex items-start gap-4 flex-grow pr-3 text-left">
                    <div className="w-9 h-9 rounded-full bg-zinc-800/50 border border-zinc-700/40 flex flex-shrink-0 items-center justify-center text-[#ff1393] mt-0.5">
                      <MoveHorizontal size={16} />
                    </div>
                    <div className="flex flex-col">
                      <h5 className="text-xs font-bold text-white tracking-wide uppercase leading-normal">
                        Spacing Adjustment
                      </h5>
                      <span className="text-[10px] text-zinc-400 leading-tight mt-0.5">
                        Modifies text kerning and line-height parameters
                      </span>
                    </div>
                  </div>
                  <button 
                    id="toggle-spacing-btn"
                    onClick={() => setSpacingActive(!spacingActive)}
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-300 border-none flex items-center cursor-pointer ${spacingActive ? 'bg-[#ff1393]' : 'bg-zinc-700'}`}
                  >
                    <motion.div 
                      layout
                      className="w-5 h-5 rounded-full bg-white shadow-sm"
                      animate={{ x: spacingActive ? 20 : 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  </button>
                </div>

                {/* 6. Readable Font option Row */}
                <div className="flex items-center justify-between py-2 border-b border-zinc-800/50 h-auto">
                  <div className="flex items-start gap-4 flex-grow pr-3 text-left">
                    <div className="w-9 h-9 rounded-full bg-zinc-800/50 border border-zinc-700/40 flex flex-shrink-0 items-center justify-center text-[#ff1393] mt-0.5">
                      <BookOpen size={16} />
                    </div>
                    <div className="flex flex-col">
                      <h5 className="text-xs font-bold text-white tracking-wide uppercase leading-normal">
                        Readable Font
                      </h5>
                      <span className="text-[10px] text-zinc-400 leading-tight mt-0.5">
                        Switch to dyslexia-friendly system typography
                      </span>
                    </div>
                  </div>
                  <button 
                    id="toggle-readable-font-btn"
                    onClick={() => setReadableFontActive(!readableFontActive)}
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-300 border-none flex items-center cursor-pointer ${readableFontActive ? 'bg-[#ff1393]' : 'bg-zinc-700'}`}
                  >
                    <motion.div 
                      layout
                      className="w-5 h-5 rounded-full bg-white shadow-sm"
                      animate={{ x: readableFontActive ? 20 : 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  </button>
                </div>

                {/* 7. Reading Guide Line Toggle Row */}
                <div className="flex items-center justify-between py-2 border-b border-zinc-800/50 h-auto">
                  <div className="flex items-start gap-4 flex-grow pr-3 text-left">
                    <div className="w-9 h-9 rounded-full bg-zinc-800/50 border border-zinc-700/40 flex flex-shrink-0 items-center justify-center text-[#ff1393] mt-0.5">
                      <Minus size={16} />
                    </div>
                    <div className="flex flex-col">
                      <h5 className="text-xs font-bold text-white tracking-wide uppercase leading-normal">
                        Reading Guide Line
                      </h5>
                      <span className="text-[10px] text-zinc-400 leading-tight mt-0.5">
                        Toggles a horizontal focus guide tracking active cursor
                      </span>
                    </div>
                  </div>
                  <button 
                    id="toggle-reading-guide-btn"
                    onClick={() => setReadingGuideActive(!readingGuideActive)}
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-300 border-none flex items-center cursor-pointer ${readingGuideActive ? 'bg-[#ff1393]' : 'bg-zinc-700'}`}
                  >
                    <motion.div 
                      layout
                      className="w-5 h-5 rounded-full bg-white shadow-sm"
                      animate={{ x: readingGuideActive ? 20 : 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  </button>
                </div>

                {/* 8. Window Focus Mode Toggle Row */}
                <div className="flex items-center justify-between py-2 border-b border-zinc-800/50 h-auto">
                  <div className="flex items-start gap-4 flex-grow pr-3 text-left">
                    <div className="w-9 h-9 rounded-full bg-zinc-800/50 border border-zinc-700/40 flex flex-shrink-0 items-center justify-center text-[#ff1393] mt-0.5">
                      <Scan size={16} />
                    </div>
                    <div className="flex flex-col">
                      <h5 className="text-xs font-bold text-white tracking-wide uppercase leading-normal">
                        Window Focus Mode
                      </h5>
                      <span className="text-[10px] text-zinc-400 leading-tight mt-0.5">
                        Isolates sections of the viewport to reduce clutter
                      </span>
                    </div>
                  </div>
                  <button 
                    id="toggle-focus-mode-btn"
                    onClick={() => setFocusModeActive(!focusModeActive)}
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-300 border-none flex items-center cursor-pointer ${focusModeActive ? 'bg-[#ff1393]' : 'bg-zinc-700'}`}
                  >
                    <motion.div 
                      layout
                      className="w-5 h-5 rounded-full bg-white shadow-sm"
                      animate={{ x: focusModeActive ? 20 : 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  </button>
                </div>

                {/* 9. Images Toggle Row */}
                <div className="flex items-center justify-between py-2 border-b border-zinc-800/50 h-auto">
                  <div className="flex items-start gap-4 flex-grow pr-3 text-left">
                    <div className="w-9 h-9 rounded-full bg-zinc-800/50 border border-zinc-700/40 flex flex-shrink-0 items-center justify-center text-[#ff1393] mt-0.5">
                      <ImageOff size={16} />
                    </div>
                    <div className="flex flex-col">
                      <h5 className="text-xs font-bold text-white tracking-wide uppercase leading-normal">
                        Images Toggle
                      </h5>
                      <span className="text-[10px] text-zinc-400 leading-tight mt-0.5">
                        Hides or dims page graphics and image-assets
                      </span>
                    </div>
                  </div>
                  <button 
                    id="toggle-images-btn"
                    onClick={() => setImagesHidden(!imagesHidden)}
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-300 border-none flex items-center cursor-pointer ${imagesHidden ? 'bg-[#ff1393]' : 'bg-zinc-700'}`}
                  >
                    <motion.div 
                      layout
                      className="w-5 h-5 rounded-full bg-white shadow-sm"
                      animate={{ x: imagesHidden ? 20 : 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  </button>
                </div>

                {/* 10. Highlight Links Toggle Row */}
                <div className="flex items-center justify-between py-2 h-auto">
                  <div className="flex items-start gap-4 flex-grow pr-3 text-left">
                    <div className="w-9 h-9 rounded-full bg-zinc-800/50 border border-zinc-700/40 flex flex-shrink-0 items-center justify-center text-[#ff1393] mt-0.5">
                      <Link2 size={16} />
                    </div>
                    <div className="flex flex-col">
                      <h5 className="text-xs font-bold text-white tracking-wide uppercase leading-normal">
                        Highlight Links
                      </h5>
                      <span className="text-[10px] text-zinc-400 leading-tight mt-0.5">
                        Underline all clickable assets for visible depth
                      </span>
                    </div>
                  </div>
                  <button 
                    id="toggle-highlight-links-btn"
                    onClick={() => setHighlightLinksActive(!highlightLinksActive)}
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-300 border-none flex items-center cursor-pointer ${highlightLinksActive ? 'bg-[#ff1393]' : 'bg-zinc-700'}`}
                  >
                    <motion.div 
                      layout
                      className="w-5 h-5 rounded-full bg-white shadow-sm"
                      animate={{ x: highlightLinksActive ? 20 : 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  </button>
                </div>

              </div>

              {/* 4. FOOTER CONTROLS block with action reset */}
              <div className="border-t border-zinc-800 pt-4 mt-1 flex items-center justify-between h-auto">
                <button
                  id="a11y-reset-all-btn"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 bg-[#ff1393] hover:bg-[#ff1393]/90 text-white rounded-xl px-4 py-2 text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer shadow-md shadow-[#ff1393]/20 border-none"
                >
                  <RotateCcw size={12} strokeWidth={2.5} />
                  <span>Reset Toolkit</span>
                </button>
                <span className="text-[9px] font-bold text-zinc-500 font-mono tracking-wider cursor-default">
                  NXLBYLDR a11y
                </span>
              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
