import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ArrowRight, CheckCircle2, Globe, Zap, ShieldCheck, Award, Star, Search, Palette, Code, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import Button from '../components/Button';
import { LogoReveal } from '../components/LogoReveal';
import { HeroLogo } from '../components/HeroLogo';
import Layout from '../components/Layout';
import { useLanguage } from '../contexts/LanguageContext';
import BookACallModal from '../components/BookACallModal';

const getRollingMonths = () => {
  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun", 
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];
  const fullMonthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonthIdx = now.getMonth();
  
  const offsets = [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7];
  
  return offsets.map(offset => {
    const date = new Date(currentYear, currentMonthIdx + offset, 1);
    const mShort = monthNames[date.getMonth()];
    const mFull = fullMonthNames[date.getMonth()];
    const yearShort = date.getFullYear().toString().slice(-2);
    return {
      label: `${mShort} ${yearShort}'`,
      monthName: mFull,
    };
  });
};

const rolling = getRollingMonths();

const timelineData = [
  { label: rolling[0].label, pv: 240, eng: 120 },
  { label: rolling[1].label, pv: 260, eng: 140 },
  { label: rolling[2].label, pv: 220, eng: 110 },
  { label: rolling[3].label, pv: 250, eng: 130 },
  { isDivider: true, label: "CAMPAIGN STARTED" },
  { label: rolling[4].label, pv: 1200, eng: 850 },
  { label: rolling[5].label, pv: 1950, eng: 1400 },
  { label: rolling[6].label, pv: 2400, eng: 1850 },
  { label: rolling[7].label, pv: 2700, eng: 2100 },
  { label: rolling[8].label, pv: 2850, eng: 2350 },
  { label: rolling[9].label, pv: 2950, eng: 2500 },
  { label: rolling[10].label, pv: 3000, eng: 2650 },
];

const CountUp: React.FC<{ target: number; suffix?: string; trigger: boolean; duration?: number }> = ({ target, suffix = '', trigger, duration = 1500 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) {
      setCount(0);
      return;
    }

    let start = 0;
    const end = target;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out quad
      const easeOutQuad = (t: number) => t * (2 - t);
      const easedProgress = easeOutQuad(progress);

      setCount(Math.floor(easedProgress * end));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [trigger, target, duration]);

  return <span>{count}{suffix}</span>;
};

