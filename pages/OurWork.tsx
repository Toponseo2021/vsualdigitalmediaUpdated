import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Smartphone, 
  Tablet, 
  Monitor, 
  Phone, 
  ExternalLink, 
  Check, 
  Filter, 
  Sparkles, 
  Zap, 
  Cpu, 
  ArrowRight,
  ShieldAlert,
  Gauge,
  Play
} from 'lucide-react';
import Layout from '../components/Layout';
import { Reveal } from '../components/Reveal';

interface Project {
  id: string;
  name: string;
  tagline: string;
  category: 'roofing' | 'plumbing' | 'construction' | 'electrical' | string;
  categoryLabel: string;
  mobileSpeed: string;
  fcp: string;
  phoneMockNumber: string;
  features: string[];
  description: string;
  stats: { label: string; value: string }[];
  accentColor: string;
  liveUrl?: string;
  bgImage?: string;
  logoText?: string;
  logoBg?: string;
}

const PROJECTS_DATA: Project[] = [
  {
    id: 'snewroof',
    name: 'Snewroof',
    tagline: 'High-Ticket Premium Roofing Architecture',
    category: 'roofing',
    categoryLabel: 'Roofing Architecture',
    mobileSpeed: '99',
    fcp: '0.4s',
    phoneMockNumber: '562.944.0500',
    description: 'A premium consumer presentation platform custom-coded strictly to capture premium commercial replacement contracts and high-margin residential rebuilds.',
    features: [
      'Interactive Homeowner Roof Estimate Calculator',
      'High-Definition Shingle & Pitch Gallery Filters',
      'Instant 1-Tap Emergency Project Dispatching'
    ],
    stats: [
      { label: 'Conversion Velocity', value: '+314%' },
      { label: 'Avg Contract Value', value: '$18.5K' },
      { label: 'Mobile Latency', value: '180ms' }
    ],
    accentColor: '#ff1393',
    liveUrl: 'https://snewroof.vercel.app/',
    bgImage: 'https://images.unsplash.com/photo-1632757531779-11fcab5b8719?q=80&w=600&auto=format&fit=crop',
    logoText: 'SR',
    logoBg: 'bg-rose-950'
  },
  {
    id: 'santos-plumbing',
    name: 'SANTOS Plumbing & Rooter',
    tagline: 'High-Velocity Local Trade Hub',
    category: 'plumbing',
    categoryLabel: 'Plumbing Systems',
    mobileSpeed: '100',
    fcp: '0.3s',
    phoneMockNumber: '562.944.0500',
    description: 'An ultra-optimized rapid dispatch layout designed to capture emergency repair calls and service bookings instantly, with zero loading delay on cell networks.',
    features: [
      'Rapid 3-Tap Urgent Dispatch Integration',
      'Live Booking Calendar & SMS Auto-Scheduler',
      'Drag-and-Drop Photo Upload for AI Leak Estimates'
    ],
    stats: [
      { label: 'Booking Multiplier', value: '4.2x' },
      { label: 'First-Call Lock In', value: '92%' },
      { label: 'Google Maps Priority', value: 'Top 3' }
    ],
    accentColor: '#ff1393',
    liveUrl: 'https://santostheplumber-new.vercel.app/',
    bgImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=600&auto=format&fit=crop',
    logoText: 'SP',
    logoBg: 'bg-blue-950'
  },
  {
    id: 'rudy-escobar',
    name: 'FORGET ABOUT IT PLUMBING // Rudy Escobar',
    tagline: '// High-Velocity Emergency Repair & Comprehensive Whole-Home Repipe Platform',
    category: 'plumbing',
    categoryLabel: 'Elite Plumbing Framework & Emergency Dispatch',
    mobileSpeed: '98',
    fcp: '0.5s',
    phoneMockNumber: '562.944.0500',
    description: 'An ultra-clean, conversion-focused local trade hub engineered to process immediate service dispatches, handle automated inbound lead captures, and capture high-margin residential and commercial plumbing infrastructure contracts.',
    features: [
      'Live Audio-Guided Consumer Interactive Video Player',
      'Instant 1-Tap Emergency Mobile Dispatch Pipeline',
      'Automated "Forget About It" Missed-Call SMS Lead Recovery Engine',
      'Integrated Google 5.0★ Review & Real-Time Trust Proof Verification'
    ],
    stats: [
      { label: 'Trust Factor Score', value: '99.8%' },
      { label: 'High-Ticket Inquiry Lift', value: '+180%' },
      { label: 'Core Web Vitals Pass', value: '100%' }
    ],
    accentColor: '#3b82f6',
    liveUrl: 'https://x1u2h4z72ne0-d.space-z.ai/',
    bgImage: 'https://images.unsplash.com/photo-1542013936-5b5e12218654?q=80&w=600&auto=format&fit=crop',
    logoText: 'FI',
    logoBg: 'bg-blue-950'
  },
  {
    id: 'jp-stucco-repair',
    name: 'JP Stucco Repair',
    tagline: 'High-End Architectural Exterior & Restoration Canvas',
    category: 'construction',
    categoryLabel: 'Stucco Architecture',
    mobileSpeed: '99',
    fcp: '160ms',
    phoneMockNumber: '562.944.0500',
    description: 'An editorial-grade, ultra-clean web framework built specifically for elite exterior repair trades to capture high-ticket residential restorations, handle insurance-grade validation, and expose hidden structural property damage.',
    features: [
      '"Root-Cause" Interactive Inspection Funnel',
      'High-Definition Local Exterior Project Timesteps',
      'Instant 1-Tap Mobile Assessment Direct-Routes',
      'Integrated Structural Warranty & Trust Frameworks'
    ],
    stats: [
      { label: 'Lead-Conversion Boost', value: '+210%' },
      { label: 'Mobile Latency', value: '160ms' },
      { label: 'Core Web Vitals Pass', value: '100%' }
    ],
    accentColor: '#ff1393',
    liveUrl: 'https://jp-new-updated.vercel.app/',
    bgImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=600&auto=format&fit=crop',
    logoText: 'JP',
    logoBg: 'bg-teal-900'
  },
  {
    id: 'jl-upholstery',
    name: 'JL Custom Upholstery',
    tagline: 'Premium Commercial & Residential Furniture Restoration Framework',
    category: 'construction',
    categoryLabel: 'Luxury Artisan Craftsmanship & Design',
    mobileSpeed: '100',
    fcp: '0.3s',
    phoneMockNumber: '562.944.0500',
    description: 'An elegant, editorial-grade web presentation built for a premier 25+ year upholstery atelier. This system frames elite luxury restorations, custom leather fabrication design, and lets clients interact directly with a visual craft portfolio.',
    features: [
      'Interactive "Start Visual Quote" Photo Upload Pipeline',
      'High-Definition Multi-Category Restoration Portfolio Filters',
      'Direct Smart-Routing Customer Project Estimator Engine',
      'Premium Gold-Accented Interface & Custom Typography Layouts'
    ],
    stats: [
      { label: 'High-Ticket Quote Lift', value: '+190%' },
      { label: 'Page Speed Rank', value: 'Grade A' },
      { label: 'Core Web Vitals Pass', value: '100%' }
    ],
    accentColor: '#d4af37',
    liveUrl: 'https://jllll.vercel.app/',
    bgImage: 'https://images.unsplash.com/photo-1581428982868-e410dd047a90?q=80&w=600&auto=format&fit=crop',
    logoText: 'JL',
    logoBg: 'bg-amber-950'
  },
  {
    id: 'roots-landcare',
    name: 'ROOTS.LANDCARE',
    tagline: 'High-Efficiency Property Maintenance & Commercial Compliance Canvas',
    category: 'construction',
    categoryLabel: 'Landcare Infrastructure',
    mobileSpeed: '99',
    fcp: '140ms',
    phoneMockNumber: '562.944.0500',
    description: 'A heavy-duty B2B property maintenance interface custom-engineered strictly to capture enterprise facility management accounts, organize commercial day porting logistics, and guarantee water compliance standards for elite spaces across LA and Orange County.',
    features: [
      'Interactive Digital Asset Evaluation Pipeline',
      'Automated Commercial Water & Sustainability Compliance Logs',
      'Multi-Facility Real-Time Grounds Maintenance Dashboard',
      '1-Tap Dedicated Regional Operations Dispatch Route'
    ],
    stats: [
      { label: 'Corporate Lead Velocity', value: '+180%' },
      { label: 'Network Response Rate', value: '140ms' },
      { label: 'Core Web Vitals Pass', value: '100%' }
    ],
    accentColor: '#ff1393',
    liveUrl: 'https://rootslandcare.space-z.ai/',
    bgImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&auto=format&fit=crop',
    logoText: 'RL',
    logoBg: 'bg-emerald-950'
  }
];

