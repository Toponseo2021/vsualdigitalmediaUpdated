import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BookACallModal from '../components/BookACallModal';

interface BlueprintPoint {
  num: string;
  title: string;
  problem: string;
  fix: string;
  get: string;
}

interface Section {
  title: string;
  points: BlueprintPoint[];
}

const BLUEPRINT_BLOB_TEXT = `===================================================================
      WELCOME TO YOUR NEXT LEVEL BLUEPRINT CHECKLIST (20-POINT FIX)
      20 Easy Ways To Stop Losing Jobs & Make More Money Online
                    Your Special Checklist Access
===================================================================

[ SECTION 1: FIXING YOUR LEAKS ]

POINT 01 // THE MISSED CALL FIX
• The Problem: You lose more than half your leads simply because you are too busy to answer the phone when it rings.
• The Fix: We set up an automatic text that messages back missed calls in less than 5 seconds.
• What You Get: You grab the lead and lock down the customer before they call your competitor.

POINT 02 // THE SLOW WEBSITE FIX
• The Problem: Slow websites make people leave. If your page takes more than 3 seconds to load, potential leads look somewhere else.
• The Fix: We build lightweight, clean websites that load instantly on mobile phones.
• What You Get: Visitors stay on your site, read your offer, and reach out to you instead of giving up.

POINT 03 // THE REAL COMPANY FIX
• The Problem: Using fake stock photos makes your business look fake, which scares away good leads.
• The Fix: Show real pictures of your team, your trucks, and your actual local work.
• What You Get: Instant trust. Leads see immediately that you are a real local business they can depend on.

[ SECTION 2: ADVERTISING REVENUE FIXES ]

POINT 04 // THE TRAPPED AD BUDGET
• The Problem: When you stop paying for ads, your customer leads stop completely.
• The Fix: Build local search engine power so your site gets found for free on Google Maps.
• What You Get: Free, permanent traffic that you don't have to keep buying.

POINT 05 // THE WASTED RADIUS ERROR
• The Problem: Most ad agencies send your ads to people living 50 miles away who are too far to service.
• The Fix: Only show your ads to specific zip codes where your best-paying clients live.
• What You Get: Every dollar spent goes to neighborhoods you actually want to work in.

POINT 06 // CHASING BAD REVIEWS
• The Problem: Forgetting to ask happy customers for a review keeps your business hidden on Google Maps.
• The Fix: Setup an automatic message that asks for a 5-star review the moment a job is finished.
• What You Get: Your Google rating climbs automatically while you sleep.

POINT 07 // TRACKING YOUR DOLLARS
• The Problem: Not knowing exactly which advertisement brought you your best customer.
• The Fix: Put simple digital tags on your forms so you can see where your money comes from.
• What You Get: No more guessing. Stop spending on bad ads and double down on what works.

[ SECTION 3: SYSTEM PSYCHOLOGY FIXES ]

POINT 08 // CONVOLUTED WORDING
• The Problem: Using big, confusing words that make it hard for people to understand what you sell.
• The Fix: Write short, simple sentences that say exactly what you do in 3 seconds.
• What You Get: Clear text that anyone can understand without getting bored.

POINT 09 // HIDDEN BUTTONS
• The Problem: Making customers search all over your page just to find your phone number or quote form.
• The Fix: Put huge, bright call buttons right at the top of the mobile screen.
• What You Get: More clicks and easier calls from customers who are in a hurry.

POINT 10 // NO PROOF MATRIX
• The Problem: Saying you are "the best" but showing zero proof that back it up.
• The Fix: Display big, clear Before-and-After pictures side by side on your homepage.
• What You Get: Visual proof that lets you charge premium prices because you proved your value.

[ SECTION 4: AUTOMATED OPERATIONS ]

POINT 11 // MIDNIGHT CAPTURE
• The Problem: Shutting your business down at 5 PM when customers are looking for help late at night.
• The Fix: Put an automatic chat assistant on your site to answer basic questions 24/7.
• What You Get: Fresh appointments waiting in your inbox when you wake up.

POINT 12 // TOO MANY APPS
• The Problem: Missing leads because you have messages scattered across Facebook, email, texts, and Yelp.
• The Fix: Pull every message path into one single inbox right on your phone.
• What You Get: Zero dropped leads. You can reply to everyone from one single screen.

POINT 13 // LOST CLIENT LEDGERS
• The Problem: Writing your customer info down on loose paper or messy spreadsheets.
• The Fix: Lock your phone numbers and emails into a clean, digital customer notebook.
• What You Get: A permanent asset. Easily text past clients for repeat business later.

POINT 14 // REVENGE FEES (LEASING ASSETS)
• The Problem: Marketing companies that hold your website hostage so you lose it if you stop paying them.
• The Fix: Build a custom site where you own 100% of the raw code files and domain keys.
• What You Get: Absolute ownership. Your website becomes a real business asset you can sell.

POINT 15 // STAGNANT SITES
• The Problem: Letting your website sit for months without checking to see if it still works right.
• The Fix: Spend 10 minutes every single month running performance checks.
• What You Get: A page that stays fast and secure year after year.

POINT 16 // REAL WORLD LINKS (QR CODES)
• The Problem: Not linking your physical yard signs or trucks to your digital system.
• The Fix: Print clean QR codes directly onto your physical marketing stuff.
• What You Get: People walking past your jobs can instantly scan and hire you with their phone camera.

POINT 17 // BAD PRICING VETTING
• The Problem: Spending hours on the phone talking to cheap leads who have zero budget.
• The Fix: Add a simple budget selector directly inside your estimate form.
• What You Get: Your schedule is protected. You only speak with serious buyers.

POINT 18 // SYSTEM OVERHEAD SLOWDOWN
• The Problem: Hiring expensive full-time receptionists just to write down names and schedule bookings.
• The Fix: Connect an automated calendar link where customers can pick a time slot themselves.
• What You Get: Less paperwork, zero payroll waste, and automatic calendar booking.

POINT 19 // FLYING BLIND
• The Problem: Changing parts of your website without measuring if your sales went up or down.
• The Fix: Keep a clean historical timeline sheet that tracks your true customer volume.
• What You Get: Complete control over your growth.

POINT 20 // UNLOCKED NEXT LEVEL BLUEPRINT
• The Solution: Bringing all 20 points together into a single automated engine.
• What You Get: A business that runs on software, acts fast, and captures every single dollar available in your market.

===================================================================
 Welcome to your Next Level BLUEPRINT Checklist.
 Print this list. Fix your system leaks. Keep your business safe.
 Official Website Support: https://visualdigitalmedia.com
===================================================================`;