const Home: React.FC = () => {
  const { t } = useLanguage();
  const [showContent, setShowContent] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const [videoOpacity, setVideoOpacity] = useState(1);
  const [videoDisplay, setVideoDisplay] = useState('block');
  const videoRef = useRef<HTMLVideoElement>(null);
  
  const [activeMonth, setActiveMonth] = useState<number | null>(null);
  const [expandedAccordion, setExpandedAccordion] = useState<'pv' | 'eng' | null>(null);
  const [selectedOption, setSelectedOption] = useState<'A' | 'B' | 'C' | null>(null);
  const [auditUrl, setAuditUrl] = useState('');
  const [auditStep, setAuditStep] = useState(0);
  const [auditStatusText, setAuditStatusText] = useState('');
  const [auditSubmitted, setAuditSubmitted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBookCallModalOpen, setIsBookCallModalOpen] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');

  const chartSectionRef = useRef<HTMLDivElement>(null);
  const isChartInView = useInView(chartSectionRef, { once: true, amount: 0.15 });

  // Magnetic evasion state for BOOK A CALL button
  const [magneticCoords, setMagneticCoords] = useState({ x: 0, y: 0 });
  const [satelliteCoords, setSatelliteCoords] = useState({ x: 0, y: 48 });
  const runawayBtnRef = useRef<HTMLButtonElement>(null);
  
  // Refs for smooth LERP calculation to prevent stuttering
  const targetCoords = useRef({ x: 0, y: 0 });
  const currentCoords = useRef({ x: 0, y: 0 });
  const satelliteCurrentCoords = useRef({ x: 0, y: 48 });
  const orbitAngle = useRef(0);

  useEffect(() => {
    let animId: number;
    
    // Continuous LERP physics game loop
    const updatePhysics = () => {
      // Apply an easing coefficient modifier of exactly 0.08
      currentCoords.current.x += (targetCoords.current.x - currentCoords.current.x) * 0.08;
      currentCoords.current.y += (targetCoords.current.y - currentCoords.current.y) * 0.08;
      
      setMagneticCoords({
        x: currentCoords.current.x,
        y: currentCoords.current.y
      });

      // Update satellite orbit angle clockwise
      orbitAngle.current += 0.04;
      
      // Target for trailing satellite is button center plus current orbital radius 48px
      const targetSatX = currentCoords.current.x + Math.cos(orbitAngle.current) * 48;
      const targetSatY = currentCoords.current.y + Math.sin(orbitAngle.current) * 48;
      
      // Trailing lagging lag inertia with slower easing of 0.045
      satelliteCurrentCoords.current.x += (targetSatX - satelliteCurrentCoords.current.x) * 0.045;
      satelliteCurrentCoords.current.y += (targetSatY - satelliteCurrentCoords.current.y) * 0.045;
      
      setSatelliteCoords({
        x: satelliteCurrentCoords.current.x,
        y: satelliteCurrentCoords.current.y
      });
      
      animId = requestAnimationFrame(updatePhysics);
    };
    
    // Start the physics loop
    animId = requestAnimationFrame(updatePhysics);

    const handleMouseMove = (e: MouseEvent) => {
      if (!runawayBtnRef.current) return;
      
      const rect = runawayBtnRef.current.parentElement?.getBoundingClientRect() || runawayBtnRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const x = e.clientX - centerX;
      const y = e.clientY - centerY;
      const distance = Math.sqrt(x * x + y * y);
      
      // Keep-Away phase when cursor is playful and nearby, but not too close
      if (distance < 100 && distance > 35) {
        targetCoords.current = {
          x: -x * 0.5,
          y: -y * 0.5
        };
      } 
      // Snap-In phase when cursor breaks the 35px threshold for flawless conversion click
      else if (distance <= 35) {
        targetCoords.current = {
          x: x * 0.82,
          y: y * 0.82
        };
      } else {
        // Return smoothly to rest center
        targetCoords.current = { x: 0, y: 0 };
      }
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  useEffect(() => {
    // Loading screen duration
    const timer = setTimeout(() => setShowContent(true), 3000);

    // Handle initial anchor links
    if (window.location.hash === '#crm' || window.location.hash.includes('ai-automation')) {
      setTimeout(() => {
        const element = document.getElementById('ai-automation');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 3500); // Wait for intro
    } else if (window.location.hash === '#main-canvas') {
      setTimeout(() => {
        const element = document.getElementById('main-canvas');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
    
    return () => clearTimeout(timer);
  }, []);

  const handleVideoEnd = () => {
    setVideoOpacity(0);
    setTimeout(() => {
      setVideoDisplay('none');
      setVideoEnded(true);
    }, 1500); // 1.5s fade out
  };

  return (
    <Layout fluidInteractive={videoEnded}>
      <div className="overflow-hidden">
        
        {/* Video Layer */}
        {showContent && (
          <div 
            className="fixed inset-0 w-full h-full z-10 pointer-events-none overflow-hidden"
            style={{ 
              opacity: videoOpacity, 
              display: videoDisplay,
              transition: 'opacity 1.5s ease-in-out'
            }}
          >
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              onEnded={handleVideoEnd}
              className="w-full h-full object-cover"
            >
              <source src="https://assets.mixkit.co/videos/preview/mixkit-abstract-flowing-smoke-28-large.mp4" type="video/mp4" />
            </video>
          </div>
        )}

        {/* Section 1: Hero - Premium Black Background Hero Landing */}
        <section id="main-canvas" className="min-h-screen bg-[#000000] text-[#FFFFFF] pt-32 pb-20 flex flex-col justify-center relative overflow-hidden">
          {/* Faint pink connecting node meshes & ambient glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(255,0,122,0.12),transparent_70%)] pointer-events-none z-[1]" />
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-[#FF007A]/8 rounded-full blur-[130px] pointer-events-none z-[1]" />
          <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-[#FF7A00]/6 rounded-full blur-[140px] pointer-events-none z-[1]" />
          {/* Grid structure to represent mesh nodes */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,0,122,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,0,122,0.035)_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none z-[1]" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-[20] flex flex-col items-center justify-center text-center h-full">
            <Reveal>
              <div className="flex flex-col items-center text-center mx-auto">
                {/* Headline: Performance Revenue System */}
                <h1 
                  className="text-white font-medium leading-relaxed max-w-4xl mb-[3rem] text-center mx-auto"
                  style={{
                    fontSize: 'clamp(1.1rem, 2.2vw, 1.6rem)',
                    textAlign: 'center',
                    color: '#FFFFFF'
                  }}
                >
                  We Build the Websites and Run the Local Ads That Make Your Phone Ring.<br/>
                  Using Our Performance Revenue System
                </h1>

                {/* Middle Layer: NXLBYLDR Hero Logo Asset with Magenta Radiance Backdrop Glow */}
                <div className="relative flex flex-col items-center my-12 text-center mx-auto w-full max-w-md">
                   {/* Soft magenta/neon-pink radial backdrop blur glow element */}
                   <div 
                     className="absolute inset-0 w-[140%] h-[140%] -left-[20%] -top-[20%] pointer-events-none z-0" 
                     style={{
                       background: 'radial-gradient(circle, rgba(255,0,122,0.15) 0%, rgba(0,0,0,0) 70%)',
                       filter: 'blur(40px)'
                     }}
                   />
                   <svg xmlns="http://www.w3.org/2000/svg" viewBox="110 125 160 42" className="w-full h-auto text-center mx-auto relative z-10">
                    <g id="nxl_byldrs_white_paths">
                      <path fill="#FFFFFF" d="M132.67,129.38v22.79h-.12l-15.34-17.04v16.72h-2.53v-22.76h.14l15.33,17.02v-16.73h2.52Z"/>
                      <path fill="#FFFFFF" d="M142.98,140.18l-7.03-10.75h2.93l5.58,8.55,5.55-8.55h2.94l-7.04,10.75,7.6,11.64h-2.87l-6.19-9.36-6.18,9.36h-2.87l7.58-11.64Z"/>
                      <path fill="#FFFFFF" d="M169.73,149.3v2.51h-13.5v-22.38h2.53v19.87h10.97Z"/>
                      <path fill="#FFFFFF" d="M189.4,144.98c0,3.54-2.97,6.83-7.46,6.83h-9.55v-22.38h7.36c4.05,0,7.03,2.74,7.03,5.82,0,2.31-1.53,3.96-2.44,3.96,2.38,0,5.06,2.4,5.06,5.77ZM179.56,134.6h-1.46v3.51h1.42c1.29,0,2.26-.64,2.26-1.79.01-1.09-.94-1.72-2.22-1.72ZM183.7,144.27c0-1.31-.94-2.1-2.62-2.1h-2.97s0,4.24,0,4.24h2.93c1.36,0,2.66-.66,2.66-2.14Z"/>
                      <path fill="#FFFFFF" d="M194.12,142.15l-6.9-12.72h6.73l3.12,6.48,3.11-6.48h6.75l-6.91,12.72v9.66h-5.9v-9.66Z"/>
                      <path fill="#FFFFFF" d="M223.69,146.23v5.58h-14.51v-22.38h5.94v16.8h8.57Z"/>
                      <path fill="#FFFFFF" d="M245.78,140.65c0,6.94-4.65,11.16-12.26,11.16h-7.3v-22.37h7.3c7.61-.04,12.26,4.21,12.26,11.21ZM239.83,140.64c0-3.51-2.44-5.65-6.46-5.65h-1.36v11.23h1.42c3.97,0,6.4-2.11,6.4-5.58Z"/>
                      <path fill="#FFFFFF" d="M260.66,151.81l-5.98-9.72v9.72h-5.94l-.03-22.38h8.5c4.83,0,8.29,3.26,8.29,7.28,0,2.79-1.68,5.12-3.87,6.12l6,8.98h-6.97ZM254.65,139.26h2.43c1.26.02,2.42-.87,2.42-2.24s-1.17-2.25-2.42-2.25h-2.43v4.49Z"/>
                    </g>
                   </svg>
                   <div 
                     className="text-[10px] font-black tracking-[0.6em] uppercase text-[#9CA3AF] mt-4 select-none text-center relative z-10"
                   >
                     PERFORMANCE REVENUE SYSTEMS
                   </div>
                 </div>

                 {/* Bottom Layer: Primary CTA Button */}
                 <Link to="/our-work" className="mt-[4rem] self-center mx-auto">
                   <button 
                     className="px-10 py-5 bg-transparent border border-white text-white text-xs font-black tracking-[0.3em] hover:bg-gradient-to-r hover:from-[#FF007A] hover:to-[#FF00A8] hover:border-transparent transition-all duration-300 group relative overflow-hidden shadow-lg hover:shadow-[#FF007A]/25 cursor-pointer"
                   >
                     <span className="relative z-10">OUR WORK ➔</span>
                   </button>
                 </Link>
               </div>
             </Reveal>
           </div>
         </section>

      {/* Section 2: What We Do Best - White Background */}
      <section id="territory-dominance" className="py-32 bg-white text-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-20 text-left">
            <Reveal>
              <div className="flex items-center gap-2 mb-6 text-left">
                <div className="w-2 h-2 rounded-full bg-[#FF1493]"></div>
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500">{t('home.what_we_do_badge')}</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight text-left">
                {t('home.what_we_do_title')}
              </h2>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {[
              { 
                title: t('home.service_speed_title'), 
                desc: t('home.service_speed_desc'),
                icon: Zap
              },
              { 
                title: t('home.service_ai_title'), 
                desc: t('home.service_ai_desc'),
                icon: Terminal
              },
              { 
                title: t('home.service_afterhours_title'), 
                desc: t('home.service_afterhours_desc'),
                icon: ShieldCheck
              }
            ].map((service, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="p-10 rounded-3xl bg-slate-50 border border-slate-200 hover:border-[#FF1493]/50 transition-all group h-full">
                  <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-8 group-hover:bg-[#FF1493] group-hover:text-white transition-all">
                    <service.icon size={32} className="text-[#FF1493] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold mb-6">{service.title}</h3>
                  <p className="text-slate-600 text-[15px] leading-relaxed">{service.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2.5: Our Results - Animated Growth Chart */}
      <section ref={chartSectionRef} className="py-32 bg-gradient-to-b from-[#F8F9FA] via-[#F6F7F9] to-[#F4F5F7] text-[#111827] relative overflow-hidden">
        {/* Glowing Ambient Spotlights adapted for Light Mode */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#FF007A]/4 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#FF7A00]/4 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000004_1px,transparent_1px),linear-gradient(to_bottom,#00000004_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Reveal>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2.5 h-2.5 rounded-full bg-[#FF007A] shadow-[0_0_12px_rgba(255,0,122,0.6)]"></div>
              <span className="text-[10px] font-mono font-black uppercase tracking-[0.3em] text-[#FF007A]">Our Results</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-black uppercase leading-tight tracking-tight mb-16 max-w-4xl text-[#111827]">
              On average our campaigns drive an increase of <span className="text-[#FF007A]"><CountUp target={262} suffix="%" trigger={isChartInView} /></span> in visibility & <span className="text-[#FF7A00]"><CountUp target={170} suffix="%" trigger={isChartInView} /></span> in engagement*
            </h2>
          </Reveal>

          {/* Interactive Chart Dashboard Base in Light Mode */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 md:p-10 shadow-xl relative overflow-hidden">
            {/* Header Legend Area with Centered repositioning directly above bar graph zone */}
            <div className="flex flex-col items-start text-left gap-4 mb-10 border-b border-slate-200/60 pb-8">
              <div className="text-left">
                <span className="text-xs font-mono text-slate-500 uppercase tracking-widest block mb-1 text-left">DATA VERIFICATION TRACKER</span>
                <span className="text-[10px] font-mono text-slate-400 uppercase text-left">// SYSTEM INTEGRATION RUNS June 23 - April 24</span>
              </div>

              {/* Centered Interactive Legend Toggles out of the far right corner */}
              <div className="flex flex-col items-start gap-3 w-full text-left">
                <div className="text-[10.5px] font-mono font-black text-slate-500 uppercase tracking-wider mb-1 text-left">
                  Interactive Insights (Click to Decode Definitions)
                </div>
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono uppercase bg-slate-50 border border-slate-200 p-2 rounded-2xl shadow-xs">
                  <button
                    type="button"
                    onClick={() => setExpandedAccordion(expandedAccordion === 'pv' ? null : 'pv')}
                    className={`cursor-pointer flex items-center gap-2.5 px-5 py-2.5 rounded-xl transition-all select-none hover:bg-slate-100/85 focus:outline-none ${
                      expandedAccordion === 'pv' 
                        ? 'bg-white border border-[#FF007A]/30 text-slate-900 shadow-sm font-black' 
                        : 'border border-transparent text-slate-600 font-bold'
                    }`}
                  >
                    <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#FF007A] to-[#FF00A8] shadow-[0_0_8px_rgba(255,0,122,0.6)]"></div>
                    <span>Page Views</span>
                    <span className="text-[9px] font-bold text-[#FF007A] ml-1">
                      {expandedAccordion === 'pv' ? '▼ COLLAPSE' : '▲ LEARN MORE'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setExpandedAccordion(expandedAccordion === 'eng' ? null : 'eng')}
                    className={`cursor-pointer flex items-center gap-2.5 px-5 py-2.5 rounded-xl transition-all select-none hover:bg-slate-100/85 focus:outline-none ${
                      expandedAccordion === 'eng' 
                        ? 'bg-white border border-[#FF7A00]/30 text-slate-900 shadow-sm font-black' 
                        : 'border border-transparent text-slate-600 font-bold'
                    }`}
                  >
                    <div className="w-2.5 h-2.5 rounded-full bg-[#FF7A00] shadow-[0_0_8px_rgba(255,122,0,0.6)]"></div>
                    <span>User Engagement</span>
                    <span className="text-[9px] font-bold text-[#FF7A00] ml-1">
                      {expandedAccordion === 'eng' ? '▼ COLLAPSE' : '▲ LEARN MORE'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Crisp White Explanatory Tooltips */}
              <div className="w-full max-w-2xl mt-1">
                <AnimatePresence mode="wait">
                  {expandedAccordion === 'pv' && (
                    <motion.div
                      key="pv-info"
                      initial={{ height: 0, opacity: 0, y: -8 }}
                      animate={{ height: 'auto', opacity: 1, y: 0 }}
                      exit={{ height: 0, opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="overflow-hidden border border-[#FF007A]/15 bg-white rounded-2xl shadow-sm text-left"
                    >
                      <div className="p-5 bg-gradient-to-r from-[#FF007A]/3 to-transparent">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm">🖱️</span>
                          <h4 className="text-xs font-black font-mono tracking-wider uppercase text-slate-900">
                            What are Page Views?
                          </h4>
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed font-sans">
                          "This is the total number of local property owners who landed on your website. Before launching with us, the client averaged fewer than 500 views a month. Instantly at launch, our high-speed framework scaled them to over 3,000 targeted visitors per month."
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {expandedAccordion === 'eng' && (
                    <motion.div
                      key="eng-info"
                      initial={{ height: 0, opacity: 0, y: -8 }}
                      animate={{ height: 'auto', opacity: 1, y: 0 }}
                      exit={{ height: 0, opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="overflow-hidden border border-[#FF7A00]/15 bg-white rounded-2xl shadow-sm text-left"
                    >
                      <div className="p-5 bg-gradient-to-r from-[#FF7A00]/3 to-transparent">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm">📈</span>
                          <h4 className="text-xs font-black font-mono tracking-wider uppercase text-slate-900">
                            What is User Engagement?
                          </h4>
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed font-sans">
                          "This measures real actions—people clicking your phone number, filling out quote forms, and using your calculators. This proves that real buyers aren't just looking at your site, they are actively reaching out to book jobs."
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Scrollable grid frame for clean mobile UX in Light Mode */}
            <div className="overflow-x-auto select-none pb-4 scrollbar-thin scrollbar-thumb-slate-200">
               <div className="min-w-[840px] h-[585px] pt-[15rem] flex items-stretch gap-6 relative">
                
                {/* Y-Axis scale label column (fixed ratio spacing) */}
                <div className="flex flex-col justify-between text-right w-20 font-mono text-[10px] text-slate-600 select-none pr-2.5 relative mt-4">
                  {/* Vertical high-contrast label directly next to scale numbers */}
                  <div 
                    className="absolute left-[3px] top-[40%] -translate-y-1/2 -rotate-90 origin-left text-[8.5px] font-black tracking-[0.2em] text-slate-700 uppercase whitespace-nowrap opacity-85 z-20"
                    style={{ transform: 'translateY(-50%) rotate(-90deg)' }}
                  >
                    📊 Monthly Visitors & Actions
                  </div>
                  {[3000, 2500, 2000, 1000, 500, 50].map((tick) => (
                    <div 
                      key={tick} 
                      className="absolute right-2 -translate-y-1/2 font-bold text-slate-800"
                      style={{ top: `${((3000 - tick) / 2950) * 80 + 15}%` }}
                    >
                      {tick}
                    </div>
                  ))}
                </div>

                {/* Main chart grid with customized state overlay coverage */}
                <div className="flex-grow h-full relative border-b border-slate-300">
                  {/* Faint Light-gray Grid Lines */}
                  {[3000, 2500, 2000, 1000, 500, 50].map((tick) => (
                    <div 
                      key={tick} 
                      className="absolute left-0 right-0 border-t border-slate-150 select-none pb-1"
                      style={{ top: `${((3000 - tick) / 2950) * 80 + 15}%` }}
                    />
                  ))}

                  {/* Isolated Left Zone Header: "THE LEAKY BUCKET PHASE" */}
                  <div 
                    className="absolute left-[0.25rem] p-4.5 bg-[#FF7A00]/[0.05] border border-[#FF7A00]/15 rounded-2xl pointer-events-none z-20 text-left"
                    style={{ 
                      width: 'calc((4.05 / 12) * 100% - 1rem)',
                      bottom: 'calc(85% + 80px)'
                    }}
                  >
                    <div className="flex flex-col mb-1.5 select-none text-left">
                      <span className="text-xs sm:text-sm font-black font-display text-slate-800 uppercase tracking-tight text-left">❌ THE LEAKY BUCKET PHASE (Your Current Website Performance)</span>
                      <span className="text-[8.5px] font-mono font-black tracking-widest text-[#FF7A00] whitespace-nowrap uppercase mt-0.5 text-left">// WITHOUT SYSTEM: FLATLINED</span>
                    </div>
                    <div className="text-[10px] sm:text-[11px] leading-relaxed text-slate-600 font-sans tracking-wide max-w-[250px] select-none text-left animate-pulse">
                      This is where your business sits right now. Hidden technical errors and sluggish loading speeds keep you invisible on Google. Your phone stays quiet while local competitors take your leads.
                    </div>
                  </div>

                  {/* Isolated Right Zone Header: "THE NXLBYLDR ADVANTAGE" */}
                  <div 
                    className="absolute p-4.5 bg-[#FF007A]/[0.04] border border-[#FF007A]/15 rounded-2xl pointer-events-none z-20 text-left flex flex-col items-start"
                    style={{ 
                      left: 'calc((5.05 / 12) * 100% + 0.5rem)', 
                      width: 'calc((6.95 / 12) * 100% - 1rem)',
                      bottom: 'calc(85% + 80px)'
                    }}
                  >
                    <div className="flex flex-col mb-1.5 justify-start items-start select-none text-left">
                      <span className="text-xs sm:text-sm font-black font-display text-[#FF007A] uppercase tracking-tight text-left">⚡ THE NXLBYLDR ADVANTAGE (Your New Live Growth System)</span>
                      <span className="text-[8.5px] font-mono font-black tracking-widest text-[#FF007A] whitespace-nowrap uppercase mt-0.5 text-left">// WITH SYSTEM: ACTIVE RECOVERY</span>
                    </div>
                    <div className="text-[10px] sm:text-[11px] leading-relaxed text-slate-600 font-sans tracking-wide max-w-[390px] text-left select-none">
                      The exact moment your custom framework goes live. We pass Google's speed vitals instantly, ranking your trade business right at the top of local search fields so your phone starts ringing.
                    </div>
                  </div>

                  {/* LEFT SIDE BACKGROUND ZONE COVER (June - Sept columns) - 5% amber-gray opacity */}
                  <div 
                    className="absolute top-[15%] bottom-0 left-0 bg-[#FF7A00]/[0.05] border-r border-[#FF7A00]/10 z-0 pointer-events-none text-left"
                    style={{ width: 'calc((4.05 / 12) * 100%)' }}
                  />

                  {/* RIGHT SIDE BACKGROUND ZONE COVER (October - April columns) - 4% pink-gray opacity */}
                  <div 
                    className="absolute top-[15%] bottom-0 bg-[#FF007A]/[0.04] z-0 pointer-events-none"
                    style={{ left: 'calc((5.05 / 12) * 100%)', width: 'calc((6.95 / 12) * 100%)' }}
                  />

                  {/* Columns Layer */}
                  <div 
                    className="absolute grid grid-cols-12 gap-2 sm:gap-4 items-end z-10"
                    style={{ top: '15%', height: '80%', left: '0', right: '0' }}
                  >
                    {(() => {
                      let monthIndex = 0;
                      return timelineData.map((item, idx) => {
                        if ('isDivider' in item) {
                          return (
                            <div key={idx} className="h-full flex flex-col items-center justify-between relative py-2 select-none">
                              {/* Distinct high-contrast Charcoal-gray dividing line splitting the chart into two distinct eras */}
                              <div className="w-[1.5px] h-full bg-slate-500/80 relative flex items-center justify-center">
                                {/* Glowing Amber-Pink Bead */}
                                <div className="absolute top-[35%] w-2.5 h-2.5 rounded-full bg-[#FF007A] border border-white shadow-[0_0_8px_rgba(255,0,122,0.7)] animate-pulse" />
                              </div>
                              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                                <div className="bg-[#111827] border border-slate-700 text-white text-[7.5px] font-mono font-black py-0.5 px-1.5 rounded uppercase tracking-wider whitespace-nowrap rotate-[-90deg] md:rotate-0">
                                  {item.label}
                                </div>
                              </div>
                            </div>
                          );
                        }

                        const currentIdx = monthIndex;
                        monthIndex += 1;

                        const heightPV = `${(item.pv / 3000) * 100}%`;
                        const heightENG = `${(item.eng / 3000) * 100}%`;

                        // Is this the tallest explosion? Month 5 is at index 5 of timelineData
                        const isExplosionMonth = idx === 5;

                        return (
                          <div 
                            key={idx} 
                            className="h-full flex flex-col justify-end items-center group relative cursor-pointer"
                            onMouseEnter={() => setActiveMonth(idx)}
                            onMouseLeave={() => setActiveMonth(null)}
                          >
                            {/* Floating tooltip metrics overlay (Light Mode) */}
                            <div className="absolute -top-16 bg-white border border-slate-200 p-3 rounded-xl shadow-xl transition-all duration-350 opacity-0 group-hover:opacity-100 pointer-events-none z-30 min-w-[140px] text-left scale-95 group-hover:scale-100 flex flex-col gap-1 -translate-y-2">
                              <div className="text-[10px] font-mono font-bold text-[#FF007A] uppercase tracking-wider mb-0.5">{item.label}</div>
                              <div className="flex items-center gap-1.5">
                                <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#FF007A] to-[#FF00A8]"></div>
                                <div className="text-[10px] text-slate-700">Views: <span className="font-mono font-black text-slate-900">{item.pv.toLocaleString()}</span></div>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <div className="w-1.5 h-1.5 rounded-full bg-[#FF7A00]"></div>
                                <div className="text-[10px] text-slate-700">Engage: <span className="font-mono font-black text-slate-900">{item.eng.toLocaleString()}</span></div>
                              </div>
                            </div>

                            {/* Double Bars Container */}
                            <div className="w-full flex items-end justify-center gap-2 relative h-full">
                              
                              {/* Page Views Bar - Neon pink stroke gradient (#FF007A to #FF00A8) */}
                              <div 
                                className="w-3 sm:w-4.5 h-full flex items-end relative cursor-pointer origin-bottom hover:translate-y-[8px] hover:scale-y-[1.02]"
                                style={{ 
                                  transition: 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                                }}
                              >
                                <motion.div
                                  className="w-full rounded-t-lg bg-gradient-to-t from-[#FF007A] to-[#FF00A8] relative transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(255,0,122,0.6)]"
                                  style={{ 
                                    height: heightPV,
                                    originY: 1
                                  }}
                                  initial={{ scaleY: 0 }}
                                  animate={isChartInView ? { scaleY: 1 } : { scaleY: 0 }}
                                  transition={{ duration: 1.5, ease: 'easeOut', delay: currentIdx * 0.08 }}
                                />
                              </div>

                              {/* User Engagement Bar - Solid brilliant amber-orange (#FF7A00) */}
                              <div 
                                className="w-3 sm:w-4.5 h-full flex items-end relative cursor-pointer origin-bottom hover:translate-y-[8px] hover:scale-y-[1.02]"
                                style={{ 
                                  transition: 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                                }}
                              >
                                <motion.div
                                  className="w-full rounded-t-lg bg-[#FF7A00] relative transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(255,122,0,0.6)]"
                                  style={{ 
                                    height: heightENG,
                                    originY: 1
                                  }}
                                  initial={{ scaleY: 0 }}
                                  animate={isChartInView ? { scaleY: 1 } : { scaleY: 0 }}
                                  transition={{ duration: 1.5, ease: 'easeOut', delay: currentIdx * 0.08 + 0.04 }}
                                />
                              </div>

                              {/* Milestone JUMP Badge - Raised z-index & 24px/2rem clearance to prevent border slicing */}
                              {isExplosionMonth && (
                                <div className="absolute -top-[2.2rem] flex flex-col items-center z-50 pt-[24px]">
                                  <span className="text-[7.5px] font-mono font-black tracking-widest text-[#FF007A] bg-white border border-[#FF007A]/35 px-2 py-0.5 rounded leading-none select-none uppercase animate-bounce mb-1 shadow-[0_2px_12px_rgba(255,0,122,0.25)]">
                                    +380% JUMP
                                  </span>
                                </div>
                              )}
                            </div>

                            {/* X-Axis labels centered under bars */}
                            <div className="text-[10px] font-mono text-slate-500 text-left font-bold mt-3 select-none">
                              {item.label}
                            </div>
                          </div>
                        );
                      });
                    })()}
                  </div>
                </div>

              </div>
            </div>
                    {/* The Chronological Story Decoding Grid - Styled with Light Gray Background */}
            <div className="mt-16 p-8 sm:p-10 bg-[#F4F5F7] border border-slate-200 rounded-3xl text-left">
              <h3 className="text-xl sm:text-2xl font-display font-black text-[#111827] uppercase tracking-tight mb-8">
                How Your Growth Timeline Works
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Month 1-4 */}
                <div className="border border-slate-200 bg-white p-5 rounded-2xl relative overflow-hidden transition-all duration-350 hover:shadow-md">
                  <div className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest mb-3">// THE BASELINE</div>
                  <h4 className="text-sm font-black font-display text-slate-800 uppercase mb-2">Months 1–4 // The Baseline ({rolling[0].monthName} – {rolling[3].monthName})</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
                    This displays your historical traffic before switching to our system. Your old site sits flatlined because it lacks speed optimization and proper local keyword positioning.
                  </p>
                </div>

                {/* Month 5 */}
                <div className="border border-[#FF007A]/20 bg-white p-5 rounded-2xl relative overflow-hidden transition-all duration-350 hover:shadow-md">
                  <div className="absolute top-0 right-0 bg-[#FF007A] text-white text-[7px] font-mono font-black tracking-widest px-2 py-0.5 uppercase rounded-bl">BOOST</div>
                  <div className="text-[10px] font-mono font-bold text-[#FF007A] uppercase tracking-widest mb-3">// LAUNCH DAY SPIKE</div>
                  <h4 className="text-sm font-black font-display text-slate-800 uppercase mb-2 animate-pulse">Month 5 // Launch Day Spike ({rolling[4].monthName})</h4>
                  <p className="text-xs text-slate-700 leading-relaxed font-sans">
                    <strong>Zero waiting time.</strong> The exact moment our custom trade framework replaces your old site, traffic surges by <span className="text-[#FF007A] font-extrabold">+380%</span> due to instant Google speed-score passes.
                  </p>
                </div>

                {/* Months 6-8 */}
                <div className="border border-slate-200 bg-white p-5 rounded-2xl relative overflow-hidden transition-all duration-350 hover:shadow-md">
                  <div className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest mb-3">// COMPOUNDING VELOCITY</div>
                  <h4 className="text-sm font-black font-display text-slate-800 uppercase mb-2">Months 6–8 // Compounding Velocity ({rolling[5].monthName} – {rolling[7].monthName})</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
                    Your new high-speed site earns higher organic authority, pushing your business ahead of local competitors and driving calls directly to your phone.
                  </p>
                </div>

                {/* Months 9-11 */}
                <div className="border border-[#FF7A00]/15 bg-white p-5 rounded-2xl relative overflow-hidden transition-all duration-350 hover:shadow-md">
                  <div className="text-[10px] font-mono font-bold text-[#FF7A00] uppercase tracking-widest mb-3">// PEAK MARKET DOMINANCE</div>
                  <h4 className="text-sm font-black font-display text-slate-800 uppercase mb-2">Months 9–11 // Peak Market Dominance ({rolling[8].monthName} – {rolling[10].monthName})</h4>
                  <p className="text-xs text-slate-700 leading-relaxed font-sans">
                    Traffic stabilizes at maximum capacity, maintaining over 3,000 monthly visitors and generating a consistent stream of automated booking leads.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Layer: Website Performance Audit Hook */}
            <div className="mt-16 pt-12 border-t border-slate-200/60 text-left">
              {auditSubmitted && auditStep === 4 ? (
                /* Successful anonymous state display block */
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: 'spring', damping: 22 }}
                  className="bg-white border text-left rounded-3xl relative overflow-hidden"
                  style={{
                    border: '1.5px solid rgba(255, 0, 122, 0.25)',
                    boxShadow: '0 20px 40px -15px rgba(255, 0, 122, 0.18), 0 0 35px 4px rgba(255, 0, 122, 0.08)',
                    padding: '2.5rem'
                  }}
                >
                  <div className="mb-4 text-left">
                    <span className="text-[10px] font-mono font-black text-[#FF007A] tracking-widest uppercase block mb-2">// AUDIT REQUEST REGISTERED</span>
                    <h3 className="text-xl sm:text-3xl font-display font-black text-slate-950 uppercase tracking-tight text-left">
                      ⚡ AUDIT REQUEST CONFIRMED!
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-sans text-left">
                    Our design directors have registered your audit request for <strong className="text-[#FF007A] underline font-mono">{auditUrl}</strong>. We are compiling your personalized plain-English performance teardown video right now. Check your inbox!
                  </p>
                </motion.div>
              ) : (
                /* Outer Glassmorphism Block Profile matching design rules */
                <div className="border border-slate-200 bg-white p-6 sm:p-10 rounded-3xl relative overflow-hidden shadow-xl text-left">
                  
                  {/* Header labels */}
                  <div className="mb-8 text-left">
                    <span className="text-[10px] font-mono font-black text-[#FF7A00] tracking-widest uppercase block mb-2">// CONVERSION DIAGNOSTIC</span>
                    <h3 className="text-xl sm:text-3xl font-display font-black text-[#111827] uppercase tracking-tight text-left">
                      Where is your business stuck on this growth chart today?
                    </h3>
                  </div>

                  {/* Clickable diagnostic picker cards with brilliant amber active state highlights */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 text-left">
                    {/* Option A */}
                    <div
                      onClick={() => { setSelectedOption('A'); }}
                      className={`cursor-pointer p-5 rounded-2xl border transition-all duration-300 select-none text-left ${
                        selectedOption === 'A' 
                          ? 'border-[#FF7A00] bg-white ring-2 ring-[#FF7A00]/30 shadow-[0_0_20px_rgba(255,122,0,0.1)] scale-[1.01]' 
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3 text-left">
                        <span className="text-[9px] font-mono font-bold uppercase text-slate-500">// OPTION A</span>
                        <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${selectedOption === 'A' ? 'border-[#FF7A00] bg-[#FF7A00]' : 'border-slate-300 bg-transparent'}`}>
                          {selectedOption === 'A' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </div>
                      </div>
                      <h4 className="text-xs sm:text-sm font-black font-display text-slate-900 uppercase mb-1 text-left">
                        Option A: The Flatline Phase
                      </h4>
                      <p className="text-[11px] text-slate-600 leading-relaxed font-sans text-left">
                        "My website is live, but it isn't generating consistent calls, leads, or high-ticket visibility."
                      </p>
                    </div>

                    {/* Option B */}
                    <div
                      onClick={() => { setSelectedOption('B'); }}
                      className={`cursor-pointer p-5 rounded-2xl border transition-all duration-300 select-none text-left ${
                        selectedOption === 'B' 
                          ? 'border-[#FF7A00] bg-white ring-2 ring-[#FF7A00]/30 shadow-[0_0_20px_rgba(255,122,0,0.1)] scale-[1.01]' 
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3 text-left">
                        <span className="text-[9px] font-mono font-bold uppercase text-slate-500">// OPTION B</span>
                        <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${selectedOption === 'B' ? 'border-[#FF7A00] bg-[#FF7A00]' : 'border-slate-300 bg-transparent'}`}>
                          {selectedOption === 'B' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </div>
                      </div>
                      <h4 className="text-xs sm:text-sm font-black font-display text-slate-900 uppercase mb-1 text-left">
                        Option B: The Growth Gap
                      </h4>
                      <p className="text-[11px] text-slate-600 leading-relaxed font-sans text-left">
                        "I have a decent website, but I don't know if my local speed scores or keyword rankings are blocking traffic."
                      </p>
                    </div>

                    {/* Option C */}
                    <div
                      onClick={() => { setSelectedOption('C'); }}
                      className={`cursor-pointer p-5 rounded-2xl border transition-all duration-300 select-none text-left ${
                        selectedOption === 'C' 
                          ? 'border-[#FF7A00] bg-white ring-2 ring-[#FF7A00]/30 shadow-[0_0_20px_rgba(255,122,0,0.1)] scale-[1.01]' 
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3 text-left">
                        <span className="text-[9px] font-mono font-bold uppercase text-slate-500">// OPTION C</span>
                        <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${selectedOption === 'C' ? 'border-[#FF7A00] bg-[#FF7A00]' : 'border-slate-300 bg-transparent'}`}>
                          {selectedOption === 'C' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </div>
                      </div>
                      <h4 className="text-xs sm:text-sm font-black font-display text-slate-900 uppercase mb-1 text-left">
                        Option C: The Dominance Phase
                      </h4>
                      <p className="text-[11px] text-slate-600 leading-relaxed font-sans text-left">
                        "I am getting steady traffic, but I want to optimize conversion rates to maximize our monthly booking capacity."
                      </p>
                    </div>
                  </div>

                  {/* Audit form with Step 1 base URL input opening Step 2 Modal */}
                  <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!auditUrl) return;
                      setIsModalOpen(true);
                    }}
                    className="space-y-4 text-left"
                  >
                    {/* Interactive form body block with custom hover physics scaling + radial glow shadow */}
                    <motion.div 
                      whileHover={{ 
                        scale: 1.02,
                        boxShadow: '0 20px 40px -15px rgba(255, 0, 122, 0.15), 0 0 30px 2px rgba(255, 0, 122, 0.05)'
                      }}
                      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                      className="bg-white border border-slate-200/90 rounded-2xl p-2.5 flex flex-col md:flex-row items-stretch md:items-center gap-3 transition-colors shadow-sm relative overflow-hidden text-left"
                    >
                      <div className="relative flex-grow flex items-center text-left">
                        <span className="absolute left-4 text-slate-500 text-xs font-mono font-extrabold uppercase select-none">URL:</span>
                        <input
                          type="text"
                          value={auditUrl}
                          onChange={(e) => setAuditUrl(e.target.value)}
                          required
                          placeholder="Enter your current website URL (e.g., yourbusiness.com)"
                          className="w-full pl-16 pr-4 py-3.5 bg-transparent border-0 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-0 transition-all font-mono text-left"
                        />
                      </div>

                      {/* The tactile submit button itself styled with high energy neon pink gradient effects */}
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="cursor-pointer font-sans bg-gradient-to-r from-[#FF007A] to-[#FF00A8] text-white text-[10.5px] font-black tracking-widest py-4 px-8 rounded-xl uppercase select-none transition-shadow shrink-0 shadow-lg shadow-[#FF007A]/15 hover:shadow-[#FF007A]/30 text-center"
                      >
                        REQUEST FREE ARCHITECTURAL AUDIT ➔
                      </motion.button>
                    </motion.div>
                  </form>

                  {/* Expectation assurance footer */}
                  <div className="border-t border-slate-200/60 pt-6 mt-6 text-left">
                    <p className="text-[10.5px] sm:text-[11.5px] text-slate-700 leading-relaxed font-mono text-left">
                      📊 <strong>What happens next?</strong> We will run a deep-layer simulation matching your URL against our core performance vital metrics. You'll receive a plain-English video teardown showing exactly what is holding your phone back from ringing. No technical jargon—just clear fixes.
                    </p>
                  </div>

                </div>
              )}
            </div>
            
            {/* Disclaimer and context note */}
            <div className="border-t border-slate-200/65 pt-6 mt-6 text-left">
              <p className="text-[10px] font-mono text-slate-500 leading-relaxed uppercase">
                * Averages across active client campaigns. Values represent metrics normalized across roofing, plumbing, electrical, and custom high-end concrete projects during initial timeline duration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Our Process - White Background */}
      <section id="system-engineering" className="py-32 bg-white text-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-left mb-24">
            <Reveal>
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 text-left">{t('home.process_title')}</h2>
              <p className="text-slate-600 max-w-2xl text-left">{t('home.process_subtitle')}</p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { 
                phase: t('home.process_step1_phase'), 
                title: t('home.process_step1_title'), 
                items: ['Discovery', 'Wireframing', 'Content Strategy'],
                desc: t('home.process_step1_desc')
              },
              { 
                phase: t('home.process_step2_phase'), 
                title: t('home.process_step2_title'), 
                items: ['Concepts', 'Site Design', 'Interactivity'],
                desc: t('home.process_step2_desc')
              },
              { 
                phase: t('home.process_step3_phase'), 
                title: t('home.process_step3_title'), 
                items: ['Custom Blocks', 'Functionality', 'CMS'],
                desc: t('home.process_step3_desc')
              },
              { 
                phase: t('home.process_step4_phase'), 
                title: t('home.process_step4_title'), 
                items: ['QA Testing', 'Compliance', 'SEO'],
                desc: t('home.process_step4_desc')
              }
            ].map((step, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="relative">
                  <div className="text-[10px] font-black uppercase tracking-widest text-[#FF1493] mb-4">{step.phase}</div>
                  <h3 className="text-2xl font-bold mb-6">{step.title}</h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {step.items.map((item, idx) => (
                      <span key={idx} className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-500">{item}</span>
                    ))}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                  {i < 3 && <div className="hidden lg:block absolute top-1/2 -right-6 w-12 h-[1px] bg-slate-200"></div>}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: What Makes Us Different - White Background */}
      <section id="conversion-design" className="py-32 bg-white text-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <Reveal>
                <h2 className="text-4xl md:text-6xl font-display font-bold mb-12 leading-tight">
                  {t('home.different_title')}
                </h2>
                <div className="space-y-12">
                  {[
                    { 
                      title: t('home.different_card1_title'), 
                      desc: t('home.different_card1_desc'),
                      icon: <Star className="text-[#FF1493]" />
                    },
                    { 
                      title: t('home.different_card2_title'), 
                      desc: t('home.different_card2_desc'),
                      icon: <Award className="text-[#FF1493]" />
                    },
                    { 
                      title: t('home.different_card3_title'), 
                      desc: t('home.different_card3_desc'),
                      icon: <CheckCircle2 className="text-[#FF1493]" />
                    },
                    { 
                      title: t('home.different_card4_title'), 
                      desc: t('home.different_card4_desc'),
                      icon: <ShieldCheck className="text-[#FF1493]" />
                    }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-6">
                      <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                        <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
            
            <div className="relative">
              <Reveal delay={0.3}>
                <div className="aspect-square rounded-full border border-slate-200 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FF1493]/10 to-transparent opacity-50"></div>
                  <div className="text-left z-10 p-12">
                    <div className="text-8xl font-display font-bold text-black mb-4">100%</div>
                    <div className="text-sm font-bold uppercase tracking-[0.3em] text-[#FF1493] text-left">Bespoke Logic</div>
                    <p className="mt-6 text-slate-600 max-w-xs text-left">Every line of code and pixel is crafted in our LA and OC studios.</p>
                  </div>
                  
                  {/* Decorative Circles */}
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 border border-dashed border-slate-300 rounded-full scale-90"
                  ></motion.div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: NXL BYLDR CRM Playbook - The System in Light Mode */}
      <section id="ai-automation" className="py-32 bg-[#F4F5F7] text-[#111827] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-slate-200"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-left mb-20 whitespace-normal">
            <Reveal>
              <div className="inline-block px-4 py-1.5 bg-[#FF007A]/5 border border-[#FF007A]/15 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-[#FF007A] mb-8 select-none text-left">
                The Product: Performance Ecosystem
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-black mb-8 leading-tight text-[#111827] text-left">
                THE <span className="text-[#FF007A]">NXL BYLDR</span> <br/>CRM PLAYBOOK
              </h2>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* TIER 1 */}
            <Reveal delay={0.1}>
              <div className="p-10 rounded-[2.5rem] bg-white border border-slate-200 hover:border-[#FF007A]/50 shadow-sm hover:shadow-md transition-all group flex flex-col h-full relative overflow-hidden">
                <div className="mb-8">
                  <h3 className="text-2xl font-black mb-3 uppercase tracking-tight leading-snug text-[#111827]">THE PRESENCE ECOSYSTEM</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">Perfect for business owners who manually manage all incoming customer requests but need an elite web identity.</p>
                </div>
                
                <div className="space-y-4 mb-12 flex-grow">
                  {[
                    "Fully Bespoke, Ultra-Fast Response Website",
                    "Google Maps Setup & Local Search Optimization",
                    "Local Project Photo Posting Frameworks",
                    "Secure Private Cloud Web Hosting & Management"
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 size={18} className="text-[#FF007A]" />
                      <span className="text-sm text-slate-705 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link to="/build?tier=tier-2" className="w-full">
                  <button className="w-full py-4 bg-slate-100 text-slate-800 hover:bg-[#FF007A] hover:text-white font-black uppercase tracking-[0.2em] text-[10px] rounded-xl transition-all shadow-xs">
                    START A PROJECT ➔
                  </button>
                </Link>
              </div>
            </Reveal>

            {/* TIER 2 */}
            <Reveal delay={0.2}>
              <div className="p-10 rounded-[2.5rem] bg-white border border-[#FF007A]/20 hover:border-[#FF007A] shadow-md transition-all group flex flex-col h-full relative overflow-hidden">
                <div className="mb-8">
                  <h3 className="text-2xl font-black mb-3 text-[#111827] uppercase tracking-tight leading-snug">THE REVENUE PERFORMANCE SYSTEM</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">For scaling companies ready to automate their operations, stop missing calls, and run automated local ad budgets.</p>
                </div>
                
                <div className="space-y-4 mb-12 flex-grow">
                  {[
                    "Everything included in Tier 1 Website Ecosystem",
                    "Full NXLBYLDR CRM Automated Database Installation",
                    "Active Automated Missed-Call Text-Back Lead Recovery",
                    "24/7 Appointment Booking Smart AI Agents",
                    "Unified 8-Channel Message Command Dashboard"
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 size={18} className="text-[#FF007A]" />
                      <span className="text-sm text-slate-705 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link to="/build?tier=tier-3" className="w-full">
                  <button className="w-full py-4 bg-gradient-to-r from-[#FF007A] to-[#FF00A8] text-white font-black uppercase tracking-[0.2em] text-[10px] rounded-xl hover:opacity-90 transition-all shadow-lg shadow-[#FF007A]/15">
                    START A PROJECT ➔
                  </button>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 6: Final CTA - Premium Light Mode */}
      <section className="py-40 bg-[#F8F9FA] text-[#111827] text-left relative overflow-hidden z-[10]">
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-left">
          <Reveal>
            <h2 className="text-6xl md:text-9xl font-display font-black mb-12 tracking-tighter leading-[0.8] text-[#111827] text-left">
              {t('home.cta_title_1')}<br />
              <span className="text-[#FF007A]">{t('home.cta_title_2')}</span>
            </h2>
            <Link to="/build">
              <button className="rounded-full px-12 py-6 text-[10px] bg-gradient-to-r from-[#FF007A] to-[#FF00A8] text-white hover:opacity-90 shadow-lg shadow-[#FF007A]/15 hover:shadow-[#FF007A]/30 transition-all font-black uppercase tracking-[0.3em] cursor-pointer">
                START A PROJECT ➔
              </button>
            </Link>
          </Reveal>
        </div>
        
        {/* Decorative Background Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FF007A]/4 rounded-full blur-[120px] -z-0"></div>
      </section>

      {/* Section 7: Gateway Component - Light Design */}
      <section className="py-24 bg-[#F8FAFC] border-t border-[#E2E8F0] text-slate-900 relative z-[10]" style={{ paddingBottom: '240px' }}>
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <Reveal>
            <div className="p-8 sm:p-12 md:p-16 rounded-3xl bg-white border border-[#E2E8F0] shadow-sm flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden text-left">
              <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-[#FF1493]/5 rounded-full blur-[80px] pointer-events-none"></div>
              
              <div className="max-w-2xl text-left">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FF1493]/10 border border-[#FF1493]/20 rounded-full text-[10px] font-mono font-black uppercase tracking-widest text-[#FF1493] mb-4 text-left">
                  <Zap size={11} className="text-[#FF1493] animate-pulse" />
                  ENTRANCE METHOD
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-medium text-[#0F172A] mb-3 uppercase tracking-tight text-left">
                  Just starting out or running on a lean setup budget?
                </h3>
                <p className="text-slate-600 font-sans text-xs sm:text-sm leading-relaxed text-left">
                  If your business isn't quite ready for a fully automated, multi-channel revenue pipeline build, we’ve got you covered. You can still seal your foundational traffic leaks with our introductory, standalone accelerator tools.
                </p>
              </div>
              
              <div className="shrink-0 w-full md:w-auto text-left">
                <Link to="/magnet">
                  <button className="w-full md:w-auto px-8 py-4 bg-[#1E293B] text-white font-black uppercase text-[10px] tracking-widest rounded-xl hover:bg-[#FF1493] transition-all hover:shadow-lg hover:shadow-[#FF1493]/15 whitespace-nowrap cursor-pointer">
                    Explore Entry-Level Options ➔
                  </button>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Step 2 Interactive Modal Window */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-900/65 backdrop-blur-xs"
            />
            
            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', duration: 0.4 }}
              className="bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-8 w-full max-w-lg relative z-10 text-left"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer text-sm p-1"
                aria-label="Close modal"
              >
                ✕
              </button>
              
              <span className="text-[10px] font-mono font-black text-[#FF007A] tracking-widest uppercase block mb-2">// DATA OVERLAY CONSOLE</span>
              <h3 className="text-xl sm:text-2xl font-display font-black text-slate-950 uppercase tracking-tight mb-4 text-left">
                STEP 2 // COMPLETE SECURE REGISTRATION
              </h3>
              
              {/* Pre-Selected Option Feature */}
              <div className="border border-[#FF007A]/20 bg-[#FF007A]/[0.02] p-4 rounded-xl mb-6 flex items-center justify-between gap-4 text-left">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded bg-[#FF007A] text-white flex items-center justify-center text-[10px] font-black shrink-0 shadow-sm shadow-[#FF007A]/20">
                    ✓
                  </div>
                  <div className="text-left">
                    <h4 className="text-xs sm:text-sm font-black font-display text-slate-900 uppercase leading-snug">
                      Free Architectural Website Audit Video Breakdown
                    </h4>
                    <p className="text-[9px] text-slate-500 font-mono tracking-wider mt-0.5">// ACCELERATOR ANALYTICS MODULE</p>
                  </div>
                </div>
                <span className="text-[11px] font-black font-mono text-[#FF007A] whitespace-nowrap bg-white border border-[#FF007A]/15 px-2 py-1 rounded shadow-xs">$0.00 / FREE</span>
              </div>
              
              {/* Flush-Left Required Contact Fields */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setIsModalOpen(false);
                  setAuditSubmitted(true);
                  setAuditStep(4);
                }}
                className="space-y-4 text-left"
              >
                <div className="space-y-1.5 text-left">
                  <label className="block text-[10px] font-mono font-black text-slate-500 uppercase tracking-wider text-left">Full Name</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full border border-slate-200 bg-white rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#FF007A]/45 transition-all text-left font-mono"
                  />
                </div>
                
                <div className="space-y-1.5 text-left">
                  <label className="block text-[10px] font-mono font-black text-slate-500 uppercase tracking-wider text-left">Business Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your business email"
                    className="w-full border border-slate-200 bg-white rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#FF007A]/45 transition-all text-left font-mono"
                  />
                </div>
                
                <div className="space-y-1.5 text-left">
                  <label className="block text-[10px] font-mono font-black text-slate-500 uppercase tracking-wider text-left">Direct Mobile Number</label>
                  <input
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="Enter your direct mobile phone"
                    className="w-full border border-slate-200 bg-white rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#FF007A]/45 transition-all text-left font-mono"
                  />
                </div>
                
                {/* The Execution Button */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full cursor-pointer bg-gradient-to-r from-[#FF007A] to-[#FF00A8] text-white text-[11px] font-black tracking-widest py-4 rounded-xl uppercase select-none transition-shadow shadow-lg shadow-[#FF007A]/15 hover:shadow-[#FF007A]/30 text-center flex items-center justify-center font-sans"
                >
                  FINALIZE MY SECURE AUDIT BREAKDOWN ➔
                </motion.button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Magnetic Runaway Floating Action Button Wrapper */}
      <div 
        className="fixed bottom-[45px] right-[45px] z-[99999] pointer-events-auto"
        style={{
          width: '80px',
          height: '80px'
        }}
      >
        {/* Main Evasion Button */}
        <button
          id="magnetic-cta-fixed"
          ref={runawayBtnRef}
          onClick={() => {
            setIsBookCallModalOpen(true);
          }}
          style={{
            transform: `translate(${magneticCoords.x}px, ${magneticCoords.y}px)`,
            width: '80px',
            height: '80px',
            borderRadius: '50%'
          }}
          className="absolute inset-0 bg-gradient-to-tr from-[#FF007A] to-[#FF00A8] text-white flex items-center justify-center font-bold uppercase text-[9.5px] tracking-widest text-center shadow-2xl shadow-[#FF007A]/25 hover:shadow-[#FF007A]/45 cursor-pointer border border-white/40 select-none leading-tight font-sans"
        >
          BOOK A CALL
        </button>

        {/* Loose trailing satellite circle orbit */}
        <div 
          style={{
            width: '6px',
            height: '6px',
            background: 'rgba(255, 255, 255, 0.85)',
            borderRadius: '50%',
            position: 'absolute',
            left: '37px', // center of the 80px container
            top: '37px',
            transform: `translate(${satelliteCoords.x}px, ${satelliteCoords.y}px)`,
            pointerEvents: 'none',
            boxShadow: '0 0 8px rgba(255, 255, 255, 0.8)'
          }}
        />
      </div>

      {/* Integrated reactive calendar booking screen popup */}
      <BookACallModal isOpen={isBookCallModalOpen} onClose={() => setIsBookCallModalOpen(false)} />

    </div>
    </Layout>
  );
};

export default Home;
