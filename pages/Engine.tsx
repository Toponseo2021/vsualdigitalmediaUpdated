import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronDown, ChevronRight, AlertCircle, Zap, ShieldCheck, ArrowRight } from 'lucide-react';
import Layout from '../components/Layout';
import { Reveal } from '../components/Reveal';

export default function EnginePage() {
  const navigate = useNavigate();
  const [expandedMonth, setExpandedMonth] = useState<number | null>(1);

  return (
    <Layout bgColor="bg-[#f5f5f7]" className="text-[#1d1d1f]">
      <div className="min-h-screen font-sans antialiased selection:bg-pink-200">
        
        {/* Top Branding Header */}
        <div className="w-full bg-white/80 backdrop-blur-md border-b border-slate-200 py-4 px-6 sticky top-20 z-50 flex justify-between items-center shadow-sm print:hidden">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-[#FF1493] animate-pulse"></div>
            <span className="text-[10px] font-black text-slate-500 tracking-[0.3em] uppercase">VSUALdigitalmedia // Growth System</span>
          </div>
          <button 
            onClick={() => navigate('/build')}
            className="bg-slate-900 text-white text-[10px] font-black px-6 py-2.5 rounded-full hover:bg-slate-800 transition-all shadow-lg uppercase tracking-widest flex items-center gap-2 group"
          >
            Build An Estimate <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="max-w-4xl mx-auto px-6 py-20 pb-32">
          
          {/* Main Header / HERO CONTAINER */}
          <header className="border-b border-slate-200 pb-12 mb-16 text-center md:text-left">
            <Reveal>
              <div className="mb-4 flex justify-center md:justify-start">
                <span className="text-[10px] font-black text-[#FF1493] tracking-[0.3em] bg-pink-50 border border-pink-100 px-3 py-1 rounded-full uppercase">
                  [ SYSTEM ARCHITECTURE ]
                </span>
              </div>
              <h1 className="text-4xl md:text-6xl font-display font-black tracking-tight text-slate-900 uppercase leading-none mb-6">
                Build The <span className="text-[#FF1493]">Unfair Advantage</span>.<br />
                Run Your Entire Revenue Operation On A Single Neural Network.
              </h1>
              <div className="space-y-6 max-w-3xl">
                <div className="border-l-4 border-[#FF1493] pl-4 text-left">
                  <p className="text-sm font-black text-slate-800 uppercase tracking-widest leading-none m-0">
                    NXLBYLDR™ // The Next Level Builder System
                  </p>
                  <p className="text-sm md:text-base text-slate-500 font-medium italic mt-1.5 leading-relaxed">
                    An exclusive, full-service performance ecosystem engineered to build enterprise digital authority, deploy automated sales infrastructure, and scale local market share.
                  </p>
                </div>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed font-sans text-left">
                  A lot of people have trouble talking about their product and ideas in a way that makes people listen. If you are struggling to scale your business, we change that. It’s simple: We get your phone to ring. We help business owners attract more calls, clicks, and customers through high-impact print, automation, and performance marketing. <strong className="text-slate-950 font-black">BRAND IT. BUILD IT. SELL IT.™</strong>
                </p>
              </div>
            </Reveal>
          </header>

          {/* Section 2: THE 3 CORE VALUE PILLARS */}
          <section className="mb-20">
            <Reveal delay={0.3}>
              <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.4em] mb-10 text-center md:text-left">
                The 3 Core Value Pillars:
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  id: '01',
                  title: 'Core System Architecture',
                  subtitle: 'Unified Data Bedrock',
                  icon: <CheckCircle2 className="text-[#FF1493]" size={20} />,
                  desc: 'Stop guessing where your revenue comes from. Our architecture maps out omnipresent lead tracking from the first ad impression to the final signed contract. Manage your entire customer lifecycle inside an enterprise-grade CRM paired with real-time profit and acquisition analytics.'
                },
                {
                  id: '02',
                  title: 'High-Velocity Engagement',
                  subtitle: 'Zero-Friction Capture',
                  icon: <Zap className="text-[#FF1493]" size={20} />,
                  desc: 'Speed to lead dictates local market share. NXLBYLDR deploys instant missed-call text-back triggers, automated quote estimation routing, and an omni-channel unified inbox. We capture, engage, and qualify inbound prospects the exact second they express interest.'
                },
                {
                  id: '03',
                  title: 'Autonomous Workflows',
                  subtitle: '24/7 Operational Autopilot',
                  icon: <ShieldCheck className="text-[#FF1493]" size={20} />,
                  desc: 'Shackle your administrative overhead. The workflow engine handles smart multi-calendar scheduling, automated follow-ups, long-term lead nurturing, and systematic 5-star review acquisition completely on autopilot while your team focuses entirely on fulfillment.'
                }
              ].map((pillar, idx) => (
                <Reveal key={pillar.id} delay={0.4 + (idx * 0.1)}>
                  <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm h-full hover:shadow-md transition-all group flex flex-col justify-between text-left">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] font-black text-[#FF1493] tracking-widest">{pillar.id} / {pillar.subtitle}</span>
                        {pillar.icon}
                      </div>
                      <h3 className="font-black text-base text-slate-900 mb-2 uppercase tracking-tight group-hover:text-[#FF1493] transition-colors">{pillar.title}</h3>
                      <p className="text-xs text-slate-500 leading-relaxed italic">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Plain Text Roadmap */}
          <section className="mb-20">
            <Reveal delay={0.6}>
              <span className="text-[10px] font-black text-[#FF1493] tracking-[0.3em] uppercase block mb-1">
                [ PROGRAM ROADMAP ]
              </span>
              <h2 className="text-2xl font-display font-black text-slate-900 mb-2 uppercase tracking-tight">
                The NXLBYLDR Operational Methodology
              </h2>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-10 italic">
                (Click any step to explore the detailed timeline methodology)
              </p>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              {[
                { m: 1, label: 'STEP 1', title: 'Month 1: Infrastructure', desc: 'Secure the heavy development, design infrastructure, and conversion layouts.' },
                { m: 2, label: 'STEP 2', title: 'Month 2: Lead Velocity', desc: 'Launch high-performing ad engines and configure missed-call text-back triggers.' },
                { m: 3, label: 'STEP 3', title: 'Month 3: Content Hub', desc: 'Sustain localized brand authority and trigger automated review collection.' },
                { m: 4, label: 'STEP 4', title: 'Month 4+: Scale Ops', desc: 'Execute audits and strategic channel scaling to optimize acquisition costs.' }
              ].map((step) => (
                <Reveal key={step.m} delay={0.7 + (step.m * 0.05)}>
                  <motion.div 
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setExpandedMonth(expandedMonth === step.m ? null : step.m)}
                    className={`p-5 rounded-2xl border-2 cursor-pointer transition-all h-full flex flex-col justify-between ${
                      expandedMonth === step.m 
                        ? 'border-[#FF1493] bg-white shadow-lg' 
                        : 'border-slate-100 bg-white hover:border-slate-200'
                    }`}
                  >
                    <div>
                      <span className={`text-[10px] font-black block mb-2 tracking-widest ${expandedMonth === step.m ? 'text-[#FF1493]' : 'text-slate-400'}`}>
                        {step.label}
                      </span>
                      <h3 className="font-black text-xs text-slate-900 mb-2 uppercase tracking-tight flex justify-between items-center text-left">
                        {step.title}
                        {expandedMonth === step.m ? <ChevronDown size={14} className="text-[#FF1493]" /> : <ChevronRight size={14} className="text-slate-300" />}
                      </h3>
                      <p className="text-[11px] text-slate-500 leading-relaxed italic text-left">{step.desc}</p>
                    </div>
                  </motion.div>
                </Reveal>
              ))}
            </div>

            {/* Expanded weekly view panels */}
            <AnimatePresence mode="wait">
              {expandedMonth === 1 && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="bg-white border-2 border-[#FF1493]/10 rounded-3xl p-8 shadow-sm text-left">
                    <h4 className="text-[10px] font-black uppercase text-[#FF1493] mb-6 tracking-[0.3em] border-b border-slate-50 pb-4">STEP 1 — Month 1: The Heavy Infrastructure & Brand Bedrock</h4>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                      {[
                        { w: 'Week 1', t: 'Visual Asset Alignment', d: 'Competitive Intelligence & Identity Mapping. We analyze your top local competitors to exploit their structural weaknesses, curate your premium media assets, and map out a custom high-ticket layout wireframe designed to maximize conversion velocity.' },
                        { w: 'Week 2', t: 'Clean-Code Architecture', d: 'Clean-Code Architecture Deployment. Our engineering team custom-builds your dynamic web storefront from scratch, optimizing every script for instantaneous loading on mobile devices so prospects never drop off due to slow loading speeds.' },
                        { w: 'Week 3', t: 'Conversion Copywriting', d: 'Psychological Framing & Copy Architecture. We draft laser-targeted messaging focused entirely on your target audience\'s pain points. We replace weak marketing fluff with high-authority text that shifts your business from a commodity into a premium, undeniable market leader.' },
                        { w: 'Week 4', t: 'Ecosystem Core Launch', d: 'Full Pipeline Integration. We secure your web domain, establish enterprise tracking data layers (GA4, Meta Pixel, Clarity), sync your lead flows, and deliver a fully functional, high-converting revenue framework.' }
                      ].map((week) => (
                        <div key={week.w} className="space-y-2">
                           <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{week.w}</p>
                           <p className="text-xs font-black text-slate-900 uppercase tracking-tight">{week.t}</p>
                           <p className="text-[11px] text-slate-500 leading-relaxed italic">{week.d}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {expandedMonth === 2 && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="bg-white border-2 border-[#FF1493]/10 rounded-3xl p-8 shadow-sm text-left">
                    <h4 className="text-[10px] font-black uppercase text-[#FF1493] mb-6 tracking-[0.3em] border-b border-slate-50 pb-4">STEP 2 — Month 2: Multi-Channel Lead Velocity Activation</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {[
                        { t: 'Week 5 & 6: High-Intent Local Ad Deployment', d: 'Traffic Activation. We build, launch, and manage targeted local ad campaigns across Google Search, Google Maps, Facebook, Instagram, and Yelp, bidding exclusively on high-value buyer intent keywords to drive immediate phone calls and estimate submissions.' },
                        { t: 'Week 7 & 8: The 30-Second Invisible Sales Force', d: 'Lead Capture Infrastructure. We configure your autonomous missed-call text-back engine. The exact second your team misses an inbound ring or message, the system automatically text-engages the customer to lock down the walk-through before they can click on a competitor.' }
                      ].map((feature, i) => (
                        <div key={i} className="space-y-2">
                          <p className="text-xs font-black text-slate-900 uppercase tracking-tight">{feature.t}</p>
                          <p className="text-[11px] text-slate-500 leading-relaxed italic">{feature.d}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {expandedMonth === 3 && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="bg-white border-2 border-[#FF1493]/10 rounded-3xl p-8 shadow-sm text-left">
                    <h4 className="text-[10px] font-black uppercase text-[#FF1493] mb-6 tracking-[0.3em] border-b border-slate-50 pb-4">STEP 3 — Month 3: Organic Dominance & Viral Content Engines</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {[
                        { t: 'Week 9 & 10: Brand Expansion & Video Placement', d: 'The Niche Multiplier. We handle content management across all major social networks—crafting and pushing high-impact reels, videos, and portfolio spotlights designed to build a localized personal brand that turns cold traffic into raving fans.' },
                        { t: 'Week 11 & 12: Automated Review Acquisition', d: 'Reputation Scaling. We deploy systematic text and email sequences that trigger the moment a project is marked complete, capturing 5-star customer reviews on autopilot to build massive local social proof.' }
                      ].map((feature, i) => (
                        <div key={i} className="space-y-2">
                          <p className="text-xs font-black text-slate-900 uppercase tracking-tight">{feature.t}</p>
                          <p className="text-[11px] text-slate-500 leading-relaxed italic">{feature.d}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {expandedMonth === 4 && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="bg-white border-2 border-[#FF1493]/10 rounded-3xl p-8 shadow-sm text-left">
                    <h4 className="text-[10px] font-black uppercase text-[#FF1493] mb-6 tracking-[0.3em] border-b border-slate-50 pb-4">STEP 4 — Month 4+: Continuous Optimization & Scale Operations</h4>
                    <div className="grid grid-cols-1 gap-8">
                      {[
                        { t: 'Ongoing Bi-Weekly Audits: Data-Driven Performance Refinement', d: 'Every 15 days we analyze deep tracking metrics to cut low-performing ad placements and scale successful content strategies, keeping your customer acquisition costs remarkably lean while pushing revenue margins upward.' }
                      ].map((feature, i) => (
                        <div key={i} className="space-y-2">
                          <p className="text-xs font-black text-slate-900 uppercase tracking-tight">{feature.t}</p>
                          <p className="text-[11px] text-slate-500 leading-relaxed italic">{feature.d}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          {/* Action Call */}
          <Reveal delay={1}>
            <section className="bg-slate-900 text-white rounded-[2.5rem] p-10 md:p-16 text-center shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#FF1493] to-transparent opacity-50"></div>
               <h3 className="text-2xl md:text-3xl font-display font-black uppercase tracking-tight mb-4">Start Growing Your Business Today</h3>
               <p className="text-sm text-slate-400 mt-1 mb-10 max-w-2xl mx-auto italic leading-relaxed">
                 Choose your system plan and build a custom blueprint for your business growth. Personalized ROI Analysis Included.
               </p>
               <div className="flex flex-col items-center gap-6">
                 <button 
                   onClick={() => navigate('/build')}
                   className="bg-[#FF1493] hover:bg-[#D5117E] text-white text-xs font-black tracking-[0.2em] uppercase px-12 py-5 rounded-full shadow-[0_10px_30px_rgba(255,20,147,0.3)] transition-all transform hover:scale-105"
                 >
                   Deploy Your Revenue Engine ➔
                 </button>
                 <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">
                   <CheckCircle2 size={12} /> Personalized ROI Analysis Included
                 </div>
               </div>
            </section>
          </Reveal>

        </div>
      </div>
    </Layout>
  );
}