const BLUEPRINT_SECTIONS: Section[] = [
  {
    title: "[ SECTION 1: FIXING YOUR LEAKS ]",
    points: [
      {
        num: "POINT 01",
        title: "THE MISSED CALL FIX",
        problem: "You lose more than half your leads simply because you are too busy to answer the phone when it rings.",
        fix: "We set up an automatic text that messages back missed calls in less than 5 seconds.",
        get: "You grab the lead and lock down the customer before they call your competitor."
      },
      {
        num: "POINT 02",
        title: "THE SLOW WEBSITE FIX",
        problem: "Slow websites make people leave. If your page takes more than 3 seconds to load, potential leads look somewhere else.",
        fix: "We build lightweight, clean websites that load instantly on mobile phones.",
        get: "Visitors stay on your site, read your offer, and reach out to you instead of giving up."
      },
      {
        num: "POINT 03",
        title: "THE REAL COMPANY FIX",
        problem: "Using fake stock photos makes your business look fake, which scares away good leads.",
        fix: "Show real pictures of your team, your trucks, and your actual local work.",
        get: "Instant trust. Leads see immediately that you are a real local business they can depend on."
      }
    ]
  },
  {
    title: "[ SECTION 2: ADVERTISING REVENUE FIXES ]",
    points: [
      {
        num: "POINT 04",
        title: "THE TRAPPED AD BUDGET",
        problem: "When you stop paying for ads, your customer leads stop completely.",
        fix: "Build local search engine power so your site gets found for free on Google Maps.",
        get: "Free, permanent traffic that you don't have to keep buying."
      },
      {
        num: "POINT 05",
        title: "THE WASTED RADIUS ERROR",
        problem: "Most ad agencies send your ads to people living 50 miles away who are too far to service.",
        fix: "Only show your ads to specific zip codes where your best-paying clients live.",
        get: "Every dollar spent goes to neighborhoods you actually want to work in."
      },
      {
        num: "POINT 06",
        title: "CHASING BAD REVIEWS",
        problem: "Forgetting to ask happy customers for a review keeps your business hidden on Google Maps.",
        fix: "Setup an automatic message that asks for a 5-star review the moment a job is finished.",
        get: "Your Google rating climbs automatically while you sleep."
      },
      {
        num: "POINT 07",
        title: "TRACKING YOUR DOLLARS",
        problem: "Not knowing exactly which advertisement brought you your best customer.",
        fix: "Put simple digital tags on your forms so you can see where your money comes from.",
        get: "No more guessing. Stop spending on bad ads and double down on what works."
      }
    ]
  },
  {
    title: "[ SECTION 3: SYSTEM PSYCHOLOGY FIXES ]",
    points: [
      {
        num: "POINT 08",
        title: "CONVOLUTED WORDING",
        problem: "Using big, confusing words that make it hard for people to understand what you sell.",
        fix: "Write short, simple sentences that say exactly what you do in 3 seconds.",
        get: "Clear text that anyone can understand without getting bored."
      },
      {
        num: "POINT 09",
        title: "HIDDEN BUTTONS",
        problem: "Making customers search all over your page just to find your phone number or quote form.",
        fix: "Put huge, bright call buttons right at the top of the mobile screen.",
        get: "More clicks and easier calls from customers who are in a hurry."
      },
      {
        num: "POINT 10",
        title: "NO PROOF MATRIX",
        problem: "Saying you are \"the best\" but showing zero proof that back it up.",
        fix: "Display big, clear Before-and-After pictures side by side on your homepage.",
        get: "Visual proof that lets you charge premium prices because you proved your value."
      }
    ]
  },
  {
    title: "[ SECTION 4: AUTOMATED OPERATIONS ]",
    points: [
      {
        num: "POINT 11",
        title: "MIDNIGHT CAPTURE",
        problem: "Shutting your business down at 5 PM when customers are looking for help late at night.",
        fix: "Put an automatic chat assistant on your site to answer basic questions 24/7.",
        get: "Fresh appointments waiting in your inbox when you wake up."
      },
      {
        num: "POINT 12",
        title: "TOO MANY APPS",
        problem: "Missing leads because you have messages scattered across Facebook, email, texts, and Yelp.",
        fix: "Pull every message path into one single inbox right on your phone.",
        get: "Zero dropped leads. You can reply to everyone from one single screen."
      },
      {
        num: "POINT 13",
        title: "LOST CLIENT LEDGERS",
        problem: "Writing your customer info down on loose paper or messy spreadsheets.",
        fix: "Lock your phone numbers and emails into a clean, digital customer notebook.",
        get: "A permanent asset. Easily text past clients for repeat business later."
      },
      {
        num: "POINT 14",
        title: "REVENGE FEES (LEASING ASSETS)",
        problem: "Marketing companies that hold your website hostage so you lose it if you stop paying them.",
        fix: "Build a custom site where you own 100% of the raw code files and domain keys.",
        get: "Absolute ownership. Your website becomes a real business asset you can sell."
      },
      {
        num: "POINT 15",
        title: "STAGNANT SITES",
        problem: "Letting your website sit for months without checking to see if it still works right.",
        fix: "Spend 10 minutes every single month running performance checks.",
        get: "A page that stays fast and secure year after year."
      },
      {
        num: "POINT 16",
        title: "REAL WORLD LINKS (QR CODES)",
        problem: "Not linking your physical yard signs or trucks to your digital system.",
        fix: "Print clean QR codes directly onto your physical marketing stuff.",
        get: "People walking past your jobs can instantly scan and hire you with their phone camera."
      },
      {
        num: "POINT 17",
        title: "BAD PRICING VETTING",
        problem: "Spending hours on the phone talking to cheap leads who have zero budget.",
        fix: "Add a simple budget selector directly inside your estimate form.",
        get: "Your schedule is protected. You only speak with serious buyers."
      },
      {
        num: "POINT 18",
        title: "SYSTEM OVERHEAD SLOWDOWN",
        problem: "Hiring expensive full-time receptionists just to write down names and schedule bookings.",
        fix: "Connect an automated calendar link where customers can pick a time slot themselves.",
        get: "Less paperwork, zero payroll waste, and automatic calendar booking."
      },
      {
        num: "POINT 19",
        title: "FLYING BLIND",
        problem: "Changing parts of your website without measuring if your sales went up or down.",
        fix: "Keep a clean historical timeline sheet that tracks your true customer volume.",
        get: "Complete control over your growth."
      },
      {
        num: "POINT 20",
        title: "UNLOCKED NEXT LEVEL BLUEPRINT",
        problem: "Bringing all 20 points together into a single automated engine.",
        fix: "",
        get: "A business that runs on software, acts fast, and captures every single dollar available in your market."
      }
    ]
  }
];

