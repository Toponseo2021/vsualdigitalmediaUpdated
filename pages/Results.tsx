import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Check, 
  ChevronDown, 
  Shield, 
  Clock, 
  Sparkles, 
  Zap, 
  Info 
} from 'lucide-react';
import Layout from '../components/Layout';
import { Reveal } from '../components/Reveal';

const Results: React.FC = () => {
  // FAQs State
  const [faqOpenIdx, setFaqOpenIdx] = useState<number | null>(null);

  // Streamlined Form State - matching user requirements perfectly
  const [formData, setFormData] = useState({
    legalName: '',
    phone: '',
    email: '',
    geoTerritory: '',
    agreeInjection: true
  });
  
  const [intakeLogs, setIntakeLogs] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Intake Activation Handler
  const handleIntakeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.legalName || !formData.phone || !formData.email || !formData.geoTerritory) {
      alert("Please complete all fields to secure your system build slot.");
      return;
    }

    setIsSubmitting(true);
    setIntakeLogs(["[INITIATE] Securing system build slot allocation protocols..."]);

    const steps = [
      `[CHECK] Analyzing build queue and scheduling slot for: "${formData.legalName}"...`,
      `[DEPLOY] Configuring lightning-fast custom web storefront blueprints...`,
      `[SYNC] Synchronizing text-back automations with mobile channel: [${formData.phone}]...`,
      `[LAUNCH] Deploying localized target ad campaigns to [${formData.geoTerritory}] ...`,
      `[COMPLETE] System build slot activated! Custom deployment queue initialized.`
    ];

    steps.forEach((step, index) => {
      setTimeout(() => {
        setIntakeLogs(prev => [...prev, step]);
        if (index === steps.length - 1) {
          setIsSubmitting(false);
          setIsSubmitted(true);
        }
      }, (index + 1) * 850);
    });
  };

  return (
    <Layout bgColor="bg-white">
      <div className="min-h-screen bg-white text-slate-900 selection:bg-[#ff1393]/20 pt-[110px] pb-24 relative overflow-hidden font-sans">
        
        {/* Apple subtle radial ambient background highlights */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-slate-100/50 rounded-full filter blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-[#ff1393]/5 rounded-full filter blur-[150px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

          {/* ==================================================================
              MAIN NAVIGATION STATUS STRIP
              ================================================================== */}
          <Reveal>
            <div className="max-w-7xl mx-auto mb-16 flex flex-col sm:flex-row items-start sm:items-center justify-between py-4.5 px-6 bg-white border border-[#e5e5e7] rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.02)] text-xs font-mono">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff1393] animate-pulse"></span>
                <span className="text-slate-400 font-semibold uppercase tracking-wider">NAV POSITION:</span>
                <span className="text-[#ff1393] font-black uppercase bg-[#ff1393]/5 px-3 py-1 rounded-full border border-[#ff1393]/15">NXLBYLDR ROUTE ACTIVE</span>
              </div>
              <div className="flex items-center gap-6 text-slate-400 mt-3 sm:mt-0 font-medium">
                <span className="flex items-center gap-1.5"><Shield size={12} className="text-[#ff1393]" /> PERFORMANCE BOUNDARY SECURE</span>
                <span className="hidden md:inline text-[10px] bg-slate-100 px-2.5 py-0.5 rounded text-slate-500 border border-[#e5e5e7]">CONFIG: NXL-C5</span>
              </div>
            </div>
          </Reveal>

          {/* ==================================================================
              SECTION 1: THE ENTERPRISE SYSTEM CORE (HERO LAYER)
              ================================================================== */}
          <div className="mb-20 py-14 px-8 md:px-14 bg-white border border-[#e5e5e7] rounded-[2.5rem] shadow-[0_8px_32px_rgba(0,0,0,0.02)] relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-[400px] h-[400px] bg-[#ff1393]/5 rounded-full filter blur-[100px] pointer-events-none" />
            <div className="max-w-[85rem] mx-auto text-center relative z-10">
              <Reveal>
                <div className="inline-flex items-center gap-2 px-4.5 py-1.5 bg-[#f5f5f7] border border-[#e5e5e7] rounded-full text-[10px] font-black uppercase tracking-[0.25em] text-[#1d1d1f] mb-8 shadow-sm">
                  <Sparkles size={11} className="text-[#ff1393]" />
                  [ SYSTEM ECOSYSTEM INTEGRATION ]
                </div>
              </Reveal>
              
              <Reveal>
                <h1 className="text-4xl md:text-7xl font-display font-black leading-[1.05] tracking-tighter uppercase mb-6 text-[#1d1d1f]">
                  NXLBYLDR™ <br className="hidden sm:inline" />
                  <span className="text-[#ff1393]">//</span> The Next Level Builder System
                </h1>
              </Reveal>

              <Reveal>
                <p className="text-base md:text-xl text-[#424245] font-medium leading-relaxed max-w-3xl mx-auto mb-10">
                  An exclusive, full-service performance ecosystem engineered to build enterprise digital authority, deploy automated sales infrastructure, and scale local market share.
                </p>
              </Reveal>

              {/* Core Mission Statement Banner Card */}
              <Reveal>
                <div className="bg-[#f5f5f7]/80 backdrop-blur-sm border border-[#e5e5e7] rounded-[2rem] p-6 md:p-10 text-left relative overflow-hidden shadow-inner">
                  <div className="relative z-10 max-w-4xl mx-auto">
                    <span className="text-[10px] font-mono font-black uppercase tracking-widest text-[#ff1393] block mb-4 border-b border-[#e5e5e7] pb-2">
                      Core Mission Statement
                    </span>
                    <p className="text-sm md:text-lg text-[#1d1d1f] font-medium italic leading-relaxed text-justify font-sans">
                      "A lot of people have trouble talking about their product and ideas in a way that makes people listen. If you are struggling to scale your business, we change that. It’s simple: We get your phone to ring. We help business owners attract more calls, clicks, and customers through high-impact print, automation, and performance marketing. <span className="not-italic text-[#ff1393] font-black uppercase tracking-wide">BRAND IT. BUILD IT. SELL IT.™</span>"
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>


          {/* ==================================================================
              SECTION 2: THE SYSTEM BLUEPRINT & ROADMAP (TACTICAL TRACKER)
              ================================================================== */}
          <div className="mb-20 text-center max-w-4xl mx-auto">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-4.5 py-1.5 bg-[#f5f5f7] border border-[#e5e5e7] rounded-full text-[10px] font-black uppercase tracking-[0.25em] text-[#1d1d1f] mb-6 shadow-sm">
                <Zap size={11} className="text-[#ff1393]" />
                [ SYSTEM BLUEPRINT & ROADMAP ]
              </div>
            </Reveal>

            <Reveal>
              <h2 className="text-3xl md:text-6xl font-display font-black leading-tight tracking-tighter uppercase mb-6 text-[#1d1d1f]">
                BUILD YOUR UNFAIR ADVANTAGE.<br />
                <span className="text-[#ff1393]">GET YOUR PHONE TO RING ON AUTOPILOT.</span>
              </h2>
            </Reveal>

            <Reveal>
              <p className="text-sm md:text-base text-[#424245] font-normal leading-relaxed max-w-3xl mx-auto">
                Most marketing companies give you confusing jargon and zero clarity. We do the opposite. We build your high-speed website, get your business to the top of Google, run your local ads, and use smart text-back software so you never lose a job to a competitor again.
              </p>
            </Reveal>
          </div>

          {/* --- THE STEP-BY-STEP REVENUE TIMELINE --- */}
          <div className="mb-24">
            <Reveal>
              <div className="text-center max-w-3xl mx-auto mb-14">
                <span className="text-[10px] font-mono font-black uppercase tracking-[0.2em] text-[#ff1393] block mb-2">
                  THE STEP-BY-STEP REVENUE TIMELINE
                </span>
                <p className="text-xs md:text-sm text-[#424245] font-semibold leading-relaxed uppercase">
                  Here is exactly how your system is built, what you get each week, and when your leads turn on:
                </p>
              </div>
            </Reveal>

            <div className="space-y-12">
              
              {/* ------------------------------------------------------------------
                  ■ MONTH 1 BUILD & LAUNCH PHASE (THE INFRASTRUCTURE & QUICK-START ADS)
                  ------------------------------------------------------------------ */}
              <div className="bg-white border border-[#e5e5e7] rounded-[2.5rem] p-6 md:p-12 relative overflow-hidden shadow-sm transition-all hover:shadow-md duration-300">
                <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#e5e5e7] pb-6">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-[#ff1393] uppercase font-bold bg-[#ff1393]/5 px-3 py-1 rounded-full border border-[#ff1393]/15">
                      Month 1 Build & Launch Phase
                    </span>
                    <h3 className="text-lg md:text-2xl font-display font-black tracking-tight text-[#1d1d1f] uppercase mt-3">
                      ■ MONTH 1 BUILD & LAUNCH PHASE (THE INFRASTRUCTURE & QUICK-START ADS)
                    </h3>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 bg-[#f5f5f7] px-3 py-1 rounded-full border border-[#e5e5e7]">
                    <Clock size={14} className="text-[#86868b]" />
                    <span className="text-[10px] font-mono text-[#86868b] uppercase tracking-widest font-bold">Weeks 1-4 Schedule</span>
                  </div>
                </div>

                {/* Weeks Container */}
                <div className="space-y-16">
                  
                  {/* WEEK 1 */}
                  <div className="relative pl-0 md:pl-8 border-l-0 md:border-l border-[#e5e5e7]">
                    <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#ff1393] hidden md:block" />
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      <div className="lg:col-span-7 space-y-4">
                        <div>
                          <h4 className="text-base md:text-lg font-black text-[#1d1d1f] uppercase tracking-tight flex items-center gap-2">
                            <span className="text-[#ff1393] text-sm font-mono">•</span> WEEK 1: Competitor Intel & Plan Mapping
                          </h4>
                          <p className="text-xs font-semibold text-[#ff1393] uppercase tracking-wide mt-1">
                            "Gathering Intel, Finding Weaknesses & Structural Blueprint Design"
                          </p>
                        </div>
                        <p className="text-xs md:text-sm text-[#424245] font-normal leading-relaxed">
                          We audit the top 3 trade competitors in your specific local market to spot their weaknesses. We look halter your media assets and map out an undeniable website layout built to attract high-ticket jobs.
                        </p>
                        <div className="pt-2">
                          <span className="text-[10px] font-mono font-black uppercase tracking-wider text-slate-400 block mb-2">Deliverables:</span>
                          <div className="flex flex-wrap gap-2">
                            {["Local Competitor Weakness Report", "High-Ticket Layout Blueprint"].map((del, dIdx) => (
                              <span key={dIdx} className="text-[10px] font-mono tracking-wider font-bold uppercase py-1 px-3 bg-[#f5f5f7] text-[#1d1d1f] rounded-lg border border-[#e5e5e7]">
                                [{del}]
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Linked System Capabilities Grid (Clean white floating cards with soft drop shadows) */}
                      <div className="lg:col-span-5 space-y-3">
                        <h5 className="text-[10px] font-mono font-black uppercase tracking-widest text-[#ff1393] pb-2 flex items-center gap-1.5 border-b border-[#e5e5e7]">
                          <Zap size={11} />
                          Linked System Capabilities
                        </h5>
                        <div className="space-y-3">
                          <div className="bg-white border border-[#e5e5e7] rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                            <span className="text-[9px] font-mono tracking-widest text-[#ff1393] font-bold">CAPABILITY #01</span>
                            <h6 className="text-xs font-bold text-[#1d1d1f] uppercase mt-0.5">Local Competitor Weakness Audit</h6>
                            <p className="text-[11px] text-[#424245] font-normal mt-1 leading-relaxed">
                              Extract exactly where your top 3 local competitors are failing so you can leapfrog them on Google and ad channels.
                            </p>
                          </div>
                          <div className="bg-white border border-[#e5e5e7] rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                            <span className="text-[9px] font-mono tracking-widest text-[#ff1393] font-bold">CAPABILITY #02</span>
                            <h6 className="text-xs font-bold text-[#1d1d1f] uppercase mt-0.5">Media Asset Organization & Intake</h6>
                            <p className="text-[11px] text-[#424245] font-normal mt-1 leading-relaxed">
                              Collecting and categorizing your best project pictures and videos to design high-converting visual setups.
                            </p>
                          </div>
                          <div className="bg-white border border-[#e5e5e7] rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                            <span className="text-[9px] font-mono tracking-widest text-[#ff1393] font-bold">CAPABILITY #03</span>
                            <h6 className="text-xs font-bold text-[#1d1d1f] uppercase mt-0.5">Undeniable High-Ticket Website Layout Blueprint</h6>
                            <p className="text-[11px] text-[#424245] font-normal mt-1 leading-relaxed">
                              Mapping a custom web design wireframe optimized solely for making homeowners call you instead of competitor bids.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* WEEK 2 */}
                  <div className="relative pl-0 md:pl-8 border-l-0 md:border-l border-[#e5e5e7] pt-8">
                    <div className="absolute -left-[5px] top-9 w-2.5 h-2.5 rounded-full bg-[#ff1393] hidden md:block" />
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      <div className="lg:col-span-7 space-y-4">
                        <div>
                          <h4 className="text-base md:text-lg font-black text-[#1d1d1f] uppercase tracking-tight flex items-center gap-2">
                            <span className="text-[#ff1393] text-sm font-mono">•</span> WEEK 2: The 7-10 Day Ad & Social Media Blastoff
                          </h4>
                          <p className="text-xs font-semibold text-[#ff1393] uppercase tracking-wide mt-1">
                            "Active Local Advertising Launch & Phone Ringing Kickstart"
                          </p>
                        </div>
                        <p className="text-xs md:text-sm text-[#424245] font-normal leading-relaxed">
                          THIS IS WHERE WE LAUNCH. You don't wait months for leads. Within the first 7 to 10 days, we set up your ad accounts and start posting content and running high-intent local ads across Google, Facebook, and PPC search networks to get your phone ringing immediately.
                        </p>
                        <div className="pt-2">
                          <span className="text-[10px] font-mono font-black uppercase tracking-wider text-slate-400 block mb-2">Deliverables:</span>
                          <div className="flex flex-wrap gap-2">
                            {["Google Search Ads Live", "Local Facebook Ads Turn-on", "Social Content Pipeline"].map((del, dIdx) => (
                              <span key={dIdx} className="text-[10px] font-mono tracking-wider font-bold uppercase py-1 px-3 bg-[#f5f5f7] text-[#1d1d1f] rounded-lg border border-[#e5e5e7]">
                                [{del}]
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Linked System Capabilities Grid */}
                      <div className="lg:col-span-5 space-y-3">
                        <h5 className="text-[10px] font-mono font-black uppercase tracking-widest text-[#ff1393] pb-2 flex items-center gap-1.5 border-b border-[#e5e5e7]">
                          <Zap size={11} />
                          Linked System Capabilities
                        </h5>
                        <div className="space-y-3">
                          <div className="bg-white border border-[#e5e5e7] rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                            <span className="text-[9px] font-mono tracking-widest text-[#ff1393] font-bold">CAPABILITY #04</span>
                            <h6 className="text-xs font-bold text-[#1d1d1f] uppercase mt-0.5">Real-Time Google Search Ads Engine Setup</h6>
                            <p className="text-[11px] text-[#424245] font-normal mt-1 leading-relaxed">
                              Targeting people in your zip codes actively searching for your service right now with custom-crafted bidding.
                            </p>
                          </div>
                          <div className="bg-white border border-[#e5e5e7] rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                            <span className="text-[9px] font-mono tracking-widest text-[#ff1393] font-bold">CAPABILITY #05</span>
                            <h6 className="text-xs font-bold text-[#1d1d1f] uppercase mt-0.5">High-Impact Local Facebook Ads Campaign</h6>
                            <p className="text-[11px] text-[#424245] font-normal mt-1 leading-relaxed">
                              Geofencing local neighborhoods with hyper-visual ads that position you as the premium choice.
                            </p>
                          </div>
                          <div className="bg-white border border-[#e5e5e7] rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                            <span className="text-[9px] font-mono tracking-widest text-[#ff1393] font-bold">CAPABILITY #06</span>
                            <h6 className="text-xs font-bold text-[#1d1d1f] uppercase mt-0.5">Social Content Posting & Distribution Pipeline</h6>
                            <p className="text-[11px] text-[#424245] font-normal mt-1 leading-relaxed">
                              Deploying high-frequency visual updates to build active trust across social proof platforms.
                            </p>
                          </div>
                          <div className="bg-white border border-[#e5e5e7] rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                            <span className="text-[9px] font-mono tracking-widest text-[#ff1393] font-bold">CAPABILITY #07</span>
                            <h6 className="text-xs font-bold text-[#1d1d1f] uppercase mt-0.5">High-Intent Pay-Per-Click Keyword Target Linkage</h6>
                            <p className="text-[11px] text-[#424245] font-normal mt-1 leading-relaxed">
                              Locking down exact trade match keywords so you don't spend money on cheap, low-ticket tirekickers.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* WEEK 3 */}
                  <div className="relative pl-0 md:pl-8 border-l-0 md:border-l border-[#e5e5e7] pt-8">
                    <div className="absolute -left-[5px] top-9 w-2.5 h-2.5 rounded-full bg-[#ff1393] hidden md:block" />
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      <div className="lg:col-span-7 space-y-4">
                        <div>
                          <h4 className="text-base md:text-lg font-black text-[#1d1d1f] uppercase tracking-tight flex items-center gap-2">
                            <span className="text-[#ff1393] text-sm font-mono">•</span> WEEK 3: The Lightning-Fast Mobile Web Framework
                          </h4>
                          <p className="text-xs font-semibold text-[#ff1393] uppercase tracking-wide mt-1">
                            "Instant Mobile Loading, Custom Code Framework & High-Speed Performance"
                          </p>
                        </div>
                        <p className="text-xs md:text-sm text-[#424245] font-normal leading-relaxed">
                          Our engineers custom-build your website from scratch. No clunky, slow templates. It is fully optimized to load instantly on a cell phone so hurried prospects never click away.
                        </p>
                        <div className="pt-2">
                          <span className="text-[10px] font-mono font-black uppercase tracking-wider text-slate-400 block mb-2">Deliverables:</span>
                          <div className="flex flex-wrap gap-2">
                            {["Custom Code Mobile Web Engine", "High-Speed Trade Photo Galleries"].map((del, dIdx) => (
                              <span key={dIdx} className="text-[10px] font-mono tracking-wider font-bold uppercase py-1 px-3 bg-[#f5f5f7] text-[#1d1d1f] rounded-lg border border-[#e5e5e7]">
                                [{del}]
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Linked System Capabilities Grid */}
                      <div className="lg:col-span-5 space-y-3">
                        <h5 className="text-[10px] font-mono font-black uppercase tracking-widest text-[#ff1393] pb-2 flex items-center gap-1.5 border-b border-[#e5e5e7]">
                          <Zap size={11} />
                          Linked System Capabilities
                        </h5>
                        <div className="space-y-3">
                          <div className="bg-white border border-[#e5e5e7] rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                            <span className="text-[9px] font-mono tracking-widest text-[#ff1393] font-bold">CAPABILITY #08</span>
                            <h6 className="text-xs font-bold text-[#1d1d1f] uppercase mt-0.5">Custom-Coded Mobile Web Engine</h6>
                            <p className="text-[11px] text-[#424245] font-normal mt-1 leading-relaxed">
                              Bypassing slow templates like WordPress to build a lightning-fast site designed strictly for high conversions.
                            </p>
                          </div>
                          <div className="bg-white border border-[#e5e5e7] rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                            <span className="text-[9px] font-mono tracking-widest text-[#ff1393] font-bold">CAPABILITY #09</span>
                            <h6 className="text-xs font-bold text-[#1d1d1f] uppercase mt-0.5">Ultra-Fast Mobile Speed Tuning</h6>
                            <p className="text-[11px] text-[#424245] font-normal mt-1 leading-relaxed">
                              Ensuring near-zero load latency on standard cellular connections so prospects never hit back.
                            </p>
                          </div>
                          <div className="bg-white border border-[#e5e5e7] rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                            <span className="text-[9px] font-mono tracking-widest text-[#ff1393] font-bold">CAPABILITY #10</span>
                            <h6 className="text-xs font-bold text-[#1d1d1f] uppercase mt-0.5">High-Speed Trades Craftsmanship Photo Gallery</h6>
                            <p className="text-[11px] text-[#424245] font-normal mt-1 leading-relaxed">
                              Displaying your past work in beautifully structured, rapid-loading image galleries with custom filters.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* WEEK 4 */}
                  <div className="relative pl-0 md:pl-8 border-l-0 md:border-l border-[#e5e5e7] pt-8">
                    <div className="absolute -left-[5px] top-9 w-2.5 h-2.5 rounded-full bg-[#ff1393] hidden md:block" />
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      <div className="lg:col-span-7 space-y-4">
                        <div>
                          <h4 className="text-base md:text-lg font-black text-[#1d1d1f] uppercase tracking-tight flex items-center gap-2">
                            <span className="text-[#ff1393] text-sm font-mono">•</span> WEEK 4: Authoritative Sales Copywriting
                          </h4>
                          <p className="text-xs font-semibold text-[#ff1393] uppercase tracking-wide mt-1">
                            "Converting Traffic to Calls with Premium Message Writing"
                          </p>
                        </div>
                        <p className="text-xs md:text-sm text-[#424245] font-normal leading-relaxed">
                          We write all the words for your web platform. We swap out weak, generic marketing fluff with psychological copywriting focused entirely on your customer's biggest pain points so you look like the premier local authority.
                        </p>
                        <div className="pt-2">
                          <span className="text-[10px] font-mono font-black uppercase tracking-wider text-slate-400 block mb-2">Deliverables:</span>
                          <div className="flex flex-wrap gap-2">
                            {["Premium Brand Messaging", "Domain Lockdown & Secure Tracking Layers"].map((del, dIdx) => (
                              <span key={dIdx} className="text-[10px] font-mono tracking-wider font-bold uppercase py-1 px-3 bg-[#f5f5f7] text-[#1d1d1f] rounded-lg border border-[#e5e5e7]">
                                [{del}]
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Linked System Capabilities Grid */}
                      <div className="lg:col-span-5 space-y-3">
                        <h5 className="text-[10px] font-mono font-black uppercase tracking-widest text-[#ff1393] pb-2 flex items-center gap-1.5 border-b border-[#e5e5e7]">
                          <Zap size={11} />
                          Linked System Capabilities
                        </h5>
                        <div className="space-y-3">
                          <div className="bg-white border border-[#e5e5e7] rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                            <span className="text-[9px] font-mono tracking-widest text-[#ff1393] font-bold">CAPABILITY #11</span>
                            <h6 className="text-xs font-bold text-[#1d1d1f] uppercase mt-0.5">Pain-Point Based Sales Copywriting</h6>
                            <p className="text-[11px] text-[#424245] font-normal mt-1 leading-relaxed">
                              Writing headlines and text that focus directly on what your customer wants and fears, turning readers into buyers.
                            </p>
                          </div>
                          <div className="bg-white border border-[#e5e5e7] rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                            <span className="text-[9px] font-mono tracking-widest text-[#ff1393] font-bold">CAPABILITY #12</span>
                            <h6 className="text-xs font-bold text-[#1d1d1f] uppercase mt-0.5">Secure Domain Lockdown & Tracking Layers</h6>
                            <p className="text-[11px] text-[#424245] font-normal mt-1 leading-relaxed">
                              Configuring robust security, SSL lock, and precise click attribution so we know exactly which ads are making you money.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>


              {/* ------------------------------------------------------------------
                  ■ MONTH 2 LEAD PRESERVATION & AUTOMATIONS (THE SAFETY NET SOFTWARE)
                  ------------------------------------------------------------------ */}
              {/* Layout Shift: Soft gray section background panel (#f5f5f7) to smoothly mark the phase change */}
              <div className="bg-[#f5f5f7] border border-[#e5e5e7] rounded-[2.5rem] p-6 md:p-12 relative overflow-hidden shadow-sm transition-all hover:shadow-md duration-300">
                <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#e5e5e7] pb-6">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-[#ff1393] uppercase font-bold bg-[#ff1393]/5 px-3 py-1 rounded-full border border-[#ff1393]/15">
                      Month 2 Lead Preservation & Automations
                    </span>
                    <h3 className="text-lg md:text-2xl font-display font-black tracking-tight text-[#1d1d1f] uppercase mt-3">
                      ■ MONTH 2 LEAD PRESERVATION & AUTOMATIONS (THE SAFETY NET SOFTWARE)
                    </h3>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 bg-white px-3 py-1 rounded-full border border-[#e5e5e7]">
                    <Clock size={14} className="text-[#86868b]" />
                    <span className="text-[10px] font-mono text-[#86868b] uppercase tracking-widest font-bold">Weeks 5-8 Schedule</span>
                  </div>
                </div>

                {/* Weeks Container */}
                <div className="space-y-16">
                  {/* WEEKS 5-8 */}
                  <div className="relative pl-0 md:pl-8 border-l-0 md:border-l border-[#e5e5e7]">
                    <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#ff1393] hidden md:block" />
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      <div className="lg:col-span-7 space-y-4">
                        <div>
                          <h4 className="text-base md:text-lg font-black text-[#1d1d1f] uppercase tracking-tight flex items-center gap-2">
                            <span className="text-[#ff1393] text-sm font-mono">•</span> WEEKS 5-8: Catching Every Missed Call & Closing the Leak
                          </h4>
                          <p className="text-xs font-semibold text-[#ff1393] uppercase tracking-wide mt-1">
                            "Leakproof SMS Responders & The All-In-One Unified Inbox Launcher"
                          </p>
                        </div>
                        <p className="text-xs md:text-sm text-[#424245] font-normal leading-relaxed">
                          We activate your smart CRM software to stop you from bleeding money. If you miss a call while out in the field or on a loud machine, the system instantly sends an automated text-back message: "Hey, sorry I missed you, how can we help?" This locks in the homeowner before they call the next guy. It also pulls all your Facebook, Instagram, and text messages into one single app on your cell phone.
                        </p>
                        <div className="pt-2">
                          <span className="text-[10px] font-mono font-black uppercase tracking-wider text-slate-400 block mb-2">Deliverables:</span>
                          <div className="flex flex-wrap gap-2">
                            {["Instant Missed-Call Text-Back Tool", "All-In-One Unified Mobile Inbox", "Lead Capture CRM Setup"].map((del, dIdx) => (
                              <span key={dIdx} className="text-[10px] font-mono tracking-wider font-bold uppercase py-1 px-3 bg-white text-[#1d1d1f] rounded-lg border border-[#e5e5e7]">
                                [{del}]
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Linked System Capabilities Grid */}
                      <div className="lg:col-span-5 space-y-3">
                        <h5 className="text-[10px] font-mono font-black uppercase tracking-widest text-[#ff1393] pb-2 flex items-center gap-1.5 border-b border-[#e5e5e7]">
                          <Zap size={11} />
                          Linked System Capabilities
                        </h5>
                        <div className="space-y-3">
                          <div className="bg-white border border-[#e5e5e7] rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                            <span className="text-[9px] font-mono tracking-widest text-[#ff1393] font-bold">CAPABILITY #13</span>
                            <h6 className="text-xs font-bold text-[#1d1d1f] uppercase mt-0.5">Smart Instant Missed-Call Auto-Text-Back Tool</h6>
                            <p className="text-[11px] text-[#424245] font-normal mt-1 leading-relaxed">
                              Instantly texts back missed calls within 3 seconds, keeping prospects engaged while you're busy on a job site.
                            </p>
                          </div>
                          <div className="bg-white border border-[#e5e5e7] rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                            <span className="text-[9px] font-mono tracking-widest text-[#ff1393] font-bold">CAPABILITY #14</span>
                            <h6 className="text-xs font-bold text-[#1d1d1f] uppercase mt-0.5">Unified Lead Inbox Syncing</h6>
                            <p className="text-[11px] text-[#424245] font-normal mt-1 leading-relaxed">
                              Bridges text messages, Facebook, and Instagram into one central dashboard directly on your cell phone.
                            </p>
                          </div>
                          <div className="bg-white border border-[#e5e5e7] rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                            <span className="text-[9px] font-mono tracking-widest text-[#ff1393] font-bold">CAPABILITY #15</span>
                            <h6 className="text-xs font-bold text-[#1d1d1f] uppercase mt-0.5">Direct Mobile CRM Lead Capture Database Setup</h6>
                            <p className="text-[11px] text-[#424245] font-normal mt-1 leading-relaxed">
                              Organizes and tracks every prospect's full contact info, notes, and service histories without complex spreadsheets.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>


              {/* ------------------------------------------------------------------
                  ■ MONTH 3 REPUTATION LOOPS & LOCAL DOMINANCE (AUTOMATED REPUTATIONS)
                  ------------------------------------------------------------------ */}
              {/* Layout Shift: Return to clean white background panel (#ffffff) */}
              <div className="bg-white border border-[#e5e5e7] rounded-[2.5rem] p-6 md:p-12 relative overflow-hidden shadow-sm transition-all hover:shadow-md duration-300">
                <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#e5e5e7] pb-6">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-[#ff1393] uppercase font-bold bg-[#ff1393]/5 px-3 py-1 rounded-full border border-[#ff1393]/15">
                      Month 3 Reputation Loops & Local Dominance
                    </span>
                    <h3 className="text-lg md:text-2xl font-display font-black tracking-tight text-[#1d1d1f] uppercase mt-3">
                      ■ MONTH 3 REPUTATION LOOPS & LOCAL DOMINANCE (AUTOMATED REPUTATIONS)
                    </h3>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 bg-[#f5f5f7] px-3 py-1 rounded-full border border-[#e5e5e7]">
                    <Clock size={14} className="text-[#86868b]" />
                    <span className="text-[10px] font-mono text-[#86868b] uppercase tracking-widest font-bold">Weeks 9-12 Schedule</span>
                  </div>
                </div>

                {/* Weeks Container */}
                <div className="space-y-16">
                  {/* WEEKS 9-12 */}
                  <div className="relative pl-0 md:pl-8 border-l-0 md:border-l border-[#e5e5e7]">
                    <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#ff1393] hidden md:block" />
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      <div className="lg:col-span-7 space-y-4">
                        <div>
                          <h4 className="text-base md:text-lg font-black text-[#1d1d1f] uppercase tracking-tight flex items-center gap-2">
                            <span className="text-[#ff1393] text-sm font-mono">•</span> WEEKS 9-12: Hands-Free 5-Star Google Reviews
                          </h4>
                          <p className="text-xs font-semibold text-[#ff1393] uppercase tracking-wide mt-1">
                            "Automated Review Collection Loops & Map Domination"
                          </p>
                        </div>
                        <p className="text-xs md:text-sm text-[#424245] font-normal leading-relaxed">
                          We turn your past craftsmanship into an automatic salesperson. Chasing down homeowners for reviews is a chore you don't have time for. The second your crew finishes a job, our system automatically text-messages the client a custom link to leave a 5-star Google review, pushing you to the top of local map searches while you sleep.
                        </p>
                        <div className="pt-2">
                          <span className="text-[10px] font-mono font-black uppercase tracking-wider text-slate-400 block mb-2">Deliverables:</span>
                          <div className="flex flex-wrap gap-2">
                            {["Autopilot Review Collection loops", "Local Authority Expansion Hubs"].map((del, dIdx) => (
                              <span key={dIdx} className="text-[10px] font-mono tracking-wider font-bold uppercase py-1 px-3 bg-[#f5f5f7] text-[#1d1d1f] rounded-lg border border-[#e5e5e7]">
                                [{del}]
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Linked System Capabilities Grid */}
                      <div className="lg:col-span-5 space-y-3">
                        <h5 className="text-[10px] font-mono font-black uppercase tracking-widest text-[#ff1393] pb-2 flex items-center gap-1.5 border-b border-[#e5e5e7]">
                          <Zap size={11} />
                          Linked System Capabilities
                        </h5>
                        <div className="space-y-3">
                          <div className="bg-white border border-[#e5e5e7] rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                            <span className="text-[9px] font-mono tracking-widest text-[#ff1393] font-bold">CAPABILITY #16</span>
                            <h6 className="text-xs font-bold text-[#1d1d1f] uppercase mt-0.5">Autopilot 5-Star Google Review Outreach Loops</h6>
                            <p className="text-[11px] text-[#424245] font-normal mt-1 leading-relaxed">
                              Trigger-based text prompts automatically sent to happy clients to secure real reviews and command local Map Pack authority.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>


          {/* ==================================================================
              SECTION 3: SYSTEM DEPLOYMENT QUEUE & FOOTER ARCHITECTURE
              ================================================================== */}
          <div className="bg-white border border-[#e5e5e7] rounded-[3rem] p-8 md:p-14 text-slate-900 relative overflow-hidden shadow-lg">
            
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#ff1393]/5 rounded-full filter blur-[100px] pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
              
              {/* Left Column Area */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl md:text-4xl font-display font-black leading-tight uppercase text-[#1d1d1f] tracking-tighter mb-6">
                    SECURE YOUR SYSTEM BUILD SLOT: Initialize Your Custom Trade Engine Deployment & Turn On Your Ads.
                  </h2>
                  <p className="text-xs md:text-sm text-[#424245] font-normal mb-8 leading-relaxed max-w-xl">
                    Once your launch onboarding is complete, our engineering team locks your build architecture into our active production pipeline. We move fast to sync your custom text-back automations, launch local ad targets, and deploy your lightning-fast web storefront without delay.
                  </p>

                  <h4 className="text-xs font-mono font-black uppercase text-[#ff1393] tracking-widest mb-4">
                    ✓ SYSTEM INITIALIZATION INCLUSIONS
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10 font-sans">
                    <div className="flex items-center gap-2.5 text-xs font-bold text-[#1d1d1f] bg-white px-4.5 py-3 rounded-xl border border-[#e5e5e7] shadow-sm">
                      <Check size={14} className="text-[#ff1393]" strokeWidth={3} />
                      High-ticket project focus
                    </div>
                    <div className="flex items-center gap-2.5 text-xs font-bold text-[#1d1d1f] bg-white px-4.5 py-3 rounded-xl border border-[#e5e5e7] shadow-sm">
                      <Check size={14} className="text-[#ff1393]" strokeWidth={3} />
                      Rapid-fire local ad deployment
                    </div>
                    <div className="flex items-center gap-2.5 text-xs font-bold text-[#1d1d1f] bg-white px-4.5 py-3 rounded-xl border border-[#e5e5e7] shadow-sm">
                      <Check size={14} className="text-[#ff1393]" strokeWidth={3} />
                      Complete infrastructure ownership
                    </div>
                    <div className="flex items-center gap-2.5 text-xs font-bold text-[#1d1d1f] bg-white px-4.5 py-3 rounded-xl border border-[#e5e5e7] shadow-sm">
                      <Check size={14} className="text-[#ff1393]" strokeWidth={3} />
                      Hands-free 5-star review loop setup
                    </div>
                  </div>
                </div>

                {/* FAQ Accordion Area */}
                <div className="pt-6 border-t border-[#e5e5e7] font-sans">
                  <h3 className="text-xs font-mono font-black uppercase text-slate-400 tracking-wider mb-4 flex items-center gap-2">
                    <Info size={12} />
                    SYSTEM FREQUENTLY ASKED QUESTIONS
                  </h3>
                  <div className="space-y-3">
                    
                    {/* FAQ 1 */}
                    <div className="border border-[#e5e5e7] rounded-xl bg-white overflow-hidden shadow-sm">
                      <button
                        type="button"
                        onClick={() => setFaqOpenIdx(faqOpenIdx === 0 ? null : 0)}
                        className="w-full px-5 py-4 text-left flex justify-between items-center text-xs font-black uppercase text-[#1d1d1f] tracking-wide bg-transparent border-none cursor-pointer"
                      >
                        How fast will my system go live?
                        <ChevronDown size={14} className={`text-slate-400 transform transition-transform duration-300 ${faqOpenIdx === 0 ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {faqOpenIdx === 0 && (
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: "auto" }}
                            exit={{ height: 0 }}
                            className="overflow-hidden"
                          >
                            <p className="px-5 pb-4 text-xs font-normal text-[#86868b] leading-relaxed bg-[#f5f5f7]/50">
                              Once onboarding is complete, your custom trade website and landing page engine normally deploy in less than 7 days. Your localized high-intent ad target campaigns and instant SMS speed-reply automation routing go live immediately after verification.
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* FAQ 2 */}
                    <div className="border border-[#e5e5e7] rounded-xl bg-white overflow-hidden shadow-sm">
                      <button
                        type="button"
                        onClick={() => setFaqOpenIdx(faqOpenIdx === 1 ? null : 1)}
                        className="w-full px-5 py-4 text-left flex justify-between items-center text-xs font-black uppercase text-[#1d1d1f] tracking-wide bg-[#ffd] bg-transparent border-none cursor-pointer"
                      >
                        Who manages and updates our ad budgets?
                        <ChevronDown size={14} className={`text-slate-400 transform transition-transform duration-300 ${faqOpenIdx === 1 ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {faqOpenIdx === 1 && (
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: "auto" }}
                            exit={{ height: 0 }}
                            className="overflow-hidden"
                          >
                            <p className="px-5 pb-4 text-xs font-normal text-[#86868b] leading-relaxed bg-[#f5f5f7]/50">
                              You maintain 100% legal ownership and control of your active Google and Meta ad accounts. Our engineering desk configures direct sync and live budget toggles, so you can easily pause, increase, or adjust seasonal spends inside our clean portal dashboard.
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* FAQ 3 */}
                    <div className="border border-[#e5e5e7] rounded-xl bg-white overflow-hidden shadow-sm">
                      <button
                        type="button"
                        onClick={() => setFaqOpenIdx(faqOpenIdx === 2 ? null : 2)}
                        className="w-full px-5 py-4 text-left flex justify-between items-center text-xs font-black uppercase text-[#1d1d1f] tracking-wide bg-transparent border-none cursor-pointer"
                      >
                        What assets do we need to get started?
                        <ChevronDown size={14} className={`text-slate-400 transform transition-transform duration-300 ${faqOpenIdx === 2 ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {faqOpenIdx === 2 && (
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: "auto" }}
                            exit={{ height: 0 }}
                            className="overflow-hidden"
                          >
                            <p className="px-5 pb-4 text-xs font-normal text-[#86868b] leading-relaxed bg-[#f5f5f7]/50">
                              Just your basic business details, logos, and service list. During our 15-minute onboarding sync, our automated diagnostic tools ingest your assets, set up clean routing, and draft your custom copy so you don't have to write a single paragraph.
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                  </div>
                </div>

              </div>

              {/* Right Column Intake Form Calibration Input Panel */}
              <div className="lg:col-span-5 flex-col justify-center">
                <div className="bg-white border-2 border-[#ff1393]/35 rounded-[2.5rem] p-6 md:p-8 shadow-xl relative overflow-hidden">
                  
                  {/* Secure tunnel icon header indicator representation */}
                  <div className="flex items-center gap-1.5 mb-6 bg-[#ff1393]/5 text-[#ff1393] py-2.5 px-3.5 rounded-xl text-[9px] font-mono uppercase tracking-wider font-bold border border-[#ff1393]/15">
                    <Shield size={12} strokeWidth={2.5} />
                    System Onboarding & Setup Router
                  </div>

                  <AnimatePresence mode="wait">
                    {!isSubmitted ? (
                      <form onSubmit={handleIntakeSubmit} className="space-y-4 font-sans">
                        
                        <div>
                          <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-2">
                            Owner / Business Details
                          </label>
                          <div className="space-y-3">
                            <input 
                              type="text" 
                              required
                              placeholder="Legal Name *"
                              value={formData.legalName}
                              onChange={(e) => setFormData({...formData, legalName: e.target.value})}
                              className="w-full bg-slate-50 border border-[#e5e5e7] px-4 py-3.5 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-[#ff1393] transition-all font-semibold shadow-inner"
                            />
                            <input 
                              type="tel" 
                              required
                              placeholder="Mobile Alert Number *"
                              value={formData.phone}
                              onChange={(e) => setFormData({...formData, phone: e.target.value})}
                              className="w-full bg-slate-50 border border-[#e5e5e7] px-4 py-3.5 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-[#ff1393] transition-all font-semibold shadow-inner"
                            />
                            <input 
                              type="email" 
                              required
                              placeholder="Primary Email *"
                              value={formData.email}
                              onChange={(e) => setFormData({...formData, email: e.target.value})}
                              className="w-full bg-slate-50 border border-[#e5e5e7] px-4 py-3.5 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-[#ff1393] transition-all font-semibold shadow-inner"
                            />
                            <input 
                              type="text" 
                              required
                              placeholder="Target Geo-Territory *"
                              value={formData.geoTerritory}
                              onChange={(e) => setFormData({...formData, geoTerritory: e.target.value})}
                              className="w-full bg-slate-50 border border-[#e5e5e7] px-4 py-3.5 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-[#ff1393] transition-all font-semibold shadow-inner"
                            />
                          </div>
                        </div>

                        {/* Confirmation Checkbox */}
                        <div className="pt-2 flex items-start gap-2">
                          <input 
                            type="checkbox" 
                            id="agreeInjectionCheckbox"
                            required
                            checked={formData.agreeInjection}
                            onChange={(e) => setFormData({...formData, agreeInjection: e.target.checked})}
                            className="mt-1 accent-[#ff1393] shadow-sm cursor-pointer"
                          />
                          <label htmlFor="agreeInjectionCheckbox" className="text-[10px] text-slate-500 leading-relaxed font-semibold select-none cursor-pointer">
                            Yes, register my system build slot, authorize configuration of my custom trade engine, and initiate our localized ad targets immediately upon verification code trigger.
                          </label>
                        </div>

                        {/* Trigger Button */}
                        <div className="pt-2">
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-[#ff1393] hover:bg-[#d51172] disabled:bg-zinc-300 text-white font-black tracking-widest text-xs uppercase py-4 rounded-xl transition-all shadow-md shadow-[#ff1393]/20 active:scale-[0.99] border-none cursor-pointer flex items-center justify-center gap-2"
                          >
                            {isSubmitting ? "Activating Build Slot..." : "ACTIVATE MY SYSTEM: START MAKING MY PHONE RING →"}
                          </button>
                        </div>

                      </form>
                    ) : (
                      <div className="space-y-6 text-center py-6 font-mono">
                        <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4 border border-emerald-300">
                          <Check className="text-emerald-600" size={28} strokeWidth={3} />
                        </div>
                        <h3 className="text-sm font-black text-slate-900 uppercase">
                          System Fully Activated!
                        </h3>
                        <p className="text-xs text-slate-500 font-sans leading-relaxed text-[#86868b]">
                          Your system setup router has registered your session. Check your Direct Alert Mobile <span className="font-bold text-slate-850">{formData.phone}</span> in the next 90 seconds for your secure verification link.
                        </p>

                        {/* Intended logs visualization */}
                        <div className="bg-slate-950 p-4 rounded-xl text-left font-mono text-[9px] text-emerald-400 space-y-1.5 h-[160px] overflow-y-auto">
                          {intakeLogs.map((log, lIdx) => (
                            <div key={lIdx}>{log}</div>
                          ))}
                        </div>

                        <button 
                          onClick={() => setIsSubmitted(false)}
                          className="bg-slate-100 hover:bg-slate-200 text-slate-600 text-[10px] font-bold tracking-wider py-2 px-4 rounded-lg uppercase transition-all duration-150 border-none cursor-pointer"
                        >
                          Reset Onboarding Form
                        </button>
                      </div>
                    )}
                  </AnimatePresence>

                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </Layout>
  );
};

export default Results;
