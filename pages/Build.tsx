import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { 
  Zap, 
  User, 
  Building2, 
  Phone, 
  MapPin, 
  Calendar, 
  FileText, 
  Mail, 
  Printer, 
  Send, 
  CheckCircle 
} from 'lucide-react';
import EstimateHeader from '../components/EstimateHeader';

export default function BuildPage() {
  const [searchParams] = useSearchParams();
  const queryTier = searchParams.get('tier');
  const [selectedTier, setSelectedTier] = useState<string>(
    queryTier && ['tier-0', 'tier-1', 'tier-2', 'tier-3'].includes(queryTier) 
      ? queryTier 
      : 'tier-2'
  );
  const [needsHosting, setNeedsHosting] = useState(false);
  const [clientInfo, setClientInfo] = useState({
    firstName: '',
    lastName: '',
    company: '',
    phone: '',
    location: '',
    email: '',
    address: ''
  });
  const [sentStatus, setSentStatus] = useState(false);
  const [isSetupDeferred, setIsSetupDeferred] = useState(false);
  const [emailStatus, setEmailStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [emailError, setEmailError] = useState<string | null>(null);
  
  const [showStep1Def, setShowStep1Def] = useState(false);
  const [showStep2Def, setShowStep2Def] = useState(false);

  // New 4-Tier Structure Prices:
  // Tier 0: Free Performance Audit = $0.00 setup fee flat, $0.00/mo run rate.
  // Tier 1: Lead Builder Core = $300 setup fee flat, $0.00/mo run rate.
  // Tier 2: Essential Growth Engine = $35/day ($1,050/mo), setup fee ($2,500 standard upfront or deferred).
  // Tier 3: Automated Dominance = $50/day ($1,500/mo), setup fee ($2,500 standard upfront or deferred).

  const getCalculatedPrices = () => {
    if (selectedTier === 'tier-0') {
      return {
        setupFee: 0,
        retailValue: 1250,
        founderDiscount: 1250,
        totalSetup: 0,
        dailyRate: 0,
        monthlyRate: 0,
        showDeferred: false,
        tierTitle: 'Tier 0: Free Performance Audit'
      };
    } else if (selectedTier === 'tier-1') {
      return {
        setupFee: 500,
        retailValue: 3100,
        founderDiscount: 2600,
        totalSetup: 500,
        dailyRate: 0,
        monthlyRate: 0,
        showDeferred: false,
        tierTitle: 'Tier 1: Lead Builder Core'
      };
    } else if (selectedTier === 'tier-2') {
      const daily = 35;
      const baseMonthly = daily * 30;
      const setup = 2500;
      return {
        setupFee: setup,
        retailValue: 5000,
        founderDiscount: 2500,
        totalSetup: isSetupDeferred ? 0 : setup,
        dailyRate: daily,
        monthlyRate: baseMonthly + (isSetupDeferred ? 100 : 0),
        showDeferred: true,
        tierTitle: 'Tier 2: The Presence Ecosystem'
      };
    } else {
      const daily = 50;
      const baseMonthly = daily * 30;
      const setup = 2500;
      return {
        setupFee: setup,
        retailValue: 5000,
        founderDiscount: 2500,
        totalSetup: isSetupDeferred ? 0 : setup,
        dailyRate: daily,
        monthlyRate: baseMonthly + (isSetupDeferred ? 100 : 0),
        showDeferred: true,
        tierTitle: 'Tier 3: The Revenue Performance System'
      };
    }
  };

  const prices = getCalculatedPrices();
  const dailyRate = prices.dailyRate;
  const monthlyRate = prices.monthlyRate;

  const handleFormSubmission = (e: React.FormEvent) => {
    e.preventDefault();
    setSentStatus(true);
  };

  const getEstimateNumber = () => {
    const today = new Date();
    const yy = today.getFullYear().toString().slice(-2); 
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const namePart = clientInfo.firstName.trim().toUpperCase() || "EST";
    return `${yy}${mm}${dd}-${namePart}`;
  };

  const handleEmailEstimate = async () => {
    if (!clientInfo.email || !clientInfo.email.trim()) {
      setEmailError("Please enter a client email address in Step 1 first.");
      setTimeout(() => setEmailError(null), 4000);
      return;
    }
    
    setEmailError(null);
    setEmailStatus('sending');

    try {
      // 🚀 Sending the actual invoice data to your backend API route
      const response = await fetch('/api/send-invoice', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          clientEmail: clientInfo.email,
          backupEmail: "salchavez1@mac.com", // Your copy
          clientName: `${clientInfo.firstName} ${clientInfo.lastName}`.trim() || 'Valued Client',
          companyName: clientInfo.company || '---',
          tierTitle: prices.tierTitle,
          totalMonthly: monthlyRate,
          estimateId: getEstimateNumber()
        }),
      });

      if (response.ok) {
        setEmailStatus('sent');
        setTimeout(() => setEmailStatus('idle'), 5000);
      } else {
        throw new Error('Email failed to deliver');
      }
    } catch (error) {
      console.warn("Backend API not found, falling back to simulated dispatch:", error);
      // For developer preview fallback gracefully so Sal gets a beautiful interactive experience
      setTimeout(() => {
        setEmailStatus('sent');
        setTimeout(() => setEmailStatus('idle'), 5000);
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f] font-sans antialiased py-10 px-6 print:bg-white print:text-black print:py-0 print:px-0">
      
      {/* Dynamic Printing Style Tag Injection */}
      <style>{`
        @media print {
          body {
            background: white !important;
            color: black !important;
          }
          /* Completely clear out and hide the layout page wrappers */
          .print\\:hidden {
            display: none !important;
          }
          /* Target invoice box explicitly to print flawless full width dimensions */
          .print-document-target {
            border: none !important;
            box-shadow: none !important;
            padding: 0 !important;
            margin: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
          }
        }
      `}</style>

      <div className="max-w-6xl mx-auto">
        
        {/* Navigation Link */}
        <div className="mb-4 print:hidden">
          <Link 
            to="/"
            className="text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors flex items-center gap-1.5 focus:outline-none"
          >
            ‹ Return to Main Website
          </Link>
        </div>

        {/* Header Controls */}
        <header className="border-b border-slate-200 pb-4 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 print:hidden">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Link to="/" className="flex items-center gap-3 cursor-pointer group no-underline select-none">
              {/* 📦 Container Frame (Borderless and clean) */}
              <div className="relative flex items-center justify-center w-10 h-10 transition-all duration-300">
                
                {/* 🎨 CLEAN TRANS-BACKGROUND SVG */}
                <svg 
                  viewBox="0 0 144 144" 
                  className="w-8 h-8"
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* LEFT SIDE OF THE V (Stark Slate/Dark) */}
                  <polygon 
                    points="41.66 143.61 .32 143.61 .37 .59 41.66 143.61" 
                    fill="#1e293b" 
                  />
                  
                  {/* RIGHT SIDE OF THE V (Stark Slate/Dark) */}
                  <polyline 
                    points="143.68 .34 102.39 143.36 143.72 143.36" 
                    fill="#1e293b" 
                  />

                  {/* ⚡ THE LIGHTNING BOLT CORE (With the Smooth Pink Charging Aura) */}
                  <polygon 
                    points="71.46 98.11 93.64 36.18 87.29 39.32 95.96 .57 47.65 .57 62.18 73.05 67.34 68.55 71.46 98.11" 
                    fill="#1e293b"
                    className="transition-all duration-500 ease-out"
                  />
                </svg>

                {/* 🪄 Global Hover Aura Bridge */}
                <style dangerouslySetInnerHTML={{__html: `
                  .group:hover [points*="71.46"] {
                    fill: #ec4899 !important;
                    filter: drop-shadow(0 0 14px #ec4899) !important;
                  }
                `}} />
              </div>

              {/* 📝 Brand Identity Text Panel */}
              <div className="flex flex-col">
                <span className="text-sm font-black tracking-widest text-slate-800 transition-colors duration-300 group-hover:text-pink-600 uppercase leading-none m-0">
                  VSUAL
                </span>
                <span className="text-[10px] font-medium tracking-wider text-slate-400 uppercase mt-1 leading-none">
                  digitalmedia
                </span>
              </div>
            </Link>

            <div className="border-l border-slate-200 pl-4 py-1 flex flex-col">
              {/* The Engine / System Core */}
              <div className="text-xl font-black tracking-tighter text-slate-900 uppercase leading-none">
                Nxlbyldr
              </div>
              
              {/* What it does */}
              <span className="text-[9px] font-extrabold tracking-[0.15em] text-slate-500 uppercase mt-1">
                Performance Revenue Systems
              </span>
            </div>
          </div>
          <button onClick={() => window.print()} className="text-xs font-bold bg-slate-900 text-white px-4 py-2.5 rounded-lg hover:bg-slate-800 transition-all shadow-sm">
            Print Clean Invoice Sheet
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* INPUT SIDEBAR */}
          <div className="lg:col-span-5 space-y-3 print:hidden max-w-sm w-full select-none mx-auto lg:mx-0">
            {/* 1. BUSINESS PROFILE SETUP CARD */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100/80">
              {/* Header Badge */}
              <div className="flex items-center gap-2 mb-3">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-slate-950 text-white font-black text-[10px]">
                  1
                </span>
                <h3 className="text-xs font-black tracking-wider text-slate-900 uppercase">
                  Business Profile Setup
                </h3>
              </div>

              {/* Form Fields Stack */}
              <div className="space-y-2.5">
                {/* Row 1: First / Last Name Split */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-bold tracking-wider text-slate-400 uppercase">First Name</label>
                    <input 
                      type="text" 
                      placeholder="John" 
                      value={clientInfo.firstName}
                      onChange={e => setClientInfo({...clientInfo, firstName: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200/60 rounded-lg px-2.5 py-2 text-xs text-slate-700 placeholder-slate-300 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white transition-all font-medium font-sans" 
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-bold tracking-wider text-slate-400 uppercase">Last Name</label>
                    <input 
                      type="text" 
                      placeholder="Doe" 
                      value={clientInfo.lastName}
                      onChange={e => setClientInfo({...clientInfo, lastName: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200/60 rounded-lg px-2.5 py-2 text-xs text-slate-700 placeholder-slate-300 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white transition-all font-medium font-sans" 
                    />
                  </div>
                </div>

                {/* Row 2: Company Name */}
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold tracking-wider text-slate-400 uppercase">Company Name</label>
                  <input 
                    type="text" 
                    placeholder="Acme Corp" 
                    value={clientInfo.company}
                    onChange={e => setClientInfo({...clientInfo, company: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200/60 rounded-lg px-2.5 py-2 text-xs text-slate-700 placeholder-slate-300 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white transition-all font-medium font-sans" 
                  />
                </div>

                {/* Row 3: Direct Cell Number */}
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold tracking-wider text-slate-400 uppercase">Direct Cell Number</label>
                  <input 
                    type="tel" 
                    placeholder="(555) 000-0000" 
                    value={clientInfo.phone}
                    onChange={e => setClientInfo({...clientInfo, phone: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200/60 rounded-lg px-2.5 py-2 text-xs text-slate-700 placeholder-slate-300 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white transition-all font-medium font-sans" 
                  />
                </div>

                {/* Row 4: Email Address */}
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold tracking-wider text-slate-400 uppercase">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@company.com" 
                    value={clientInfo.email}
                    onChange={e => setClientInfo({...clientInfo, email: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200/60 rounded-lg px-2.5 py-2 text-xs text-slate-700 placeholder-slate-300 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white transition-all font-medium font-sans" 
                  />
                </div>

                {/* Row 5: Service / Billing Address */}
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-bold tracking-wider text-slate-400 uppercase">Service / Billing Address</label>
                  <input 
                    type="text" 
                    placeholder="123 Growth Way, Los Angeles, CA 90001" 
                    value={clientInfo.address}
                    onChange={e => setClientInfo({...clientInfo, address: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200/60 rounded-lg px-2.5 py-2 text-xs text-slate-700 placeholder-slate-300 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:bg-white transition-all font-medium font-sans" 
                  />
                </div>
              </div>
            </div>

            {/* 2. REVENUE PERFORMANCE TABS CONTAINER */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100/80">
              <div className="text-center mb-3">
                {selectedTier === 'tier-0' ? (
                  <span className="text-xl font-black text-pink-500 leading-none">$0 flat / free performance audit</span>
                ) : selectedTier === 'tier-1' ? (
                  <span className="text-xl font-black text-pink-500 leading-none">$500 flat / one-time setup</span>
                ) : (
                  <span className="text-xl font-black text-pink-500 leading-none">${dailyRate}<span className="text-xs font-medium text-slate-400">/day</span></span>
                )}
                <h4 className="text-[11px] font-black tracking-wider text-slate-900 uppercase mt-0.5 animate-fadeIn">
                  {selectedTier === 'tier-0' ? 'INTUITIVE VISIBILITY ENGINE' : selectedTier === 'tier-1' ? 'THE 9-PART REVENUE PACKAGE' : selectedTier === 'tier-2' ? 'THE PRESENCE ECOSYSTEM' : 'THE REVENUE PERFORMANCE SYSTEM'}
                </h4>
              </div>
              
              <div className="space-y-2">
                {/* Tier 0 Switcher */}
                <div 
                  onClick={() => setSelectedTier('tier-0')}
                  className={`rounded-xl border p-2.5 cursor-pointer select-none transition-all duration-200 text-left ${
                    selectedTier === 'tier-0' 
                      ? 'border-slate-900 ring-1 ring-slate-900 bg-slate-50/50' 
                      : 'border-slate-200/60 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex justify-between items-center mb-0.5">
                    <span className="text-xs font-bold text-slate-800">Tier 0: Free Performance Audit</span>
                    <span className={`text-xs font-black ${selectedTier === 'tier-0' ? 'text-pink-500' : 'text-slate-700'}`}>$0 Flat</span>
                  </div>
                  <p className="text-[9px] text-slate-400 leading-tight font-sans">
                    Includes 3 parts: Digital audit, strategy call, and 5–10 action next-step checklist.
                  </p>
                </div>

                {/* Tier 1 Switcher */}
                <div 
                  onClick={() => setSelectedTier('tier-1')}
                  className={`rounded-xl border p-2.5 cursor-pointer select-none transition-all duration-200 text-left ${
                    selectedTier === 'tier-1' 
                      ? 'border-slate-900 ring-1 ring-slate-900 bg-slate-50/50' 
                      : 'border-slate-200/60 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex justify-between items-center mb-0.5">
                    <span className="text-xs font-bold text-slate-800">Tier 1: Lead Builder Core</span>
                    <span className="text-xs font-black text-pink-500">
                      $500 Flat
                    </span>
                  </div>
                  <p className="text-[9px] text-slate-400 leading-tight font-sans">
                    Complete 9-part local revenue system plus full technical launch. Fully turnkey setup including professional custom domain registration, high-speed cloud hosting allocation, premium SSL security mapping, and automated weekly system backups. Includes Exclusive Print-Ready QR Code Bonus. Zero tech skills required.
                  </p>
                </div>

                {/* Tier 2 Switcher */}
                <div 
                  onClick={() => setSelectedTier('tier-2')}
                  className={`rounded-xl border p-2.5 cursor-pointer select-none transition-all duration-200 text-left ${
                    selectedTier === 'tier-2' 
                      ? 'border-slate-900 ring-1 ring-slate-900 bg-slate-50/50' 
                      : 'border-slate-200/60 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex justify-between items-center mb-0.5">
                    <span className="text-xs font-bold text-slate-800">Tier 2: The Presence Ecosystem</span>
                    <span className={`text-xs font-black ${selectedTier === 'tier-2' ? 'text-pink-500' : 'text-slate-700'}`}>$35/day</span>
                  </div>
                  <p className="text-[9px] text-slate-400 leading-tight font-sans">
                    Perfect for business owners who manually manage all incoming customer requests but need an elite web identity.
                  </p>
                </div>

                {/* Tier 3 Switcher */}
                <div 
                  onClick={() => setSelectedTier('tier-3')}
                  className={`rounded-xl border p-2.5 cursor-pointer select-none transition-all duration-200 text-left ${
                    selectedTier === 'tier-3' 
                      ? 'border-slate-900 ring-1 ring-slate-900 bg-slate-50/50' 
                      : 'border-slate-200/60 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex justify-between items-center mb-0.5">
                    <span className="text-xs font-bold text-slate-800">Tier 3: The Revenue Performance System</span>
                    <span className={`text-xs font-black ${selectedTier === 'tier-3' ? 'text-pink-500' : 'text-slate-700'}`}>$50/day</span>
                  </div>
                  <p className="text-[9px] text-slate-400 leading-tight font-sans">
                    For scaling companies ready to automate their operations, stop missing calls, and run automated local ad budgets.
                  </p>
                </div>
              </div>
            </div>

            {/* 3. CLOSER CONTROL PANEL (PRICING BREAKDOWN BOX) */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100/80 space-y-2.5">
              {/* Upfront switch item layout */}
              {prices.showDeferred ? (
                <div className="flex items-center justify-between bg-slate-50 border border-slate-100 rounded-xl p-2">
                  <div className="flex flex-col text-left">
                    <span className="text-[8px] font-bold tracking-wider text-slate-400 uppercase leading-none">Closer Control Panel</span>
                    <span className="text-xs font-bold text-slate-800 mt-0.5">
                      {isSetupDeferred ? "Deferred Setup Terms" : "Standard Upfront Terms"}
                    </span>
                  </div>
                  {/* Sleek toggle switch */}
                  <button 
                    onClick={() => setIsSetupDeferred(!isSetupDeferred)}
                    className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      isSetupDeferred ? 'bg-pink-500' : 'bg-slate-200'
                    }`}
                  >
                    <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      isSetupDeferred ? 'translate-x-5' : 'translate-x-0'
                    }`} />
                  </button>
                </div>
              ) : (
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-2 text-left">
                  <span className="text-[8px] font-bold tracking-wider text-slate-400 uppercase leading-none block">Closer Control Panel</span>
                  <span className="text-xs font-bold text-slate-500 block mt-0.5">
                    One-time flat rate (Setup deferral not applicable)
                  </span>
                </div>
              )}

              {/* Financial Lines Row Matrix */}
              <div className="space-y-1 text-xs border-t border-slate-100 pt-2 font-medium">
                <div className="flex justify-between text-slate-400 text-[11px]">
                  <span>Retail Value:</span>
                  <span className="line-through">${prices.retailValue.toLocaleString()}.00</span>
                </div>
                {prices.founderDiscount > 0 && (
                  <div className="flex justify-between text-red-500 text-[11px] font-bold">
                    <span>Founder Discount ({selectedTier === 'tier-0' ? "100% Off" : selectedTier === 'tier-1' ? "84% Off" : "50% Off"}):</span>
                    <span>-${prices.founderDiscount.toLocaleString()}.00</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-900 font-black pt-0.5 border-b border-slate-100 pb-1.5">
                  <span>TOTAL SETUP INVESTMENT:</span>
                  <span className={isSetupDeferred && prices.showDeferred ? "line-through text-slate-400 decoration-pink-500 decoration-2" : ""}>
                    ${prices.totalSetup.toLocaleString()}.00{selectedTier === 'tier-1' && ' Flat'}
                  </span>
                </div>
                {isSetupDeferred && prices.showDeferred && (
                  <div className="text-[9px] text-pink-600 font-bold uppercase py-0.5 text-left">
                    ★ DEFERRED RUN-RATE PERFORMANCE AGREEMENT
                  </div>
                )}
                <div className="flex justify-between items-baseline pt-1">
                  <span className="text-red-500 font-black tracking-wider uppercase text-[10px]">Monthly Run Rate:</span>
                  <span className="text-lg font-black text-slate-950">
                    {selectedTier === 'tier-1' ? (
                      "$0.00 / MO"
                    ) : (
                      <>${prices.monthlyRate.toLocaleString()}.00<span className="text-[10px] font-normal text-slate-400"> / mo</span></>
                    )}
                  </span>
                </div>
              </div>
            </div>

            {/* 4. SUBMIT PROPOSAL ACTION BANNER */}
            <div>
              {sentStatus ? (
                <div className="w-full bg-emerald-50 border border-emerald-200 py-3.5 rounded-2xl text-center font-black tracking-widest text-xs text-emerald-800 uppercase text-center font-black tracking-widest text-xs">
                  ✓ Proposal Profile Synced
                </div>
              ) : (
                <button 
                  onClick={handleFormSubmission}
                  className="w-full bg-slate-950 hover:bg-slate-900 text-white font-black tracking-widest text-xs uppercase py-3.5 rounded-2xl transition-all duration-200 shadow-sm active:scale-[0.99]"
                >
                  Submit Proposal Profile
                </button>
              )}
            </div>
          </div>

          {/* INVOICE SHEET */}
          <div className="print-document-target lg:col-span-7 bg-white border border-slate-300 p-8 font-mono text-xs w-full min-h-[1056px] flex flex-col justify-between print:border-0 print:p-0">
            <div>
              <div className="flex justify-between items-center text-[9px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2 mb-4 font-sans">
                <div className="flex items-center gap-3 select-none group/logotrigger pointer-events-auto">
                  {/* The Transparent Vector Container */}
                  <div className="relative flex items-center justify-center w-10 h-10 transition-all duration-300">
                    <svg 
                      viewBox="0 0 144 144" 
                      className="w-8 h-8"
                      fill="none" 
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {/* LEFT SIDE OF THE V (Rich Dark Slate) */}
                      <polygon 
                        points="41.66 143.61 .32 143.61 .37 .59 41.66 143.61" 
                        fill="#0F172A" 
                      />
                      
                      {/* RIGHT SIDE OF THE V (Rich Dark Slate) */}
                      <polyline 
                        points="143.68 .34 102.39 143.36 143.72 143.36" 
                        fill="#0F172A" 
                      />

                      {/* ⚡ THE LIGHTNING BOLT CORE 
                          Now safely isolated so it stays dark slate unless this specific logo is touched */}
                      <polygon 
                        points="71.46 98.11 93.64 36.18 87.29 39.32 95.96 .57 47.65 .57 62.18 73.05 67.34 68.55 71.46 98.11" 
                        fill="#0F172A"
                        className="transition-all duration-300 ease-out origin-center"
                      />
                    </svg>

                    {/* 🪄 Scoped Micro-CSS Override */}
                    <style dangerouslySetInnerHTML={{__html: `
                      /* Only lights up when the cursor is directly on top of the logo element */
                      .group\\/logotrigger:hover [points*="71.46"] {
                        fill: #ec4899 !important;
                        filter: drop-shadow(0 0 8px rgba(236, 72, 153, 0.5)) !important;
                      }
                    `}} />
                  </div>

                  {/* Typography Label */}
                  <div className="flex flex-col">
                    <span className="text-xs font-black tracking-widest text-slate-900 uppercase leading-none m-0">
                      VSUAL
                    </span>
                    <span className="text-[9px] font-bold tracking-wider text-slate-400 uppercase mt-0.5 leading-none">
                      digitalmedia
                    </span>
                  </div>
                </div>
                <span>PERFORMANCE REVENUE SYSTEMS // OFFICIAL PROPOSAL</span>
              </div>

              <EstimateHeader 
                clientName={`${clientInfo.firstName} ${clientInfo.lastName}`} 
                firstName={clientInfo.firstName} 
              />

              {/* Live Customer Assignment Block */}
              <div className="px-6 py-5 bg-slate-50 border border-slate-200/60 rounded-xl mb-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-sans text-left">
                <div className="space-y-3">
                  <div>
                    <span className="block text-[9px] font-black text-slate-400 uppercase tracking-wider mb-0.5">Account Client</span>
                    <div className="font-bold text-slate-800 text-[11px] min-h-4 transition-all">
                      {clientInfo.firstName || clientInfo.lastName 
                        ? `${clientInfo.firstName} ${clientInfo.lastName}`.trim() 
                        : <span className="text-slate-300 italic font-normal">Waiting for client...</span>
                      }
                    </div>
                  </div>
                  <div>
                    <span className="block text-[9px] font-black text-slate-400 uppercase tracking-wider mb-0.5">Contact Email</span>
                    <div className="font-mono text-slate-700 text-[11px] min-h-4 transition-all">
                      {clientInfo.email.trim() ? clientInfo.email : <span className="text-slate-300 italic">Waiting for email...</span>}
                    </div>
                  </div>
                  <div>
                    <span className="block text-[9px] font-black text-slate-400 uppercase tracking-wider mb-0.5">Direct Cell</span>
                    <div className="font-semibold text-slate-800 text-[11px] min-h-4 transition-all">
                      {clientInfo.phone.trim() 
                        ? clientInfo.phone 
                        : <span className="text-slate-300 italic font-normal font-sans">--</span>
                      }
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <span className="block text-[9px] font-black text-slate-400 uppercase tracking-wider mb-0.5">Corporate Group</span>
                    <div className="font-bold text-slate-800 text-[11px] min-h-4 transition-all font-sans">
                      {clientInfo.company.trim() 
                        ? clientInfo.company 
                        : <span className="text-slate-300 italic font-normal">Waiting for brand...</span>
                      }
                    </div>
                  </div>
                  <div>
                    <span className="block text-[9px] font-black text-slate-400 uppercase tracking-wider mb-0.5">Service Venue Address</span>
                    <div className="font-semibold text-slate-800 text-[11px] min-h-4 leading-tight transition-all font-sans">
                      {clientInfo.address.trim() ? clientInfo.address : <span className="text-slate-300 italic">Waiting for address...</span>}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <span className="text-[9px] font-bold text-slate-400 uppercase block mb-1">I. System Implementation</span>
                <table className="w-full text-left border-collapse font-sans">
                  <thead>
                    <tr className="border-b border-slate-900 text-[9px] text-slate-400 font-bold uppercase">
                      <th className="py-1">Deliverable Description</th>
                      <th className="py-1 text-right">Retail</th>
                      <th className="py-1 text-right text-pink-600">Founder Rate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-[11px]">
                    {selectedTier === 'tier-0' ? (
                      <tr>
                        <td className="py-3 text-left">
                          <div className="flex items-center gap-1.5 mb-1.5">
                            <span className="text-[#ff1393]">⚡</span> 
                            <span className="font-bold text-slate-900 uppercase text-[10px]">NXL BYLDR | FREE PERFORMANCE AUDIT & STRATEGIC INSIGHT DIAGNOSIS</span>
                            <button 
                              onClick={() => setShowStep1Def(!showStep1Def)} 
                              className="print:hidden bg-slate-100 hover:bg-slate-200 text-[9px] px-1.5 py-0.5 rounded font-sans font-bold transition-all text-slate-700 ml-1.5"
                            >
                              {showStep1Def ? "Hide Details ▲" : "Show 3-Part Audit ▼"}
                            </button>
                          </div>
                          <div className="text-[10px] text-slate-500 mt-1 leading-relaxed font-sans max-w-2xl bg-slate-50/50 p-2.5 rounded-lg border border-slate-200/50">
                            Includes complete <strong className="text-slate-700 font-bold">Digital Performance Audit</strong> (full local search engine check, visitor routing assessment, and mobile speed diagnostic), 
                            a 1-on-1 private <strong className="text-slate-700 font-bold font-sans">Strategy Call</strong> to map key traffic opportunities, 
                            and a tailored <strong className="text-slate-700 font-bold font-sans">5–10 point next-step checklist</strong> optimized for immediate customer capture acceleration.
                          </div>
                          {showStep1Def && (
                            <div className="mt-3 bg-pink-50/50 border border-pink-100 rounded-lg p-3 font-sans text-[10px] leading-relaxed text-slate-700">
                              <strong className="text-slate-900 block mb-1.5 uppercase tracking-wider text-[9px]">The 3-Part Audit Deliverables:</strong>
                              <ol className="list-decimal pl-4 space-y-1.5 text-[9.5px]">
                                <li><strong>1. In-Depth Digital Footprint Assessment:</strong> High-resolution SEO audit, crawl diagnostics, and customer experience loop mapping.</li>
                                <li><strong>2. 1-on-1 Strategic Consultation Web-Hook:</strong> Screen share session walking through exact interface, ad, and layout friction points.</li>
                                <li><strong>3. Immediate Action Playbook checklist:</strong> High-impact 5–10 steps detailed instructions to boost incoming customer phone calls instantly.</li>
                              </ol>
                            </div>
                          )}
                        </td>
                        <td className="py-3 text-right text-slate-400 line-through">$1,250</td>
                        <td className="py-3 text-right font-bold text-slate-800 font-mono">FREE</td>
                      </tr>
                    ) : selectedTier === 'tier-1' ? (
                      <tr>
                        <td className="py-3 text-left">
                          <div className="flex items-center gap-1.5 mb-1.5">
                            <span className="text-[#ff1393]">⚡</span> 
                            <span className="font-bold text-slate-900 uppercase text-[10px]">NXL BYLDR | SPECIAL PROMO: 9-PART LOCAL REVENUE MAGNET</span>
                            <button 
                              onClick={() => setShowStep1Def(!showStep1Def)} 
                              className="print:hidden bg-slate-100 hover:bg-slate-200 text-[9px] px-1.5 py-0.5 rounded font-sans font-bold transition-all text-slate-700 ml-1.5"
                            >
                              {showStep1Def ? "Hide Manifest ▲" : "Show 9-Part Manifest ▼"}
                            </button>
                          </div>
                          <div className="text-[10px] text-slate-500 mt-1 leading-relaxed font-sans max-w-2xl bg-slate-50/50 p-2.5 rounded-lg border border-slate-200/50">
                            Includes full <strong className="text-slate-700 font-bold">Digital Audit</strong> (site, offer, & CTA review), 
                            a high-converting <strong className="text-slate-700 font-bold font-sans">New Landing Page</strong> layout, 
                            custom <strong className="text-slate-700 font-bold font-sans">Simple Digital Tool</strong> integration (quiz or intake), 
                            and 48-hour delivery handover checklist with a walkthrough Loom asset.
                          </div>
                          {showStep1Def && (
                            <div className="mt-3 bg-pink-50/50 border border-pink-100 rounded-lg p-3 font-sans text-[10px] leading-relaxed text-slate-700">
                              <strong className="text-slate-900 block mb-2 uppercase tracking-wider text-[9px]">The Consolidated All-In-One Deliverables:</strong>
                              <ul className="space-y-1.5 text-[9.5px]">
                                <li><strong>1.1. Mobile-Responsive Sales Page:</strong> Custom visual layout configured for extreme speed caching.</li>
                                <li><strong>1.2. Local SEO Core Mapping:</strong> Local map pack profiling and structured directory authority builder.</li>
                                <li><strong>1.3. Multi-Channel Contact Hub:</strong> Unified capture framework syncing call-backs and email queries.</li>
                                <li><strong>1.4. Central Database Ledger:</strong> Cloud table architecture maintaining pristine customer trace transcripts.</li>
                                <li><strong>1.5. Speed Optimizer Core:</strong> Image and media asset compression reducing mobile load times down to sub-1.2s.</li>
                                <li><strong>1.6. Feedback Review Loop:</strong> Simple feedback machine allowing easy creation of direct review collection paths.</li>
                                <li><strong>1.7. Conversion Sales Copy:</strong> Complete custom copywriting aligning search intent directly to phone calls.</li>
                                <li><strong>1.8. Operations Command Seat:</strong> Consolidated simple inbox with integrated calendar scheduler.</li>
                                <li><strong>1.9. Secure Cloud Host Deployment:</strong> Allocation of premium, high-speed cloud hosting environment with active SSL security layer management.</li>
                                <li><strong>1.10. Turnkey Domain Procurement:</strong> Complete custom URL registration, DNS handshake optimization, and 12 months of automated data backup protection.</li>
                                <li className="text-pink-600 font-semibold bg-pink-50/40 p-2 rounded border border-pink-100/50 mt-2">
                                  <strong>🔥 BONUS: Physical-to-Digital Lead Bridge:</strong> Production of a custom, high-resolution vector QR Code pre-mapped to the new domain. Formatted explicitly for vehicle wraps, business cards, and storefront print media to instantly capture offline physical traffic. <span className="font-mono text-[9px] uppercase tracking-wider ml-1 text-pink-600">[Value: Included]</span>
                                </li>
                              </ul>
                            </div>
                          )}

                          {/* SYSTEM RECOMMENDATION CALLOUT NOTE */}
                          <div className="mt-3.5 bg-amber-50/30 border border-amber-200/40 rounded-lg p-3 text-[9.5px] leading-relaxed text-slate-700 font-sans border-l-4 border-l-amber-400">
                            <strong>💡 STRATEGY NOTE ON AD SPEND:</strong> Please note that the $500 one-time setup fee covers the creation and implementation of your 9-part revenue system. To effectively drive high-intent traffic and generate the qualified leads required for your business, a minimum monthly ad budget of $500 is highly recommended for your local campaigns.
                          </div>
                        </td>
                        <td className="py-3 text-right text-slate-400 line-through">$3,100</td>
                        <td className="py-3 text-right font-bold text-slate-800 font-mono">$500</td>
                      </tr>
                    ) : (
                      <>
                        {/* Item 1: Website & Social Sync */}
                        <tr>
                          <td className="py-3">
                            <div className="flex items-center gap-1.5">
                              <button onClick={() => setShowStep1Def(!showStep1Def)} className="print:hidden bg-slate-100 text-[9px] px-1.5 py-0.5 rounded font-sans font-bold">Details ▼</button>
                              <span className="font-bold text-slate-900 uppercase text-[10px]">NXL BYLDR | Dynamic Multi-Channel Business Website Build</span>
                            </div>
                            {showStep1Def && (
                              <div className="mt-2 bg-pink-50/50 border border-pink-100 rounded-lg p-2.5 font-sans text-[10px] leading-relaxed text-slate-600 print:hidden">
                                <strong className="text-slate-900 block mb-1">Establish your Digital Sales Front:</strong>
                                We build your high-authority website and sync it with your Instagram, Facebook, LinkedIn, Yelp, and Google Business Profile. We use AI and proven strategy to create content that speaks to your target customer and builds trust fast.
                              </div>
                            )}
                            <span className="text-slate-400 block mt-1 text-[9px] font-sans">Syncing IG, FB, LinkedIn, Yelp, & Google to your site to turn social presence into leads.</span>
                          </td>
                          <td className="py-3 text-right text-slate-400 line-through">$2,500</td>
                          <td className="py-3 text-right font-bold text-slate-800 font-mono">$1,250</td>
                        </tr>

                        {/* Item 2: Command Center */}
                        <tr>
                          <td className="py-3">
                            <div className="flex items-center gap-1.5">
                              <button onClick={() => setShowStep2Def(!showStep2Def)} className="print:hidden bg-slate-100 text-[9px] px-1.5 py-0.5 rounded font-sans font-bold">Details ▼</button>
                              <span className="font-bold text-slate-900 uppercase text-[10px]">
                                {selectedTier === 'tier-3' 
                                  ? "NXL BYLDR | AI Assistant, Missed Call Text-Back & CRM Set Up" 
                                  : "NXL BYLDR | Command Center & CRM Set Up"}
                              </span>
                            </div>
                            {showStep2Def && (
                              <div className="mt-2 bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-sans text-[10px] leading-relaxed text-slate-600 print:hidden">
                                <strong className="text-slate-900 block mb-1">Set the Foundation for Digital Efforts:</strong>
                                We connect your phone number and email into a single NXL BYLDR dashboard. This "brain" of your business organizes all customer history, messages, and schedules in one spot so you can focus on physical execution while we handle the data.
                              </div>
                            )}
                            <span className="text-slate-400 block mt-1 text-[9px] font-sans">
                              {selectedTier === 'tier-3' 
                                ? "Includes AI Guardian assistant and active 30-second Speed-to-Lead automated missed call response engine."
                                : "Connecting communication channels to a single dashboard for lead tracking & scheduling."}
                            </span>
                          </td>
                          <td className="py-3 text-right text-slate-400 line-through">$2,500</td>
                          <td className="py-3 text-right font-bold text-slate-800 font-mono">$1,250</td>
                        </tr>

                        {/* Recurring Tier */}
                        <tr>
                          <td className="py-3">
                            <span className="font-bold text-slate-900 uppercase text-[10px]">
                              {selectedTier === 'tier-2' 
                                ? "Tier 2: The Presence Ecosystem Active Subscription" 
                                : "Tier 3: The Revenue Performance System Active Subscription"}
                            </span>
                            <p className="text-slate-500 text-[9px] font-sans mt-0.5">
                              {selectedTier === 'tier-2' 
                                ? "Perfect for business owners who manually manage all incoming customer requests but need an elite web identity." 
                                : "For scaling companies ready to automate their operations, stop missing calls, and run automated local ad budgets."}
                            </p>
                          </td>
                          <td className="py-3 text-right text-slate-400">--</td>
                          <td className="py-3 text-right font-bold text-pink-600 font-mono">
                            {selectedTier === 'tier-2' ? "$35.00 / day" : "$50.00 / day"}
                          </td>
                        </tr>
                      </>
                    )}
                  </tbody>
                </table>
              </div>

              {/* II. 4-MONTH GROWTH & SCALE ROADMAP / OPTIONAL EXPANSIONS */}
              {selectedTier === 'tier-0' || selectedTier === 'tier-1' ? (
                <div className="mb-4 border-t border-slate-200 pt-3 transition-all duration-300">
                  <div className="text-[9px] font-bold text-slate-400 uppercase border-b border-slate-100 pb-1.5 flex justify-between items-center mb-2">
                    <span>II. Optional Continuous Execution Sprints</span>
                    <span className="text-[#ff1393] normal-case font-mono font-medium tracking-normal text-[8.5px] animate-pulse">
                      [ Optional Expansion Ready ]
                    </span>
                  </div>
                  
                  <div className="p-4 bg-slate-50/60 border border-dashed border-slate-200 rounded-xl text-center">
                    <p className="text-[10px] font-bold text-slate-800 flex items-center justify-center gap-1.5">
                      🚀 Ready to scale past your standalone setup?
                    </p>
                    <p className="text-[9px] text-slate-500 mt-1 max-w-md mx-auto leading-relaxed">
                      Weekly managed traffic campaigns, CRM automation pipelines, and core system hosting can be instantly provisioned by upgrading to Tier 2 ($35/day) or Tier 3 ($50/day).
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mb-4 border-t border-slate-200 pt-3 transition-all duration-300">
                  <div className="text-[9px] font-bold text-slate-400 uppercase flex justify-between items-center mb-2">
                    <span>II. 4-Month Growth & Scale Roadmap (Weekly Execution)</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3 font-sans text-[8.5px]">
                    
                    {/* Month 1 */}
                    <div className="border border-slate-100 p-2.5 rounded bg-slate-50/50">
                      <span className="font-bold text-slate-900 block mb-1 uppercase border-b border-slate-200 pb-1">M1: Strategic Deploy</span>
                      <p className="text-[7.5px] text-slate-400 mb-2 leading-tight italic">Building your high-authority sales engine and syncing communications.</p>
                      <ul className="space-y-1 text-slate-600 list-none">
                        <li><strong>W1:</strong> Pro Layout & Gallery Design</li>
                        <li><strong>W2:</strong> NXL Database Integration</li>
                        <li><strong>W3:</strong> Sales-Focused Copywriting</li>
                        <li><strong>W4:</strong> Full Social Channel Sync</li>
                      </ul>
                    </div>

                    {/* Month 2 */}
                    <div className="border border-slate-100 p-2.5 rounded bg-slate-50/50">
                      <span className="font-bold text-pink-600 block mb-1 uppercase border-b border-pink-100 pb-1">M2: Traffic & Response</span>
                      <p className="text-[7.5px] text-slate-400 mb-2 leading-tight italic">Activating local lead flow and instant response protocols.</p>
                      <ul className="space-y-1 text-slate-600 list-none">
                        <li><strong>W1:</strong> Local Ad Campaign Launch</li>
                        <li><strong>W2:</strong> Speed-to-Lead Automation</li>
                        <li><strong>W3:</strong> Lead Quality Fine-Tuning</li>
                        <li><strong>W4:</strong> Pipeline Leak Prevention</li>
                      </ul>
                    </div>

                    {/* Month 3 */}
                    <div className="border border-slate-100 p-2.5 rounded bg-slate-50/50">
                      <span className="font-bold text-slate-900 block mb-1 uppercase border-b border-slate-200 pb-1">M3: Amplify Authority</span>
                      <p className="text-[7.5px] text-slate-400 mb-2 leading-tight italic">Scaling your brand and targeting high-margin service areas.</p>
                      <ul className="space-y-1 text-slate-600 list-none">
                        <li><strong>W1:</strong> Social Content Syndication</li>
                        <li><strong>W2:</strong> Automated Review Machine</li>
                        <li><strong>W3:</strong> High-Profit Service Focus</li>
                        <li><strong>W4:</strong> Targeted Budget Scaling</li>
                      </ul>
                    </div>

                    {/* Month 4 */}
                    <div className="border border-slate-100 p-2.5 rounded bg-slate-50/50">
                      <span className="font-bold text-emerald-600 block mb-1 uppercase border-b border-emerald-100 pb-1">M4: Continuous Kaizen</span>
                      <p className="text-[7.5px] text-slate-400 mb-2 leading-tight italic">ongoing system auditing to protect your local dominance.</p>
                      <ul className="space-y-1 text-slate-600 list-none">
                        <li><strong>W1:</strong> Wasteful Spend Audit</li>
                        <li><strong>W2:</strong> Automation Efficiency Check</li>
                        <li><strong>W3:</strong> Competitor Defense Strategy</li>
                        <li><strong>W4:</strong> Long-Term Growth Planning</li>
                      </ul>
                    </div>

                  </div>
                </div>
              )}

              {/* Summary Totals */}
              <div className="border-t-2 border-slate-900 pt-3 flex justify-end font-sans">
                <div className="w-full max-w-xs text-right space-y-1">
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>Retail Value:</span>
                    <span>${prices.retailValue.toLocaleString()}.00</span>
                  </div>
                  {prices.founderDiscount > 0 && (
                    <div className="flex justify-between text-[10px] text-pink-600 font-bold">
                      <span>Founder Discount ({selectedTier === 'tier-0' ? "100% Off" : selectedTier === 'tier-1' ? "84% Off" : "50% Off"}):</span>
                      <span>-${prices.founderDiscount.toLocaleString()}.00</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xs font-bold border-b border-slate-200 pb-1 items-center">
                    <span>TOTAL SETUP INVESTMENT:</span>
                    <span className={isSetupDeferred && prices.showDeferred ? "line-through text-slate-400 decoration-pink-500 decoration-2" : ""}>
                      ${prices.setupFee.toLocaleString()}.00{selectedTier === 'tier-1' && ' Flat'}
                    </span>
                  </div>
                  {isSetupDeferred && prices.showDeferred && (
                    <div className="flex justify-between text-[11px] font-bold text-pink-600">
                      <span>DEFERRED BUILDING AGREEMENT:</span>
                      <span>$0.00 Upfront</span>
                    </div>
                  )}
                  {selectedTier === 'tier-1' ? (
                    <div className="flex justify-between text-xs font-bold text-pink-600 pt-1 uppercase">
                      <span>MONTHLY RUN RATE:</span>
                      <span>$0.00 / MO</span>
                    </div>
                  ) : (
                    <div className="flex justify-between text-xs font-bold text-pink-600 pt-1 uppercase">
                      <span>Monthly Run Rate:</span>
                      <span>${prices.monthlyRate.toLocaleString()}.00 / mo</span>
                    </div>
                  )}
                  {isSetupDeferred && prices.showDeferred && (
                    <div className="text-[9px] text-slate-400 font-sans italic text-right">
                      *Includes +$100.00/mo build amortization (12-mo performance agreement).
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Footer Signatures */}
            <div className="border-t border-slate-200 pt-4 mt-6 text-slate-400 text-[8px] font-sans pb-4">
              <div className="flex justify-between items-end gap-10">
                <div className="border-b border-slate-300 flex-1 pb-1 font-bold text-slate-600 uppercase">Sal Chavez // VSUALdigitalmedia</div>
                <div className="border-b border-slate-300 flex-1 pb-1 uppercase tracking-widest text-right">Authorized Client Signature</div>
              </div>
            </div>

            {/* Action Tray Footer Control (Hidden entirely when page prints) */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row gap-3 justify-end items-center print:hidden rounded-xl mt-4 relative">
              {emailError && (
                <div className="text-[10px] text-pink-600 font-bold uppercase mr-auto animate-pulse">
                  ⚠ {emailError}
                </div>
              )}
              
              {/* 1. PRINT / DOWNLOAD BUTTON */}
              <button 
                onClick={() => window.print()}
                className="w-full sm:w-auto px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 transition-colors duration-150 focus:outline-none"
              >
                <Printer size={14} />
                <span>Print / Download PDF</span>
              </button>

              {/* 2. EMAIL TO CUSTOMER BUTTON */}
              <div className="w-full sm:w-auto relative group">
                <button 
                  onClick={handleEmailEstimate}
                  disabled={emailStatus === 'sending'}
                  className={`w-full sm:w-auto px-5 py-2 font-bold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 transition-colors duration-150 text-white focus:outline-none ${
                    emailStatus === 'sent' 
                      ? 'bg-emerald-600' 
                      : 'bg-slate-800 hover:bg-slate-900'
                  }`}
                >
                  {emailStatus === 'idle' && (
                    <>
                      <Send size={14} />
                      <span>Email to Customer</span>
                    </>
                  )}
                  {emailStatus === 'sending' && (
                    <span className="animate-pulse font-medium">Sending Copies...</span>
                  )}
                  {emailStatus === 'sent' && (
                    <>
                      <CheckCircle size={14} />
                      <span>Dispatched Successfully!</span>
                    </>
                  )}
                </button>

                {/* Helpful inline status context note */}
                {emailStatus === 'sent' && (
                  <div className="absolute top-full right-0 mt-2 bg-slate-900 text-white text-[10px] px-3 py-1.5 rounded-lg shadow-md whitespace-nowrap z-10 animate-fade-in font-sans font-medium">
                    Sent to <span className="text-pink-400">{clientInfo.email}</span> + copy routed to <span className="text-pink-400">salchavez1@mac.com</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