const MagneticButton: React.FC<{ onClick: () => void }> = ({ onClick }) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const [transform, setTransform] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || !buttonRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    // Mouse coordinates relative to the center of the bounding wrapper
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    const distance = Math.sqrt(x * x + y * y);

    // Controlled Magnetic "Keep-Away / Snap-In" Physics
    if (distance < 100 && distance > 35) {
      // Keep-Away phase: dynamic offset away from the cursor
      setTransform({
        x: -x * 0.45,
        y: -y * 0.45
      });
    } else if (distance <= 35) {
      // Snap Directly over cursor for Zero Frustration high click conversions
      setTransform({
        x: x * 0.85,
        y: y * 0.85
      });
    } else {
      setTransform({ x: 0, y: 0 });
    }
  };

  const handleMouseLeave = () => {
    setTransform({ x: 0, y: 0 });
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="vdm-magnetic-wrap pointer-events-auto"
      style={{
        width: '200px',
        height: '200px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        zIndex: 9999
      }}
    >
      <button
        ref={buttonRef}
        onClick={onClick}
        className="vdm-circle-cta select-none"
        style={{
          width: '120px',
          height: '120px',
          backgroundColor: '#FF007F', // Branded Hot Pink
          color: '#FFFFFF',
          border: 'none',
          borderRadius: '50%',
          fontFamily: "'Arial Black', Impact, sans-serif",
          fontSize: '13px',
          fontWeight: 900,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          lineHeight: '1.25',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 12px 30px rgba(255, 0, 127, 0.4), 0 0 0 4px rgba(255, 0, 127, 0.15)',
          transform: `translate(${transform.x}px, ${transform.y}px)`,
          transition: transform.x === 0 && transform.y === 0 
            ? 'transform 0.45s cubic-bezier(0.175, 0.885, 0.32, 1.275)' // Spring behavior back to center
            : 'transform 0.08s ease-out'
        }}
      >
        <span>BOOK A</span>
        <span>CALL</span>
      </button>
    </div>
  );
};