// High-fidelity graphic preview components substituting raw abstract snapshots
const ProjectVisualContainer: React.FC<{ project: Project }> = ({ project }) => {
  if (project.id === 'snewroof') {
    return (
      <div className="lg:col-span-6 relative w-full h-[320px] sm:h-[400px] rounded-3xl overflow-hidden select-none border border-zinc-800 shadow-2xl bg-black group p-1 flex flex-col">
        {/* Device Header - Browser Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-950 border-b border-zinc-900 rounded-t-2xl">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
          </div>
          <div className="bg-zinc-900 text-[8.5px] font-mono text-zinc-500 px-5 py-1 rounded-md border border-zinc-800/50 truncate max-w-[220px]">
            https://snewroof.vercel.app
          </div>
          <div className="w-8"></div>
        </div>
        
        {/* Live Experience container */}
        <div className="flex-grow bg-[#0c0c0e] relative overflow-hidden flex flex-col justify-between p-4 sm:p-6">
          <div className="absolute inset-0 bg-gradient-to-tr from-orange-950/20 via-black to-black opacity-95 z-0" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />
          
          <div className="relative z-10 flex flex-col h-full justify-between">
            {/* Top Navigation Mock */}
            <div className="flex items-center justify-between border-b border-zinc-900 pb-2 text-[8px] font-mono font-bold tracking-wider text-zinc-500">
              <span className="text-white flex items-center gap-1">
                <span className="text-orange-500 font-black">◆</span> SNEWROOF
              </span>
              <div className="flex gap-2.5 text-[7px] text-zinc-400">
                <span className="text-orange-500 font-extrabold pb-0.5 border-b border-orange-500">ESTIMATOR</span>
                <span>CATALOG</span>
                <span>DISPATCH</span>
              </div>
            </div>

            {/* Dark orange/black Hero Layout */}
            <div className="my-auto space-y-2">
              <div className="inline-block bg-orange-500/10 border border-orange-500/30 text-orange-400 text-[8px] font-mono font-bold tracking-widest px-2 py-0.5 rounded uppercase">
                ⚡ ACTIVE SYSTEM ENGINE
              </div>
              <h4 className="text-lg sm:text-xl font-black text-white leading-tight uppercase font-display tracking-tight">
                PREMIUM ROOFING <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">ARCHITECTURE</span>
              </h4>
              <p className="text-[9px] text-zinc-400 max-w-sm leading-relaxed">
                Premium commercial replacement contracts & high-margin residential code restructures.
              </p>
            </div>

            {/* Interactive Roof Estimate Calculator */}
            <div className="border border-zinc-800 bg-black/70 rounded-xl p-2.5 backdrop-blur-md flex items-center justify-between gap-2.5 text-[9px] font-mono">
              <div className="flex-grow flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 px-2.5 py-1.5 rounded-lg text-zinc-400 text-[8px]">
                <span className="text-orange-500">📍</span>
                <span>ESTIMATE ZIP CODE : 90210</span>
              </div>
              <button type="button" className="bg-gradient-to-r from-orange-600 to-orange-400 text-black font-black uppercase px-3 py-1.5 rounded-lg text-[8px] shadow-[0_0_12px_rgba(249,115,22,0.3)] select-none">
                CALCULATE
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'santos-plumbing') {
    return (
      <div className="lg:col-span-6 relative w-full h-[320px] sm:h-[400px] rounded-3xl overflow-hidden select-none border border-zinc-800 shadow-2xl bg-black group p-1 flex flex-col">
        {/* Device Header - Browser Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#0a0f1d] border-b border-[#0f172a] rounded-t-2xl">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
          </div>
          <div className="bg-[#0f172a] text-[8.5px] font-mono text-zinc-500 px-5 py-1 rounded-md border border-[#1e293b] truncate max-w-[220px]">
            https://santostheplumber-new.vercel.app
          </div>
          <div className="w-8"></div>
        </div>
        
        {/* Video-style play preview container with Deep Navy + Bright Yellow */}
        <div className="flex-grow bg-[#050b18] relative overflow-hidden flex flex-col justify-between p-4 sm:p-6 group/video">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#020617] via-[#050b18] to-slate-950 opacity-95 z-0" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-yellow-500/4 rounded-full blur-[60px]" />
          
          {/* Glassmorphic Play Overlay */}
          <div className="absolute inset-0 flex items-center justify-center z-20 bg-black/15 backdrop-blur-[1.5px] transition-all duration-300 group-hover/video:backdrop-blur-none group-hover/video:bg-black/5">
            <div className="w-14 h-14 rounded-full bg-yellow-400 text-slate-950 flex items-center justify-center shadow-[0_0_24px_rgba(234,179,8,0.45)] border border-yellow-300 transition-all duration-300 transform group-hover/video:scale-110">
              <Play size={20} className="fill-current ml-0.5 text-slate-950" />
            </div>
          </div>

          <div className="relative z-10 flex flex-col h-full justify-between pointer-events-none">
            {/* Top Navigation Mock */}
            <div className="flex items-center justify-between border-b border-slate-900 pb-2 text-[8px] font-mono font-bold tracking-wider text-slate-400">
              <span className="text-yellow-400 flex items-center gap-1">
                <span>⚡</span> SANTOS PLUMBING & ROOTER
              </span>
              <span className="text-yellow-400 font-extrabold bg-yellow-500/10 px-2 py-0.5 rounded border border-yellow-500/20">
                ● RAPID DISPATCH ACTIVE
              </span>
            </div>

            {/* Navy & Yellow Catchphrase Layout */}
            <div className="my-auto space-y-2">
              <h4 className="text-[15px] sm:text-[18px] font-black text-white uppercase leading-snug font-display tracking-tight">
                "IF YOU GOT A LEAK, <br />
                <span className="text-yellow-400">WE'LL TAKE A PEEK!™</span>"
              </h4>
              <p className="text-[9px] text-slate-400 max-w-xs font-mono">
                // RAPID 3-TAP URGENT CONNECT DISPATCH
              </p>
            </div>

            {/* Booking indicator / Drag and drop element mockup */}
            <div className="border border-zinc-800 bg-slate-950/80 rounded-xl p-2.5 flex items-center justify-between text-[8px] font-mono text-zinc-400">
              <span className="flex items-center gap-1.5">
                <span className="text-yellow-400">📁</span> DRAG & DROP PHOTO FOR AI ESTIMATE
              </span>
              <span className="bg-yellow-400 text-slate-950 px-2 py-0.5 rounded font-black text-[7px] uppercase tracking-wider">
                LOCK-IN BID
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'rudy-escobar') {
    return (
      <div className="lg:col-span-6 relative w-full h-[320px] sm:h-[400px] rounded-3xl overflow-hidden select-none border border-zinc-200 shadow-2xl bg-white group p-1 flex flex-col">
        {/* Device Header - Browser Bar (Clean Slate Light) */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-50 border-b border-zinc-200/80 rounded-t-2xl">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/60"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/60"></span>
          </div>
          <div className="bg-white text-[8.5px] font-mono text-zinc-400 px-5 py-1 rounded-md border border-zinc-200 truncate max-w-[220px]">
            https://x1u2h4z72ne0-d.space-z.ai
          </div>
          <div className="w-8"></div>
        </div>
        
        {/* Main Display Area (Light and authoritative with promotional top-bar and vertical AI agent sidebar) */}
        <div className="flex-grow relative overflow-hidden flex flex-col justify-between bg-slate-50">
          
          {/* Black Top Promotion Banner Bar */}
          <div className="bg-black text-[7.5px] sm:text-[8px] font-mono text-white tracking-widest uppercase font-black py-1.5 px-4 flex items-center justify-between shrink-0 relative z-10 border-b border-zinc-800">
            <span className="flex items-center gap-1 text-blue-400 font-extrabold animate-pulse">
              <span>🏷️</span> PROMO: 10% OFF
            </span>
            <span className="truncate font-bold text-center text-zinc-300">GET 10% OFF EMERGENCY SERVICES — TODAY: FORGET10</span>
            <span className="text-blue-500">⚡</span>
          </div>

          <div className="flex-grow p-4 sm:p-5 relative flex flex-col justify-between">
            {/* Subtle grid and accent blur overlays */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f604_1px,transparent_1px),linear-gradient(to_bottom,#3b82f604_1px,transparent_1px)] bg-[size:1rem_1rem] z-0" />
            <div className="absolute -top-12 -left-12 w-48 h-48 bg-blue-500/5 rounded-full blur-[50px] z-0" />

            <div className="relative z-10 flex flex-col h-full justify-between">
              {/* Top Navigation Bar: FORGET ABOUT IT PLUMBING with bright blue REQUEST SERVICE button */}
              <div className="flex items-center justify-between border-b border-zinc-200 pb-2 text-[8px] font-mono tracking-widest text-[#1d1d1f] font-bold uppercase">
                <span className="text-zinc-950 flex items-center gap-1">
                  <span className="text-blue-600 font-extrabold text-[9px]">💧</span> 
                  <span>FORGET ABOUT IT PLUMBING</span>
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="hidden sm:inline text-zinc-450 hover:text-blue-600 cursor-pointer text-[7px] uppercase font-black">SERVICES</span>
                  <button type="button" className="bg-blue-600 hover:bg-blue-700 text-white font-black uppercase text-[6.5px] px-2 py-0.5 rounded transition-all shadow-sm">
                    REQUEST SERVICE
                  </button>
                </div>
              </div>

              {/* Central content layout: 2 columns for Portrait and Text */}
              <div className="grid grid-cols-12 gap-3 items-center my-auto">
                
                {/* Text container */}
                <div className="col-span-7 text-left space-y-1.5">
                  <div className="inline-block bg-blue-50 border border-blue-250/30 text-blue-600 text-[6px] font-mono font-bold tracking-[0.1em] px-1.5 py-0.5 rounded uppercase">
                    ⚡ 24/7 OC & LA DISPATCH
                  </div>
                  <h4 className="text-xs sm:text-[14px] font-black text-slate-900 leading-tight uppercase font-display tracking-tight">
                    Rudy Escobar: <br />
                    <span className="text-blue-600">OC & LA's</span> <br />
                    Most Trusted Plumber.
                  </h4>
                  <p className="text-[7.5px] sm:text-[8px] text-zinc-500 font-mono leading-relaxed max-w-[170px]">
                    High-Velocity Emergency Repair & Comprehensive Whole-Home Repipe Platform.
                  </p>
                  <div className="pt-0.5">
                    <button type="button" className="bg-blue-600 hover:bg-blue-700 text-white font-black uppercase text-[7px] tracking-wider px-3 py-1 rounded-lg shadow-sm transition-colors select-none">
                      REQUEST SERVICE
                    </button>
                  </div>
                </div>

                {/* Portrait Interactive Audio/Video widget container */}
                <div className="col-span-5 flex justify-end">
                  <div className="relative w-24 h-32 sm:w-26 sm:h-34 bg-zinc-900 rounded-xl overflow-hidden shadow-md border border-black/5 group/video">
                    <img 
                      src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=300&auto=format&fit=crop" 
                      alt="Rudy Escobar Plumber" 
                      className="w-full h-full object-cover opacity-85 z-0 transition-transform duration-500 group-hover/video:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent z-10" />
                    
                    {/* Central interactive overlay button */}
                    <button type="button" className="absolute inset-0 flex flex-col items-center justify-center z-20">
                      <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg transform transition-transform group-hover/video:scale-110">
                        <Play size={9} className="fill-current ml-0.5 text-white" strokeWidth={3} />
                      </div>
                      <span className="text-[5px] sm:text-[5.5px] font-mono font-black tracking-widest text-white mt-1.5 uppercase bg-slate-950/70 px-1 py-0.5 rounded backdrop-blur-[1px]">
                        PLAY HEAR PROOF
                      </span>
                    </button>

                    <div className="absolute bottom-1.5 left-1.5 z-20 text-left">
                      <div className="text-[5px] font-mono text-blue-400 font-black uppercase">ESCORTED WALKTHROUGH</div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Bottom Row UI: Emergency Auto Recovery message bar */}
              <div className="border border-blue-100 bg-blue-50/50 rounded-xl p-1.5 flex items-center justify-between text-[6.5px] sm:text-[7.5px] font-mono text-zinc-500">
                <span className="font-bold text-blue-600">⚡ "FORGET ABOUT IT" MISSED-CALL SMS LEAD RUNTIME ENGINES SHIELDED</span>
                <span className="bg-slate-900 text-white px-1.5 py-0.5 rounded text-[6px] font-black uppercase tracking-wider">
                  ACTIVE
                </span>
              </div>

            </div>

            {/* Distinctive Blue Vertical Accent Tab - ASK LEAK AGENT AI */}
            <div className="absolute right-0 top-[37%] -translate-y-1/2 z-30 select-none shadow-xl transform transition-transform hover:-translate-x-1">
              <div className="bg-blue-600 hover:bg-blue-700 text-white font-mono text-[6.5px] sm:text-[7px] font-black tracking-widest py-3 px-1.5 rounded-l-xl flex flex-col items-center gap-1 text-center cursor-pointer border-l border-y border-blue-400/20 shadow-md">
                <span className="animate-bounce text-[8px]">🤖</span>
                <span className="[writing-mode:vertical-rl] uppercase tracking-widest h-14 sm:h-18 select-none font-black text-white">
                  ASK LEAK AGENT AI
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'jp-stucco-repair') {
    return (
      <div className="lg:col-span-6 relative w-full h-[320px] sm:h-[400px] rounded-3xl overflow-hidden select-none border border-zinc-800 shadow-2xl bg-black group p-1 flex flex-col">
        {/* Device Header - Browser Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-950 border-b border-zinc-900 rounded-t-2xl">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 animate-pulse"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
          </div>
          <div className="bg-zinc-900 text-[8.5px] font-mono text-zinc-500 px-5 py-1 rounded-md border border-zinc-800/50 truncate max-w-[220px]">
            https://jp-new-updated.vercel.app
          </div>
          <div className="w-8"></div>
        </div>
        
        {/* Main Display Area and Background representing high-end coastal estate */}
        <div className="flex-grow relative overflow-hidden flex flex-col justify-between p-4 sm:p-6 bg-[#030712]">
          {/* Background Image of high-end coastal modern home */}
          <img 
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop" 
            alt="High-End Coastal Estate" 
            className="absolute inset-0 w-full h-full object-cover opacity-35 z-0 transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          {/* Fine dark architectural mask & grid overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/40 z-0" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#00bcd408_1px,transparent_1px),linear-gradient(to_bottom,#00bcd408_1px,transparent_1px)] bg-[size:1.25rem_1.25rem] z-0" />
          
          <div className="relative z-10 flex flex-col h-full justify-between">
            {/* Premium Top Navigation header */}
            <div className="flex items-center justify-between border-b border-white/5 pb-2 text-[8px] font-mono font-bold tracking-wider text-slate-400">
              <span className="text-white flex items-center gap-1.5">
                <span className="text-teal-400 font-extrabold">•</span> JP STUCCO REPAIR
              </span>
              <span className="text-teal-400 font-black uppercase text-[7.5px] bg-teal-950/50 px-2 py-0.5 rounded border border-teal-500/20 shadow-sm tracking-[0.1em]">
                SYSTEM ACTIVE
              </span>
            </div>

            {/* Central Title/Hero */}
            <div className="my-auto space-y-1.5 pt-2">
              <div className="inline-block bg-teal-500/10 border border-teal-500/30 text-teal-400 text-[7px] font-mono font-extrabold tracking-[0.2em] px-2 py-0.5 rounded uppercase">
                ⚡ COASTAL RESTORATION PIPELINE
              </div>
              <h4 className="text-lg sm:text-2xl font-black text-white leading-tight uppercase font-display tracking-tight">
                Stucco Repair <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-400 to-emerald-400">
                  Done Right.
                </span>
              </h4>
              <p className="text-[9px] text-slate-300 max-w-xs font-mono tracking-wide leading-relaxed">
                High-end exterior architecture and master-grade commercial restorations.
              </p>
            </div>

            {/* Bottom interactive video component and bright teal CTA actions */}
            <div className="grid grid-cols-12 gap-3 items-center mt-2">
              
              {/* Coastal Estate Video Player Mini component */}
              <div className="col-span-7 flex items-center gap-2 bg-slate-950/90 border border-white/10 rounded-xl p-2 backdrop-blur-md">
                <div className="relative w-12 h-10 bg-slate-800 rounded-lg overflow-hidden flex-shrink-0 border border-white/10">
                  <img 
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=150&auto=format&fit=crop" 
                    alt="Coastal Project" 
                    className="w-full h-full object-cover opacity-70"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <div className="w-5 h-5 rounded-full bg-teal-400 text-slate-950 flex items-center justify-center shadow-lg transform transition-transform group-hover:scale-110">
                      <Play size={8} className="fill-current ml-0.5" strokeWidth={3} />
                    </div>
                  </div>
                </div>
                <div className="flex-grow min-w-0 text-[7px] font-mono leading-tight">
                  <div className="text-white font-black truncate uppercase">COASTAL ESTATE WALKTHROUGH</div>
                  <div className="text-teal-400 uppercase font-black text-[6px] tracking-wide">VIDEO OVERLAY MASTER</div>
                </div>
              </div>

              {/* Bright Teal CTA Buttons block */}
              <div className="col-span-5 flex flex-col gap-1.5 justify-center">
                <span className="text-[6px] text-slate-500 font-mono tracking-widest text-center uppercase">// SYSTEM ACTION</span>
                <div className="flex gap-1">
                  <button type="button" className="flex-1 bg-teal-400 text-slate-950 font-black uppercase py-1.5 px-0.5 rounded-lg text-[6.5px] text-center shadow-[0_0_10px_rgba(45,212,191,0.4)] transition-all hover:bg-teal-300 select-none">
                    INSPECT
                  </button>
                  <button type="button" className="flex-1 bg-transparent hover:bg-slate-900 border border-teal-400/40 text-teal-400 font-black uppercase py-1.5 px-0.5 rounded-lg text-[6.5px] text-center transition-all select-none">
                    ESTIMATE
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'roots-landcare') {
    return (
      <div className="lg:col-span-6 relative w-full h-[320px] sm:h-[400px] rounded-3xl overflow-hidden select-none border border-[#064e3b]/30 shadow-2xl bg-[#022c22] group p-1 flex flex-col">
        {/* Device Header - Browser Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-emerald-950 border-b border-[#064e3b] rounded-t-2xl">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
          </div>
          <div className="bg-[#022c22]/60 text-[8.5px] font-mono text-emerald-400 px-5 py-1 rounded-md border border-emerald-800/40 truncate max-w-[220px]">
            https://rootslandcare.space-z.ai
          </div>
          <div className="w-8"></div>
        </div>
        
        {/* Live Experience container holding corporate assets */}
        <div className="flex-grow relative overflow-hidden flex flex-col justify-between p-4 sm:p-6 bg-slate-950">
          {/* Glass architecture background image representing image_b9827b.jpg */}
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop" 
            alt="Corporate Glass Building" 
            className="absolute inset-0 w-full h-full object-cover opacity-30 z-0 transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          {/* Ambient rich emerald shading */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent z-0" />
          <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-[60px] z-0" />

          <div className="relative z-10 flex flex-col h-full justify-between">
            {/* Minimal High-End Nav */}
            <div className="flex items-center justify-between border-b border-white/5 pb-2 text-[8px] font-mono font-bold tracking-wider text-slate-400">
              <span className="text-white flex items-center gap-1">
                <span className="text-emerald-400 font-extrabold">◆</span> ROOTS.LANDCARE
              </span>
              <div className="flex gap-2.5 text-[7px] text-zinc-400">
                <span className="text-emerald-400 font-black pb-0.5 border-b border-emerald-500">SYSTEM.ACTIVE</span>
                <span>COMPLIANCE</span>
                <span>DISPATCH</span>
              </div>
            </div>

            {/* Title / Catchphrase block */}
            <div className="my-auto space-y-1.5 pt-2">
              <div className="inline-block bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[8px] font-mono font-bold tracking-widest px-2.5 py-0.5 rounded uppercase">
                ⚡ B2B PORTFOLIO COMPLIANT
              </div>
              <h4 className="text-lg sm:text-2xl font-black text-white leading-tight uppercase font-display tracking-tight">
                Modern landscapes, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-500">
                  rooted in care.
                </span>
              </h4>
              <p className="text-[9px] text-zinc-400 max-w-xs leading-relaxed font-mono">
                High-Efficiency Property Maintenance & Commercial Compliance Canvas.
              </p>
            </div>

            {/* Interactive evaluation & clean CTA button */}
            <div className="border border-emerald-900/30 bg-[#022c22]/70 backdrop-blur-md rounded-xl p-2.5 flex items-center justify-between gap-2.5 text-[9px] font-mono">
              <div className="flex-grow flex items-center gap-1.5 bg-slate-950/90 border border-white/5 px-2.5 py-1.5 rounded-lg text-emerald-400 text-[8px] truncate">
                <span className="animate-pulse">🟢</span>
                <span>ZONE: LA & ORANGE COUNTY</span>
              </div>
              <button type="button" className="bg-emerald-500 text-slate-950 font-black uppercase px-3 py-1.5 rounded-lg text-[8px] tracking-wider shadow-[0_0_12px_rgba(16,185,129,0.3)] hover:bg-emerald-400 transition-colors select-none">
                Request Asset Evaluation
              </button>
            </div>

          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'jl-upholstery') {
    return (
      <div className="lg:col-span-6 relative w-full h-[320px] sm:h-[400px] rounded-3xl overflow-hidden select-none border border-amber-950/30 shadow-2xl bg-[#1c120c] group p-1 flex flex-col">
        {/* Device Header - Browser Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#120a06] border-b border-[#291b10] rounded-t-2xl">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
          </div>
          <div className="bg-[#120a06]/80 text-[8.5px] font-mono text-amber-500 px-5 py-1 rounded-md border border-amber-900/20 truncate max-w-[220px]">
            https://jllll.vercel.app
          </div>
          <div className="w-8"></div>
        </div>
        
        {/* Live Experience container showcasing premium leather/gold craft asset */}
        <div className="flex-grow relative overflow-hidden flex flex-col justify-between p-4 sm:p-6 bg-[#0a0604]">
          {/* Hands stitching tufted leather background represent image_b976fb.jpg */}
          <img 
            src="https://images.unsplash.com/photo-1581428982868-e410dd047a90?q=80&w=800&auto=format&fit=crop" 
            alt="Bespoke Leather Craftsmanship" 
            className="absolute inset-0 w-full h-full object-cover opacity-35 z-0 transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          {/* Rich brown and gold shading overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/70 to-transparent z-0" />
          <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/5 rounded-full blur-[65px] z-0" />

          <div className="relative z-10 flex flex-col h-full justify-between">
            {/* Top Navigation Bar from references */}
            <div className="flex items-center justify-between border-b border-white/5 pb-2 text-[8px] font-mono tracking-wider text-stone-400">
              <span className="text-white flex items-center gap-1">
                {/* Custom Dove/Aesthetic white icon mock */}
                <span className="text-[#d4af37] font-extrabold text-[9px]">🕊️</span> 
                <span className="font-extrabold text-[7.5px] uppercase tracking-widest">JL CUSTOM UPHOLSTERY</span>
              </span>
              <div className="flex gap-2 text-[7px] text-stone-400 uppercase font-bold">
                <span className="text-[#d4af37]">Craft</span>
                <span>Services</span>
                <span>Estimate</span>
                <span>Portal</span>
              </div>
            </div>

            {/* Premium Gold Statement Header */}
            <div className="my-auto text-center space-y-2 py-1">
              <h4 className="text-xl sm:text-3xl font-black text-white leading-none uppercase tracking-tight font-display">
                PRECISION <br className="sm:hidden" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e5c158] to-[#ab8522]">
                  CRAFTSMANSHIP
                </span>
              </h4>
              <p className="text-[8.5px] text-[#e5c158] italic font-serif tracking-wide">
                Grounded in Integrity
              </p>
              <p className="text-[7.5px] text-stone-300 max-w-xs mx-auto leading-relaxed font-sans font-medium px-4">
                Orange County's premier upholstery atelier. 25+ years. A new expanded facility.
              </p>
            </div>

            {/* Interactive start quote & custom craft button CTA row */}
            <div className="flex items-center justify-center gap-2 mt-1">
              <button type="button" className="bg-[#e5c158] text-stone-950 font-black uppercase px-3 py-1.5 rounded-lg text-[7.5px] tracking-wider shadow-[0_2px_8px_rgba(229,193,88,0.3)] hover:bg-[#d4af37] transition-all select-none flex items-center gap-1">
                <span>📸</span> Start Visual Quote
              </button>
              <button type="button" className="bg-transparent hover:bg-neutral-900/60 border border-[#e5c158]/50 text-white font-bold uppercase px-3 py-1.5 rounded-lg text-[7.5px] tracking-wide transition-all select-none">
                View Our Craft ➔
              </button>
            </div>

          </div>
        </div>
      </div>
    );
  }

  // Fallback for remaining projects
  return (
    <div className="lg:col-span-6 relative w-full h-[320px] sm:h-[400px] rounded-3xl overflow-hidden select-none shadow-md group">
      <img 
        src={project.bgImage} 
        alt={`${project.name} Visual Showcase`} 
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" 
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />
      
      <div className="absolute top-4 left-4 flex items-center gap-2">
        <div className={`w-10 h-10 ${project.logoBg || 'bg-slate-900'} text-white rounded-full flex items-center justify-center font-display font-black text-sm tracking-tighter border border-white/20 shadow-lg`}>
          {project.logoText || 'VS'}
        </div>
        <span className="text-[10px] font-mono font-black text-white bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/15 uppercase tracking-widest">
          {project.categoryLabel}
        </span>
      </div>

      <div className="absolute top-4 right-4 bg-[#ff1393] text-white px-3 py-1 rounded-full text-[8px] font-mono font-black uppercase tracking-widest border border-[#ff1393]/30 shadow-md">
        // ACTIVE SYSTEM
      </div>

      <div className="absolute bottom-5 left-5 right-5 text-white">
        <h4 className="text-2xl font-display font-black uppercase tracking-tight text-white mb-1">
          {project.name}
        </h4>
        <p className="text-[10px] font-mono font-bold tracking-widest text-[#ff1393] uppercase">
          // {project.tagline}
        </p>
      </div>
    </div>
  );
};

export default function OurWorkPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredProjects = PROJECTS_DATA.filter(
    p => activeCategory === 'all' || p.category === activeCategory
  );

  return (
    <Layout bgColor="bg-white">
      <div className="min-h-screen bg-white text-slate-900 selection:bg-[#ff1393]/20 pt-[110px] pb-0 relative overflow-hidden font-sans">
        
        {/* Apple refined gradient decorations */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-slate-50/70 rounded-full filter blur-[150px] pointer-events-none" />
        <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-[#ff1393]/3 rounded-full filter blur-[130px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

          {/* ==================================================================
              SECTION 1: PRODUCTION SHOWCASE HEADER
              ================================================================== */}
          <Reveal>
            <div className="max-w-7xl mx-auto mb-16 flex flex-col sm:flex-row items-start sm:items-center justify-between py-4.5 px-6 bg-white border border-[#e5e5e7] rounded-3xl shadow-[0_4px_20px_rgba(0,0,0,0.02)] text-xs font-mono">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff1393] animate-pulse"></span>
                <span className="text-slate-400 font-semibold uppercase tracking-wider">NAV POSITION:</span>
                <span className="text-[#ff1393] font-black uppercase bg-[#ff1393]/5 px-3 py-1 rounded-full border border-[#ff1393]/15">
                  OUR WORK ACTIVE
                </span>
              </div>
              <div className="flex items-center gap-6 text-slate-400 mt-3 sm:mt-0 font-medium">
                <span className="flex items-center gap-1.5">
                  <Cpu size={12} className="text-[#ff1393]" /> LIVE PORTFOLIO ACTIVE
                </span>
                <span className="hidden md:inline text-[10px] bg-slate-100 px-2.5 py-0.5 rounded text-slate-500 border border-[#e5e5e7]">
                  ECOSYSTEM: VSUAL-V4
                </span>
              </div>
            </div>
          </Reveal>

          <div className="mb-14 text-center max-w-4xl mx-auto">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-4.5 py-1.5 bg-[#f5f5f7] border border-[#e5e5e7] rounded-full text-[10px] font-black uppercase tracking-[0.25em] text-[#1d1d1f] mb-6 shadow-sm">
                <Sparkles size={11} className="text-[#ff1393]" />
                [ LIVE PRODUCTION SYSTEM ARCHITECTURES ]
              </div>
            </Reveal>

            <Reveal>
              <h1 className="text-4xl md:text-6xl font-display font-black leading-[1.1] tracking-tighter uppercase mb-6 text-[#1d1d1f]">
                OUR PRODUCTION WORK:<br />
                <span className="text-[#ff1393]">LIVE WEBSITE SPOTLIGHTS</span>
              </h1>
            </Reveal>

            <Reveal>
              <p className="text-sm md:text-base text-[#424245] font-medium leading-relaxed max-w-2xl mx-auto">
                We build custom-coded, ultra-fast mobile web frameworks from scratch. Browse through our real-world trade engine spotlights below to see our speed, premium layouts, and high-conversion code logic in action.
              </p>
            </Reveal>
          </div>

          {/* Category Filter Controls */}
          <Reveal>
            <div className="flex flex-wrap justify-center items-center gap-2.5 mb-16">
              {[
                { id: 'all', label: 'ALL PRODUCTION SYSTEMS' },
                { id: 'roofing', label: 'ROOFING' },
                { id: 'plumbing', label: 'PLUMBING' },
                { id: 'construction', label: 'CONSTRUCTION' },
                { id: 'electrical', label: 'ELECTRICAL' }
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id as any)}
                  className={`text-[9px] font-mono tracking-widest font-black uppercase px-5 py-2.5 rounded-full transition-all border outline-none ${
                    activeCategory === cat.id
                      ? 'bg-[#ff1393] text-white border-[#ff1393] shadow-md shadow-[#ff1393]/15'
                      : 'bg-white text-slate-500 border-[#e5e5e7] hover:border-slate-300'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </Reveal>

          {/* ==================================================================
              SECTION 2: THE INTERACTIVE SYSTEM GRID
              ================================================================== */}
          <div className="space-y-16 mb-24">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => {
                return (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.45, ease: 'easeInOut' }}
                    className="flex flex-col bg-white border border-[#e5e5e7] rounded-[2.5rem] p-6 lg:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.015)] relative overflow-hidden"
                  >
                    
                    {/* Floating background blob */}
                    <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#ff1393]/3 rounded-full filter blur-[100px] pointer-events-none" />

                    {/* Main Split View Grid (Left Column: Visual Brand, Right Column: Value Story) */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                      
                      {/* LEFT COLUMN: THE VISUAL BRAND */}
                      <ProjectVisualContainer project={project} />

                      {/* RIGHT COLUMN: THE VALUE STORY */}
                      <div className="lg:col-span-6 flex flex-col justify-between relative z-10 space-y-6">
                        <div>
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-[10px] font-mono font-black text-[#ff1393] bg-[#ff1393]/5 px-3 py-1 rounded-full border border-[#ff1393]/15 uppercase tracking-widest">
                              {project.categoryLabel}
                            </span>
                            <span className="text-[10px] font-mono font-black text-[#1d1d1f] bg-[#f5f5f7] px-3 py-1 rounded-full border border-[#e5e5e7] uppercase tracking-widest">
                              SPOTLIGHT 0{idx + 1}
                            </span>
                          </div>

                          <h3 className="text-2xl md:text-3xl font-display font-black uppercase text-[#1d1d1f] tracking-tight mb-2">
                            {project.name}
                          </h3>
                          <p className="text-xs font-mono font-black text-[#ff1393] uppercase tracking-widest mb-4">
                            BUSINESS ARCHITECTURE INTENT
                          </p>

                          <p className="text-xs md:text-sm text-[#424245] leading-relaxed mb-6 font-normal">
                            {project.description}
                          </p>

                          {/* Refined Features List focusing on Outcomes */}
                          <div className="space-y-2.5">
                            <h4 className="text-[10px] font-mono font-black uppercase tracking-widest text-[#1d1d1f] mb-3">
                              DEPLOYED OUTCOME FEATURES:
                            </h4>
                            <div className="grid grid-cols-1 gap-2">
                              {project.features.map((feat, fIdx) => (
                                <div 
                                  key={fIdx} 
                                  className="flex items-start gap-2.5 text-[11px] font-semibold text-slate-700 bg-[#f5f5f7]/60 p-2.5 rounded-xl border border-[#e5e5e7] hover:border-slate-300 transition-colors"
                                >
                                  <div className="bg-[#ff1393]/10 p-0.5 rounded-full mt-0.5">
                                    <Check size={11} className="text-[#ff1393]" strokeWidth={3} />
                                  </div>
                                  <span className="leading-snug">{feat}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Live Handoff Trigger */}
                        {project.liveUrl && (
                          <div className="pt-2">
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 justify-center bg-slate-950 text-slate-300 hover:text-white border border-white/10 hover:border-white/30 text-center font-mono text-[10px] font-black uppercase tracking-widest px-8 py-3.5 rounded-xl transition-all duration-300 shadow-xl"
                            >
                              VISIT LIVE SYSTEM ➔
                            </a>
                          </div>
                        )}
                      </div>

                    </div>

                    {/* METRICS & TRUST FRAMING FOOTER */}
                    <div className="border-t border-[#f0f0f2] pt-6 mt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                      {/* Left: Deployed Performance Verification Badges */}
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-[9px] font-mono font-bold tracking-widest text-slate-400 uppercase">
                          VERIFICATION CHECKS:
                        </span>
                        {project.id === 'rudy-escobar' ? (
                          <>
                            <span className="flex items-center gap-1 bg-[#ff1393]/5 text-[#ff1393] px-2.5 py-1 rounded text-[9px] font-mono font-bold border border-[#ff1393]/10 uppercase">
                              TRUST FACTOR SCORE: 99.8%
                            </span>
                            <span className="flex items-center gap-1 bg-[#10b981]/5 text-emerald-600 px-2.5 py-1 rounded text-[9px] font-mono font-bold border border-emerald-500/10 uppercase">
                              HIGH-TICKET INQUIRY LIFT: +180%
                            </span>
                          </>
                        ) : project.id === 'jp-stucco-repair' ? (
                          <>
                            <span className="flex items-center gap-1 bg-[#ff1393]/5 text-[#ff1393] px-2.5 py-1 rounded text-[9px] font-mono font-bold border border-[#ff1393]/10 uppercase">
                              LEAD-CONVERSION BOOST: +210%
                            </span>
                            <span className="flex items-center gap-1 bg-[#10b981]/5 text-emerald-600 px-2.5 py-1 rounded text-[9px] font-mono font-bold border border-emerald-500/10 uppercase">
                              MOBILE LATENCY: 160ms
                            </span>
                          </>
                        ) : project.id === 'roots-landcare' ? (
                          <>
                            <span className="flex items-center gap-1 bg-[#ff1393]/5 text-[#ff1393] px-2.5 py-1 rounded text-[9px] font-mono font-bold border border-[#ff1393]/10 uppercase">
                              CORPORATE LEAD VELOCITY: +180%
                            </span>
                            <span className="flex items-center gap-1 bg-[#10b981]/5 text-emerald-600 px-2.5 py-1 rounded text-[9px] font-mono font-bold border border-emerald-500/10 uppercase">
                              NETWORK RESPONSE RATE: 140ms
                            </span>
                          </>
                        ) : project.id === 'jl-upholstery' ? (
                          <>
                            <span className="flex items-center gap-1 bg-[#ff1393]/5 text-[#ff1393] px-2.5 py-1 rounded text-[9px] font-mono font-bold border border-[#ff1393]/10 uppercase">
                              HIGH-TICKET QUOTE LIFT: +190%
                            </span>
                            <span className="flex items-center gap-1 bg-[#10b981]/5 text-emerald-600 px-2.5 py-1 rounded text-[9px] font-mono font-bold border border-emerald-500/10 uppercase">
                              PAGE SPEED RANK: GRADE A
                            </span>
                          </>
                        ) : (
                          <>
                            <span className="flex items-center gap-1 bg-[#10b981]/5 text-emerald-600 px-2.5 py-1 rounded text-[9px] font-mono font-bold border border-emerald-500/10 uppercase">
                              FCP: {project.fcp} PASSED
                            </span>
                            <span className="flex items-center gap-1 bg-[#ff1393]/5 text-[#ff1393] px-2.5 py-1 rounded text-[9px] font-mono font-bold border border-[#ff1393]/10 uppercase">
                              CORE WEB VITALS 100%
                            </span>
                          </>
                        )}
                        <span className="flex items-center gap-1 bg-blue-500/5 text-blue-600 px-2.5 py-1 rounded text-[9px] font-mono font-bold border border-blue-500/10 uppercase">
                          SSL SECURE
                        </span>
                      </div>

                      {/* Right: Ultimate Speed Rating Indicator */}
                      <div className="flex items-center gap-3 bg-slate-50 border border-[#e5e5e7] px-4 py-2 rounded-xl shadow-sm">
                        <div className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                          <span className="text-[10px] font-mono font-bold tracking-widest text-slate-500 uppercase">
                            {(project.id === 'jp-stucco-repair' || project.id === 'roots-landcare' || project.id === 'jl-upholstery' || project.id === 'rudy-escobar') ? 'MOBILE SPEED RING:' : 'MOBILE SPEED:'}
                          </span>
                        </div>
                        <span className="text-xs font-black font-mono text-emerald-600">
                          {project.mobileSpeed}/100 PASSED
                        </span>
                      </div>
                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

        </div>

        {/* ==================================================================
            SECTION 3: CONVERSATIONAL CONVERSION FOOTER
            ================================================================== */}
        <section className="bg-[#0f0f10] text-[#f5f5f7] py-20 px-6 text-center shadow-inner relative overflow-hidden border-t border-slate-900 w-full">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#ff1393] to-transparent opacity-60" />
          <div className="absolute -top-32 -left-32 w-64 h-64 bg-[#ff1393]/5 rounded-full filter blur-3xl pointer-events-none" />
          
          <div className="max-w-4xl mx-auto relative z-10 space-y-8">
            <h2 className="text-xl md:text-2xl font-display font-black uppercase tracking-tight text-white leading-normal max-w-2xl mx-auto">
              Want to see how we deploy these high-speed lead engines and turn on your active local ads in less than two weeks?
            </h2>
            
            <div className="flex flex-col items-center gap-5">
              <motion.a 
                href="/nxlbyldr"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="bg-[#ff1393] hover:bg-[#e00a7b] text-white text-xs font-mono font-black tracking-[0.2em] uppercase px-12 py-5 rounded-full shadow-[0_10px_30px_rgba(255,19,147,0.35)] transition-all flex items-center gap-2"
              >
                EXPLORE THE SYSTEM ENGINE TIMELINE <ArrowRight size={14} strokeWidth={2.5} />
              </motion.a>
              
              <div className="text-[9px] font-mono font-bold tracking-[0.3em] text-slate-500 uppercase flex items-center gap-1.5 justify-center">
                <Zap size={11} className="text-[#ff1393]" /> ZERO-LEAK CONVERSION GUARANTY DIRECT-LOCKED
              </div>
            </div>
          </div>
        </section>

      </div>
    </Layout>
  );
}
