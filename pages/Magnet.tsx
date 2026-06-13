import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Zap, 
  Award, 
  Star, 
  CheckCircle2, 
  ArrowRight, 
  ShieldAlert, 
  PhoneCall, 
  MessageSquare, 
  HelpCircle, 
  TrendingUp,
  Cpu,
  ChevronDown,
  Info
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { Reveal } from '../components/Reveal';

interface QuizAnswers {
  leakage: string;
  textback: string;
  spending: string;
}

export default function MagnetPage() {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState<number>(1);
  const [answers, setAnswers] = useState<QuizAnswers>({
    leakage: '',
    textback: '',
    spending: ''
  });
  
  // Custom states for interactive detail blocks
  const [openDetails, setOpenDetails] = useState<Record<string, boolean>>({
    splashDef: false,
    part1: true,
    part2: false,
    part3: false,
    part4: false,
    part5: false,
  });

  const toggleDetail = (key: string) => {
    setOpenDetails(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Live rating calculation based on user options
  const calculateRating = () => {
    let score = 5.0;
    
    // Impact of Lead Leakage
    if (answers.leakage === 'moderate') score -= 1.0;
    if (answers.leakage === 'critical') score -= 2.0;
    
    // Impact of Missing Missed-Call Auto SMS
    if (answers.textback === 'manual') score -= 1.0;
    if (answers.textback === 'none') score -= 1.8;
    
    // Impact of erratic ad spending without conversion
    if (answers.spending === 'erratic') score -= 0.5;
    if (answers.spending === 'none') score -= 0.2; // organic reliance is stable, but slow

    // Ensure score does not fall under 1.0 or exceed 5.0
    return parseFloat(Math.max(1.0, Math.min(5.0, score)).toFixed(1));
  };

  const getSystemGrade = (score: number) => {
    if (score >= 4.5) return { label: 'Robust Grade A System', color: 'text-emerald-600', banner: 'bg-emerald-50 border-emerald-200' };
    if (score >= 3.0) return { label: 'Moderate Vulnerability Detect', color: 'text-amber-600', banner: 'bg-amber-50 border-amber-200' };
    return { label: 'CRITICAL REVENUE LEAK DETECTED', color: 'text-red-600 font-bold', banner: 'bg-red-50 border-red-200 animate-pulse' };
  };

  const currentScore = calculateRating();
  const systemGrade = getSystemGrade(currentScore);

  const resetQuiz = () => {
    setAnswers({ leakage: '', textback: '', spending: '' });
    setActiveStep(1);
  };

  return (
    <Layout>
      <div className="min-h-screen bg-[#F8F9FA] text-[#111827] pt-28 pb-24 overflow-hidden relative font-sans">
        {/* Neon Ambient Header Glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[250px] bg-[#FF007A]/5 rounded-full blur-[140px] pointer-events-none -translate-y-12"></div>
        <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-[#FF7A00]/5 rounded-full blur-[160px] pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          
          {/* Section: Headings */}
          <div className="text-center mb-10">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white border border-slate-200 rounded-full text-[9px] font-mono font-black uppercase tracking-[0.2em] text-[#FF007A] mb-4 shadow-xs select-none">
                <Cpu size={12} className="animate-spin text-[#FF007A]" />
                <span>CUSTOM TRADE LEAD ENGINE BLUEPRINT</span>
              </div>
              
              <h1 className="text-3xl md:text-5xl font-display font-medium text-[#111827] mb-4 tracking-tight leading-tight">
                If Your Business Has a <span className="text-[#FF007A] font-bold">Revenue Leak</span>,<br />
                We'll Take a Peek!
              </h1>
              
              <p className="text-slate-600 text-xs md:text-sm tracking-wide max-w-xl mx-auto font-sans leading-relaxed">
                Experience an interactive live blueprint of our highest-converting emergency-trade lead systems and find your local market leak.
              </p>
            </Reveal>
          </div>

          {/* Section: Splash Page Definition Accordion */}
          <div className="mb-12">
            <Reveal>
              <div className="border border-slate-200 rounded-2xl bg-white overflow-hidden shadow-sm">
                <details 
                  className="group"
                  open={openDetails.splashDef}
                  onToggle={(e) => setOpenDetails(prev => ({ ...prev, splashDef: (e.target as HTMLDetailsElement).open }))}
                >
                  <summary className="flex items-center justify-between p-5 cursor-pointer hover:bg-slate-50 select-none list-none [&::-webkit-details-marker]:hidden">
                    <div className="flex items-center gap-3">
                      <span className="text-xl group-open:rotate-180 transition-transform duration-300 text-[#FF007A]">🔽</span>
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.15em] text-[#FF007A] font-bold">
                        WAIT, WHAT EXACTLY IS A SPLASH PAGE? (Click to find out)
                      </span>
                    </div>
                    <ChevronDown size={14} className="text-slate-500 group-open:rotate-180 transition-transform duration-300" />
                  </summary>
                  
                  <div className="p-6 pt-0 font-mono text-[11.5px] text-slate-700 leading-relaxed border-t border-slate-100 bg-white">
                    {/* ASCII Style Border Frame with soft pink border accent layout */}
                    <div className="p-5 border border-dashed border-[#FF007A]/15 rounded-lg bg-slate-50/50 flex flex-col gap-2.5">
                      <div className="flex gap-2 text-[9px] text-[#FF007A]/40 uppercase font-bold tracking-widest border-b border-slate-100 pb-1.5 mb-1">
                        <span>┌</span><span>─────────────────────────────────────────────────────────────</span><span>┐</span>
                      </div>
                      <p className="px-1 md:px-3 text-slate-700 whitespace-pre-line leading-relaxed">
                        A "Splash Page" (also widely known as a Landing Page) is a highly focused, single-purpose webpage built with zero distracting navigation menus.
                        {"\n\n"}
                        Its only job is to guide a visitor toward taking one specific action—like calling you, booking a service, or taking a quiz. By eliminating clutter, it converts up to <strong className="text-slate-900 text-[12px] font-bold font-sans">400% better</strong> than a traditional website homepage.
                      </p>
                      <div className="flex gap-2 text-[9px] text-[#FF007A]/40 uppercase font-bold tracking-widest border-t border-slate-100 pt-1.5 mt-1">
                        <span>└</span><span>─────────────────────────────────────────────────────────────</span><span>┘</span>
                      </div>
                    </div>
                  </div>
                </details>
              </div>
            </Reveal>
          </div>

          {/* Section: SPLASH PAGE CAPABILITIES (Interactive Accordions with Onboarding "Why it's vital") */}
          <div className="mb-16">
            <Reveal>
              <div className="flex items-center gap-2 mb-6 border-b border-slate-200 pb-2">
                <TrendingUp size={14} className="text-[#FF007A]" />
                <h2 className="text-xs uppercase font-bold tracking-[0.2em] text-slate-500 font-mono">
                  I. Splash Page Capabilities & Mechanics
                </h2>
              </div>
            </Reveal>

            <div className="space-y-4">
              {/* Part 1 */}
              <Reveal delay={0.05}>
                <div className="border border-slate-200 hover:border-[#FF007A]/40 focus-within:border-[#FF007A]/50 rounded-2xl bg-white shadow-sm transition-all duration-300 overflow-hidden">
                  <details 
                    className="group" 
                    open={openDetails.part1}
                    onToggle={(e) => setOpenDetails(prev => ({ ...prev, part1: (e.target as HTMLDetailsElement).open }))}
                  >
                    <summary className="flex items-center justify-between p-5 cursor-pointer hover:bg-slate-50 select-none list-none [&::-webkit-details-marker]:hidden">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-slate-150 border border-slate-200 text-[11px] text-[#FF007A] font-black font-mono">⚡</span>
                        <span className="font-serif text-[13px] md:text-[14px] text-slate-800 font-bold">
                          Part 1: Hero Header Attention Lock-In
                        </span>
                      </div>
                      <ChevronDown size={14} className="text-slate-500 group-open:rotate-180 transition-transform duration-300" />
                    </summary>
                    <div className="p-6 pt-0 border-t border-slate-100 bg-white text-xs leading-relaxed space-y-3 font-sans">
                      <p className="text-slate-700">
                        Designed with zero distractions—no master navigation header menu tree, no multi-link footers, and zero external routes. It loads in a blazing <strong className="text-slate-900 font-mono">150ms</strong> straight onto cellular connections.
                      </p>
                      <div className="p-4 bg-[#FF007A]/3 border border-[#FF007A]/15 rounded-xl text-slate-750 text-[11px]">
                        <strong className="text-slate-900 font-bold block not-italic mb-1 uppercase tracking-wider text-[9px] text-[#FF007A]">Why it's vital:</strong>
                        "A browser visitor decides to stay or leave in 2.8 seconds. A zero-distraction layout removes all leaks. A classic header navbar bleeds off up to 60% of clicks. Shaking off external exits keeps phone dial clicks focused."
                      </div>
                    </div>
                  </details>
                </div>
              </Reveal>

              {/* Part 2 */}
              <Reveal delay={0.1}>
                <div className="border border-slate-200 hover:border-[#FF007A]/40 focus-within:border-[#FF007A]/50 rounded-2xl bg-white shadow-sm transition-all duration-300 overflow-hidden">
                  <details 
                    className="group" 
                    open={openDetails.part2}
                    onToggle={(e) => setOpenDetails(prev => ({ ...prev, part2: (e.target as HTMLDetailsElement).open }))}
                  >
                    <summary className="flex items-center justify-between p-5 cursor-pointer hover:bg-slate-50 select-none list-none [&::-webkit-details-marker]:hidden">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-slate-150 border border-slate-200 text-[11px] text-[#FF007A] font-black font-mono">⭐</span>
                        <span className="font-serif text-[13px] md:text-[14px] text-slate-800 font-bold">
                          Part 2: High-Authority Google GMB Social Proof
                        </span>
                      </div>
                      <ChevronDown size={14} className="text-slate-500 group-open:rotate-180 transition-transform duration-300" />
                    </summary>
                    <div className="p-6 pt-0 border-t border-slate-100 bg-white text-xs leading-relaxed space-y-3 font-sans">
                      <p className="text-slate-700">
                        Integrates authentic local search metadata indicators, verified five-star rating highlights, and prominent feedback badge elements right next to the principal hotline.
                      </p>
                      <div className="p-4 bg-[#FF007A]/3 border border-[#FF007A]/15 rounded-xl text-slate-750 text-[11px]">
                        <strong className="text-slate-900 font-bold block not-italic mb-1 uppercase tracking-wider text-[9px] text-[#FF007A]">Why it's vital:</strong>
                        "Social proof is absolute local currency. Showcasing actual, authentic GMB reviews right at the entry point immediately establishes unmatched buyer authority and lets the prospect bypass traditional trust checkpoints."
                      </div>
                    </div>
                  </details>
                </div>
              </Reveal>

              {/* Part 3 */}
              <Reveal delay={0.15}>
                <div className="border border-slate-200 hover:border-[#FF007A]/40 focus-within:border-[#FF007A]/50 rounded-2xl bg-white shadow-sm transition-all duration-300 overflow-hidden">
                  <details 
                    className="group" 
                    open={openDetails.part3}
                    onToggle={(e) => setOpenDetails(prev => ({ ...prev, part3: (e.target as HTMLDetailsElement).open }))}
                  >
                    <summary className="flex items-center justify-between p-5 cursor-pointer hover:bg-slate-50 select-none list-none [&::-webkit-details-marker]:hidden">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-slate-150 border border-slate-200 text-[11px] text-[#FF007A] font-black font-mono">✏️</span>
                        <span className="font-serif text-[13px] md:text-[14px] text-slate-800 font-bold">
                          Part 3: Friction-Free Multi-Step Intake Engine
                        </span>
                      </div>
                      <ChevronDown size={14} className="text-slate-500 group-open:rotate-180 transition-transform duration-300" />
                    </summary>
                    <div className="p-6 pt-0 border-t border-slate-100 bg-white text-xs leading-relaxed space-y-3 font-sans">
                      <p className="text-slate-700">
                        Replaces stale multi-field quote forms with lightweight, friction-free interactive step buttons, converting static homework into simple, user-friendly tap options.
                      </p>
                      <div className="p-4 bg-[#FF007A]/3 border border-[#FF007A]/15 rounded-xl text-slate-755 text-[11px]">
                        <strong className="text-slate-900 font-bold block not-italic mb-1 uppercase tracking-wider text-[9px] text-[#FF007A]">Why it's vital:</strong>
                        "Static forms make prospects work. Dynamic, engaging progress questionnaires build compliance loops via progressive micro-commitments, lifting completion yields by up to 300% without quality drop."
                      </div>
                    </div>
                  </details>
                </div>
              </Reveal>

              {/* Part 4 */}
              <Reveal delay={0.2}>
                <div className="border border-slate-200 hover:border-[#FF007A]/40 focus-within:border-[#FF007A]/50 rounded-2xl bg-white shadow-sm transition-all duration-300 overflow-hidden">
                  <details 
                    className="group" 
                    open={openDetails.part4}
                    onToggle={(e) => setOpenDetails(prev => ({ ...prev, part4: (e.target as HTMLDetailsElement).open }))}
                  >
                    <summary className="flex items-center justify-between p-5 cursor-pointer hover:bg-slate-50 select-none list-none [&::-webkit-details-marker]:hidden">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-slate-155 border border-slate-200 text-[11px] text-[#FF007A] font-black font-mono">📱</span>
                        <span className="font-serif text-[13px] md:text-[14px] text-slate-800 font-bold">
                          Part 4: Autopilot Missed-Call SMS Lead Recovery
                        </span>
                      </div>
                      <ChevronDown size={14} className="text-slate-500 group-open:rotate-180 transition-transform duration-300" />
                    </summary>
                    <div className="p-6 pt-0 border-t border-slate-100 bg-white text-xs leading-relaxed space-y-3 font-sans">
                      <p className="text-slate-700">
                        Instantly fires an automated "Speed-to-Lead" SMS text back to incoming phone calls that are missed or go unanswered after hours, recovering leads within 60 seconds.
                      </p>
                      <div className="p-4 bg-[#FF007A]/3 border border-[#FF007A]/15 rounded-xl text-slate-755 text-[11px]">
                        <strong className="text-slate-900 font-bold block not-italic mb-1 uppercase tracking-wider text-[9px] text-[#FF007A]">Why it's vital:</strong>
                        "The speed-to-lead trade standard is unforgiving. Waiting even 5 minutes to call back a lead drops connection success by 80%. Automated SMS capture locks in the client's intent before they look for another provider."
                      </div>
                    </div>
                  </details>
                </div>
              </Reveal>

              {/* Part 5 */}
              <Reveal delay={0.25}>
                <div className="border border-slate-200 hover:border-[#FF007A]/40 focus-within:border-[#FF007A]/50 rounded-2xl bg-white shadow-sm transition-all duration-300 overflow-hidden">
                  <details 
                    className="group" 
                    open={openDetails.part5}
                    onToggle={(e) => setOpenDetails(prev => ({ ...prev, part5: (e.target as HTMLDetailsElement).open }))}
                  >
                    <summary className="flex items-center justify-between p-5 cursor-pointer hover:bg-slate-50 select-none list-none [&::-webkit-details-marker]:hidden">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-slate-155 border border-slate-200 text-[11px] text-[#FF007A] font-black font-mono">📞</span>
                        <span className="font-serif text-[13px] md:text-[14px] text-slate-800 font-bold">
                          Part 5: Bulletproof Click-to-Call Hot-line Link
                        </span>
                      </div>
                      <ChevronDown size={14} className="text-slate-500 group-open:rotate-180 transition-transform duration-300" />
                    </summary>
                    <div className="p-6 pt-0 border-t border-slate-100 bg-white text-xs leading-relaxed space-y-3 font-sans">
                      <p className="text-slate-700">
                        Configures prominent click-to-dial tap zones with custom emergency priority tags to stream incoming queries straight to your dispatch line.
                      </p>
                      <div className="p-4 bg-[#FF007A]/3 border border-[#FF007A]/15 rounded-xl text-slate-755 text-[11px]">
                        <strong className="text-slate-900 font-bold block not-italic mb-1 uppercase tracking-wider text-[9px] text-[#FF007A]">Why it's vital:</strong>
                        "Local emergency projects are won or lost on swift convenience. Providing clean, tap-to-dial targets immediately initiates phone conversation and locks down billable callouts instantly."
                      </div>
                    </div>
                  </details>
                </div>
              </Reveal>
            </div>
          </div>


          {/* Section: LEAD CAPTURE ENGINE QUIZ */}
          <div className="mb-14 border border-slate-200 rounded-3xl bg-white p-[1.5px] relative overflow-hidden shadow-xl">
            {/* Outer Glowing Border Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#FF007A]/5 via-transparent to-transparent pointer-events-none rounded-3xl"></div>
            
            <div className="bg-white p-6 md:p-10 rounded-3xl relative z-10">
              
              <div className="flex items-center justify-between mb-8 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <HelpCircle size={15} className="text-[#FF007A]" />
                  <h3 className="text-xs uppercase font-bold tracking-[0.25em] text-[#111827] font-mono">
                    II. Revenue Leak Assessment Quiz
                  </h3>
                </div>
                
                {/* Steps tracker */}
                <span className="font-mono text-[10px] bg-slate-50 border border-slate-200 text-[#FF007A] px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  Question {activeStep} of 3
                </span>
              </div>

              {/* Steps Layout */}
              <AnimatePresence mode="wait">
                {activeStep === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <h4 className="text-base md:text-lg font-serif text-[#111827] font-bold leading-snug">
                      1. How many inbound trade inquiries or phone calls do you lose track of weekly?
                    </h4>
                    
                    <div className="grid grid-cols-1 gap-3">
                      {[
                        { id: 'low', label: '0 to 2 potential calls', detail: 'Low Leak Risk Status' },
                        { id: 'moderate', label: '3 to 5 potential calls', detail: 'Moderate System Seepage' },
                        { id: 'critical', label: '6+ inquiries / missed bookings', detail: 'Critical Revenue Hazard Level' },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => {
                            setAnswers(prev => ({ ...prev, leakage: opt.id }));
                            setActiveStep(2);
                          }}
                          className={`cursor-pointer w-full text-left p-4.5 rounded-xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-2 ${
                            answers.leakage === opt.id 
                              ? 'border-[#FF007A] bg-[#FF007A]/5 text-[#FF007A] font-bold shadow-sm' 
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          <span className="text-xs font-bold font-sans">{opt.label}</span>
                          <span className="font-mono text-[9px] uppercase tracking-wider opacity-85 bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                            {opt.detail}
                          </span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <h4 className="text-base md:text-lg font-serif text-[#111827] font-bold leading-snug">
                      2. When a customer calls after-hours and gets your voicemail, do you have an automated text-back setup?
                    </h4>
                    
                    <div className="grid grid-cols-1 gap-3">
                      {[
                        { id: 'full', label: 'Yes, fully active backup messaging automation', detail: 'Failsafe Enabled' },
                        { id: 'manual', label: 'No, I manually review and reply when available', detail: 'Lag Response Risk' },
                        { id: 'none', label: 'No, they leave a voicemail, or just hang up', detail: 'Emergency Drift Loss' },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => {
                            setAnswers(prev => ({ ...prev, textback: opt.id }));
                            setActiveStep(3);
                          }}
                          className={`cursor-pointer w-full text-left p-4.5 rounded-xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-2 ${
                            answers.textback === opt.id 
                              ? 'border-[#FF007A] bg-[#FF007A]/5 text-[#FF007A] font-bold shadow-sm' 
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          <span className="text-xs font-bold font-sans">{opt.label}</span>
                          <span className="font-mono text-[9px] uppercase tracking-wider opacity-85 bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                            {opt.detail}
                          </span>
                        </button>
                      ))}
                    </div>

                    <button 
                      onClick={() => setActiveStep(1)} 
                      className="cursor-pointer text-[10px] font-mono text-slate-505 hover:text-slate-800 uppercase tracking-wider"
                    >
                      ← Back to Question 1
                    </button>
                  </motion.div>
                )}

                {activeStep === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <h4 className="text-base md:text-lg font-serif text-[#111827] font-bold leading-snug">
                      3. Are you currently running paid local traffic campaigns to win service contracts or urgent bookings?
                    </h4>
                    
                    <div className="grid grid-cols-1 gap-3">
                      {[
                        { id: 'roi', label: 'Yes, and we track acquisition ROI with precision', detail: 'Systems Converged' },
                        { id: 'erratic', label: 'Yes, but leads are erratic or too expensive', detail: 'Ad Spend Friction' },
                        { id: 'none', label: 'No, we rely purely on organic search or referrals', detail: 'Fixed Growth Limit' },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => {
                            setAnswers(prev => ({ ...prev, spending: opt.id }));
                            setActiveStep(4); // completion summary element
                          }}
                          className={`cursor-pointer w-full text-left p-4.5 rounded-xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-2 ${
                            answers.spending === opt.id 
                              ? 'border-[#FF007A] bg-[#FF007A]/5 text-[#FF007A] font-bold shadow-sm' 
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          <span className="text-xs font-bold font-sans">{opt.label}</span>
                          <span className="font-mono text-[9px] uppercase tracking-wider opacity-85 bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                            {opt.detail}
                          </span>
                        </button>
                      ))}
                    </div>

                    <button 
                      onClick={() => setActiveStep(2)} 
                      className="cursor-pointer text-[10px] font-mono text-slate-505 hover:text-slate-800 uppercase tracking-wider"
                    >
                      ← Back to Question 2
                    </button>
                  </motion.div>
                )}

                {activeStep === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6 text-center"
                  >
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#FF007A]/10 border border-[#FF007A]/30 text-white mb-2">
                      <Award size={24} className="text-[#FF007A]" />
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-lg md:text-xl font-serif text-[#111827] font-medium">
                        Diagnostics Complete
                      </h4>
                      <p className="text-xs text-slate-500 font-sans max-w-sm mx-auto">
                        Your Trade Lead Pipeline Audit rating based on current leaks:
                      </p>
                    </div>

                    {/* DYNAMIC 5-STAR VALIDATION HOOK & METRICS */}
                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 max-w-md mx-auto space-y-4 shadow-inner">
                      
                      {/* Rating Number Display */}
                      <div className="flex flex-col items-center">
                        <span className="text-4xl font-mono font-black text-[#111827] tracking-widest">
                          {currentScore} <span className="text-xs text-slate-400">of 5.0</span>
                        </span>
                        
                        {/* 5-Star Row */}
                        <div className="flex gap-1.5 justify-center mt-2.5">
                          {[1, 2, 3, 4, 5].map((starIdx) => {
                            const isFilled = currentScore >= starIdx;
                            const isHalf = !isFilled && currentScore > starIdx - 1;
                            
                            return (
                              <Star
                                key={starIdx}
                                size={20}
                                fill={isFilled ? "#FF007A" : isHalf ? "url(#pinkHalfGrad)" : "none"}
                                stroke={isFilled || isHalf ? "#FF007A" : "#94A3B8"}
                                className={`transition-all ${isFilled ? 'animate-pulse text-[#FF007A]' : 'text-slate-400'}`}
                              />
                            );
                          })}
                          
                          {/* SVG gradient for supporting half stars visually if needed */}
                          <svg className="absolute w-0 h-0" width="0" height="0">
                            <defs>
                              <linearGradient id="pinkHalfGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="50%" stopColor="#FF007A" />
                                <stop offset="50%" stopColor="transparent" stopOpacity="0" />
                              </linearGradient>
                            </defs>
                          </svg>
                        </div>
                      </div>

                      {/* Grade Banner */}
                      <div className={`py-2 px-3.5 border rounded-lg text-[9.5px] font-mono uppercase tracking-widest ${systemGrade.banner}`}>
                        Status Code: <span className={systemGrade.color}>{systemGrade.label}</span>
                      </div>

                      {/* Diagnostic breakdown review */}
                      <div className="text-[11px] text-slate-600 text-left space-y-2 max-w-sm mx-auto font-sans leading-relaxed">
                        <p className="border-b border-slate-100 pb-1.5">
                          • <strong>Inbound Leak Status:</strong> {
                            answers.leakage === 'low' ? 'Low immediate hazard. Maintain monitor.' : 
                            answers.leakage === 'moderate' ? 'Moderate flow loss. Action recommended.' : 
                            'CRITICAL Hazard. Action highly recommended to preserve marketing spend.'
                          }
                        </p>
                        <p className="border-b border-slate-100 pb-1.5">
                          • <strong>Missed-Inquiry Guard:</strong> {
                            answers.textback === 'full' ? 'Automation protected active callouts.' : 
                            answers.textback === 'manual' ? 'Lag in text replies causes high drift exits.' : 
                            'Voicemail dropoff loses emergency bookings instantly.'
                          }
                        </p>
                        <p>
                          • <strong>Active Acquisition Safety:</strong> {
                            answers.spending === 'roi' ? 'Solid conversion tracking checks.' : 
                            answers.spending === 'erratic' ? 'Erratic lead flow is highly draining budget.' : 
                            'Pure organic reliance fixes growth ceiling limits.'
                          }
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col md:flex-row gap-3 justify-center pt-2 max-w-md mx-auto">
                      <button
                        onClick={resetQuiz}
                        className="cursor-pointer w-full md:w-1/3 py-3 bg-slate-100 hover:bg-slate-200 text-[10px] font-sans font-bold uppercase tracking-wider border border-slate-200 rounded-xl text-slate-600"
                      >
                        Reset Audit
                      </button>
                      
                      {/* CHECKOUT FLOW LINK */}
                      <Link to="/build?tier=tier-1" className="w-full">
                        <button className="cursor-pointer w-full py-3 bg-[#FF007A] text-white hover:bg-[#FF00A8] font-black uppercase tracking-[0.2em] text-[10px] rounded-xl transition-all shadow-[0_4px_15px_rgba(255,0,122,0.3)]">
                          LAUNCH CORE $300 SYSTEM ➔
                        </button>
                      </Link>
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>

              {/* Santos plumbing GMB model footnote */}
              <div className="mt-8 pt-6 border-t border-slate-100 text-left font-sans">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-[10.5px] text-slate-600 leading-relaxed flex gap-3.5 items-start">
                  <Info size={16} className="text-[#FF007A] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-800 uppercase tracking-widest text-[9px] block mb-1 font-mono">
                      About the Santos Review Model (ケーススタディ)
                    </strong>
                    Originally engineered for our highly-converting <strong className="text-slate-705 font-bold">"Santos Plumbing"</strong> Trade Blueprint, this specific layout eliminates friction at the review pipeline layer. In active client benchmarks, eliminating other distraction avenues captured up to <strong className="text-slate-700 font-semibold text-[11px]">92% of emergency callers</strong> and helped maintain priority priority rankings in Google Maps.
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Section 6: Action Call Block */}
          <div className="text-center pt-8">
            <Reveal>
              <h3 className="text-lg font-serif text-[#111827] font-bold mb-4">
                Deploy Your High-Performance trade lead system today.
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto mb-6">
                Receive the custom fast-loading layouts, dynamic Google proof, auto-responses, emergency click-to-dial hotline markup, and continuous performance engineering packages.
              </p>
              
              <Link to="/build?tier=tier-1">
                <button className="cursor-pointer px-10 py-5 bg-transparent border border-slate-800 hover:bg-slate-900 hover:text-white transition-all text-slate-800 text-[10px] font-black uppercase tracking-[0.3em] font-mono">
                  PROVISION EMERGENCY SYSTEM ($300 upfront) ➔
                </button>
              </Link>
            </Reveal>
          </div>

        </div>
      </div>
    </Layout>
  );
}