export default function Blueprint() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    runAudit: false,
    websiteUrl: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);

  const triggerDownload = () => {
    const blob = new Blob([BLUEPRINT_BLOB_TEXT], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'NXLBYLDR_NEXT_LEVEL_BLUEPRINT.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      triggerDownload();
    }, 1500);
  };

  return (
    <div id="blueprint-landing-root" className="relative min-h-screen bg-white text-slate-800 selection:bg-[#FF1493] selection:text-white pt-24 pb-20 overflow-hidden font-sans">
      {/* Premium subtle hot pink radial background glow elements */}
      <div id="blueprint-glow-top" className="absolute top-1/4 left-1/4 -translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#FF1493]/5 rounded-full blur-[120px] pointer-events-none z-0" />
      <div id="blueprint-glow-bottom" className="absolute bottom-1/4 right-1/4 translate-y-1/2 translate-x-1/2 w-[400px] h-[400px] bg-[#FF1493]/5 rounded-full blur-[100px] pointer-events-none z-0" />

      <div id="blueprint-main-content" className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 mt-4 md:mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Panel: Protocol Reveal Window */}
          <div className="lg:col-span-7 space-y-10">
            {/* Unified Business Header Section */}
            <motion.div 
              id="blueprint-hero-header"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <div className="inline-flex items-center gap-2 bg-slate-100 border border-slate-200 px-3.5 py-1.5 rounded-full shadow-sm">
                <span className="text-[10px] font-mono tracking-widest uppercase text-slate-600 font-bold">✨ YOUR SPECIAL BONUS ACCESS</span>
              </div>
              
              <h1 id="blueprint-main-headline" className="text-3xl sm:text-4xl lg:text-5xl font-display font-black tracking-tight text-[#111111] leading-tight">
                We understand you need to win and leads are your main need. Right now, your competition is getting leads. How do they do it?
              </h1>
              
              <p id="blueprint-cta-subline" className="text-lg sm:text-xl font-bold font-display text-[#FF1493] leading-snug border-l-4 border-[#FF1493] pl-4">
                Check out our BLUEPRINT Checklist if you want leads.
              </p>
            </motion.div>

            {/* Teaser Protocol Window Panel / Live Reveal Grid */}
            <motion.div 
              id="blueprint-protocols-teaser-container"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-6"
            >
              <div className="border border-slate-200 bg-[#F4F4F6] rounded-2xl p-6 md:p-8 space-y-8 shadow-sm">
                
                {/* Protocol Header Section */}
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <h3 className="font-display font-black tracking-wider uppercase text-xs text-[#111111]">
                    {isSubmitted ? "THE COMPLETE 20-POINT SYSTEM BLUEPRINT" : "POINTS 01 - 03 (UNLOCKED PREVIEW)"}
                  </h3>
                  <span className={`text-[10px] font-mono font-bold tracking-widest px-2.5 py-0.5 rounded border ${
                    isSubmitted 
                      ? 'text-emerald-700 bg-emerald-500/10 border-emerald-500/20' 
                      : 'text-[#FF1493] bg-[#FF1493]/10 border-[#FF1493]/20'
                  }`}>
                    {isSubmitted ? "LIVE STATUS // UNLOCKED ✔" : "LIVE STATUS // DEMO 🔒"}
                  </span>
                </div>

                {/* Section 1 Details: Always visible */}
                <div className="space-y-6">
                  {BLUEPRINT_SECTIONS[0].points.map((pt, i) => (
                    <div key={i} className="group transition-all duration-300">
                      <span className="block font-mono text-[#FF1493] text-xs font-bold tracking-wider mb-1.5">
                        • {pt.num} // {pt.title}
                      </span>
                      <div className="space-y-2 text-xs text-[#333333] pl-3.5 border-l border-slate-300/60 ml-1">
                        <p className="leading-relaxed"><strong className="text-[#111111] font-bold">The Problem:</strong> {pt.problem}</p>
                        <p className="leading-relaxed"><strong className="text-[#111111] font-bold">The Fix:</strong> {pt.fix}</p>
                        <p className="leading-relaxed"><strong className="text-[#111111] font-bold">What You Get:</strong> {pt.get}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Conditional Animated Magic Viewport Reveal for Points 4 through 20 */}
                <AnimatePresence initial={false}>
                  {!isSubmitted ? (
                    /* LOCKED CONTAINER BOX PANEL (Before Submission) */
                    <motion.div
                       key="blueprint-locked-preview-panel"
                       initial={{ opacity: 0, height: 0 }}
                       animate={{ opacity: 1, height: 'auto' }}
                       exit={{ opacity: 0, height: 0 }}
                       className="overflow-hidden"
                    >
                      <div className="relative mt-4 pt-6 border-t border-slate-200 text-center">
                        <span className="font-display font-black tracking-wider text-xs text-[#FF1493] uppercase block py-3 bg-[#FF1493]/5 border border-dashed border-[#FF1493]/30 rounded-xl">
                          [ 🔒 YOUR NEXT LEVEL BLUEPRINT POINTS 04 - 20 ARE LOCKED ]
                        </span>
                      </div>
                    </motion.div>
                  ) : (
                    /* DYNAMIC UNLOCKED REAL RENDER FOR SECTIONS 2 to 4 */
                    <motion.div
                      key="blueprint-unlocked-full-panel"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="space-y-8 pt-8 mt-8 border-t-2 border-slate-200 border-double overflow-hidden"
                    >
                      {BLUEPRINT_SECTIONS.slice(1).map((sec, secIdx) => (
                        <div key={secIdx} className="space-y-6 pt-2">
                          <div className="bg-[#FF1493]/5 border-l-4 border-[#FF1493] px-3.5 py-1.5">
                            <span className="text-[10px] font-mono font-black text-[#FF1493] tracking-widest uppercase">
                              {sec.title}
                            </span>
                          </div>
                          <div className="space-y-6">
                            {sec.points.map((pt, ptIdx) => (
                              <div key={ptIdx} className="group transition-all duration-300">
                                <span className="block font-mono text-[#FF1493] text-xs font-bold tracking-wider mb-1.5">
                                  • {pt.num} // {pt.title}
                                </span>
                                <div className="space-y-2 text-xs text-[#333333] pl-3.5 border-l border-slate-300/60 ml-1">
                                  {pt.num === "POINT 20" ? (
                                    <>
                                      <p className="leading-relaxed"><strong className="text-[#111111] font-bold">The Solution:</strong> {pt.problem}</p>
                                      <p className="leading-relaxed"><strong className="text-[#111111] font-bold">What You Get:</strong> {pt.get}</p>
                                    </>
                                  ) : (
                                    <>
                                      <p className="leading-relaxed"><strong className="text-[#111111] font-bold">The Problem:</strong> {pt.problem}</p>
                                      <p className="leading-relaxed"><strong className="text-[#111111] font-bold">The Fix:</strong> {pt.fix}</p>
                                      <p className="leading-relaxed"><strong className="text-[#111111] font-bold">What You Get:</strong> {pt.get}</p>
                                    </>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}

                      {/* Code-only download manual reminder option */}
                      <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
                        <div className="text-left w-full sm:w-auto">
                          <p className="text-xs font-bold text-emerald-900 uppercase font-mono tracking-wider">✓ AUTOMATIC BLUEPRINT DOWNLOAD INITIATED</p>
                          <p className="text-[11px] text-emerald-800 font-sans mt-0.5">The file has been dispatched. If details didn't transfer, tap below to pull the file manually.</p>
                        </div>
                        <button
                          onClick={triggerDownload}
                          className="whitespace-nowrap px-4 py-2 bg-emerald-600 lg:px-6 lg:py-2.5 text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-emerald-750 transition-colors"
                        >
                          Manual Download ➔
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </motion.div>
          </div>

          {/* Right Panel: High Converting Interactive Lead Form Container */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white border-2 border-[#FF1493] rounded-3xl p-6 md:p-8 shadow-[0_15px_45px_rgba(255,20,147,0.1)] relative"
            >
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#FF1493] text-white text-[9px] font-mono tracking-[0.25em] font-black py-1 px-4 rounded-full uppercase shadow-md shadow-[#FF1493]/30 whitespace-nowrap">
                NEXT LEVEL PORTAL ACTIVATED
              </div>

              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  /* THE DYNAMIC EDITABLE GHL FORM STATE */
                  <motion.div
                    key="blueprint-form-view"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <div className="text-center pt-2">
                      <h3 className="font-display font-black text-[#111111] text-lg leading-tight uppercase tracking-wide">
                        Unlock the Full 20-Point Protocol & Blueprint
                      </h3>
                      <p className="text-[10px] text-slate-500 tracking-wider font-mono uppercase mt-1">
                        Secure instant download link via system key credentials
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      {/* Full Name */}
                      <div className="space-y-1.5 text-left">
                        <label className="block text-[9px] uppercase tracking-widest font-black text-slate-800 ml-1">
                          Full Name
                        </label>
                        <input 
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="Your Full Name"
                          className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FF1493] hover:border-slate-400 text-[#111111] transition-colors placeholder-slate-400 font-sans font-medium"
                        />
                      </div>

                      {/* Email */}
                      <div className="space-y-1.5 text-left">
                        <label className="block text-[9px] uppercase tracking-widest font-black text-slate-800 ml-1">
                          Business Email
                        </label>
                        <input 
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="Your System Access Key (Email)"
                          className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FF1493] hover:border-slate-400 text-[#111111] transition-colors placeholder-slate-400 font-sans font-medium"
                        />
                      </div>

                      {/* Phone Number */}
                      <div className="space-y-1.5 text-left">
                        <label className="block text-[9px] uppercase tracking-widest font-black text-slate-800 ml-1">
                          Phone Number
                        </label>
                        <input 
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="Your Active Phone Code"
                          className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FF1493] hover:border-slate-400 text-[#111111] transition-colors placeholder-slate-400 font-sans font-medium"
                        />
                      </div>

                      {/* GHL Interactive Order Bump Checkbox Module */}
                      <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3 mt-1 select-none text-left">
                        <label className="flex items-start gap-3 cursor-pointer">
                          <input 
                            type="checkbox"
                            checked={formData.runAudit}
                            onChange={(e) => setFormData({ ...formData, runAudit: e.target.checked })}
                            className="mt-1 accent-[#FF1493] w-4 h-4 rounded border-slate-300 bg-white"
                          />
                          <div className="flex flex-col">
                            <span className="text-[11px] font-bold text-[#111111] leading-snug uppercase tracking-wider font-display">
                              YES! Also test my current website link for free. [$0 Free Bonus]
                            </span>
                            <span className="text-[9px] text-[#FF1493] font-bold font-mono tracking-wider mt-0.5">
                              [EXCLUSIVE FOUNDER OFFER]
                            </span>
                          </div>
                        </label>

                        {/* Interactive conditional child input block */}
                        <AnimatePresence>
                          {formData.runAudit && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="overflow-hidden space-y-1.5 pt-2 mt-2 border-t border-slate-200 text-left"
                            >
                              <label className="block text-[8px] uppercase tracking-widest font-black text-slate-800 ml-1">
                                Enter Your Website URL (e.g., www.mytradecompany.com)
                              </label>
                              <input 
                                type="text"
                                required={formData.runAudit}
                                value={formData.websiteUrl}
                                onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                                placeholder="www.mytradecompany.com"
                                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-[#FF1493] hover:border-slate-400 text-[#111111] transition-colors placeholder-slate-400 font-sans"
                              />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* CTA Submit Button */}
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full mt-4 bg-[#FF1493] text-white py-4 px-6 text-xs font-display font-black uppercase tracking-[0.1em] rounded-xl hover:bg-[#111111] transition-all duration-300 drop-shadow-[0_0_15px_rgba(255,20,147,0.3)] disabled:opacity-50 select-none flex items-center justify-center gap-2 cursor-pointer"
                      >
                        {isLoading ? (
                          <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            GENERATING SYSTEM MAP...
                          </>
                        ) : (
                          "Fill out the form to download your 20 simple fix Checklist instantly If you want leads that buy."
                        )}
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  /* THE REVEAL STATE (ACCESS GRANTED) IN PREMIUM LIGHT MODE */
                  <motion.div
                    key="blueprint-success-view"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-10 space-y-6 bg-white"
                  >
                    <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto text-emerald-600 text-3xl font-black">
                      ✓
                    </div>
                    
                    <div className="space-y-2">
                       <h4 className="font-display font-black text-lg text-[#111111] uppercase tracking-wider">
                         ACCESS GRANTED // WELCOME TO YOUR NEXT LEVEL BLUEPRINT
                       </h4>
                      <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed font-medium">
                        The full 20-Point simple checklist payload has been downloaded and auto-dispatched to <strong className="text-[#FF1493] font-bold">{formData.email}</strong>.
                      </p>
                    </div>

                    {formData.runAudit && (
                      <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl max-w-sm mx-auto text-left space-y-1">
                        <span className="text-[8px] font-mono font-bold text-slate-500 block tracking-widest uppercase">
                          WEBSITE TEST QUEUED
                        </span>
                        <span className="text-[11px] text-slate-700 font-sans leading-normal block">
                          Our analysis team will test <span className="font-mono text-[#FF1493] font-bold">{formData.websiteUrl}</span>. Expect your status update in your email.
                        </span>
                      </div>
                    )}

                    <div className="pt-2">
                      <p className="text-[9px] text-[#FF1493] font-mono tracking-wider uppercase font-bold bg-[#FF1493]/5 border border-[#FF1493]/10 py-1 px-3 rounded-full inline-block">
                        AUTOMATIC SYSTEM BLUEPRINT: INITIATED ✔
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          fullName: '',
                          email: '',
                          phone: '',
                          runAudit: false,
                          websiteUrl: '',
                        });
                      }}
                      className="px-6 py-2.5 border border-slate-300 bg-slate-50 rounded-full text-[10px] font-bold text-slate-800 uppercase tracking-widest hover:bg-[#111111] hover:text-white transition-all"
                    >
                      REQUEST AGAIN
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Designated Speech Bubble CTA below the Form card */}
            <div className="hidden md:flex flex-col items-center justify-center p-6 bg-slate-50 border border-slate-200 rounded-3xl text-center space-y-4 shadow-sm">
              <span className="text-[10px] font-mono tracking-widest uppercase text-slate-600 font-bold block">
                ⚡ PREFER A DIRECT SYSTEM STRATEGY RUN?
              </span>
              <button 
                onClick={() => setIsBookModalOpen(true)}
                className="vdm-speech-cta select-none"
              >
                <svg width="24" height="24" viewBox="0 0 24 24">
                  <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-2-1.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
                </svg>
                Book a Call
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* 6. INTERACTIVE SPEC HANDSHAKE-JIGGLE SPEECH BUBBLE CTA ("Book a Call") STYLE INJECTION */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes handshake-jiggle {
          0% { transform: rotate(0deg); }
          15% { transform: rotate(-4deg) scale(1.02); }
          30% { transform: rotate(3deg) scale(1.02); }
          45% { transform: rotate(-2deg) scale(1.02); }
          60% { transform: rotate(2deg) scale(1.02); }
          75% { transform: rotate(-1deg) scale(1.02); }
          90% { transform: rotate(1deg) scale(1.02); }
          100% { transform: rotate(0deg); }
        }

        .vdm-speech-cta {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background-color: #FFFFFF !important;
          color: #111111 !important;
          border: 3px solid #111111 !important;
          border-radius: 40px 40px 40px 5px !important; /* Sketchy speech bubble feel */
          padding: 14px 28px !important;
          font-family: 'Impact', 'Arial Black', sans-serif !important;
          font-size: 24px !important;
          text-transform: uppercase !important;
          cursor: pointer !important;
          transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease !important;
          position: relative !important;
          box-shadow: 4px 4px 0px #111111 !important;
        }

        /* Calendar Icon Fill State */
        .vdm-speech-cta svg {
          fill: #111111 !important;
          transition: fill 0.25s ease !important;
        }

        /* Interactive Hover State (Matching image_6d592a.png) */
        .vdm-speech-cta:hover {
          background-color: #111111 !important;
          color: #FFFFFF !important;
          border-color: #111111 !important;
          animation: handshake-jiggle 0.6s ease-in-out infinite alternate !important;
          box-shadow: 0px 0px 0px #111111 !important;
        }

        .vdm-speech-cta:hover svg {
          fill: #FFFFFF !important;
        }
      `}} />

      {/* Permanent floating magnetic hot pink circle widget */}
      <MagneticButton onClick={() => setIsBookModalOpen(true)} />

      {/* Actual integrated reactive calendar booking screen popup */}
      <BookACallModal isOpen={isBookModalOpen} onClose={() => setIsBookModalOpen(false)} />
    </div>
  );
}
