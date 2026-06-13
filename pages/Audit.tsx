import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface AuditPoint {
  num: string;
  title: string;
  solution: string;
  costOfDelay: string;
  benefit: string;
}

interface Section {
  title: string;
  points: AuditPoint[];
}

const AUDIT_BLOB_TEXT = `===================================================================
      THE NXLBYLDR SYSTEM DIAGNOSTIC AUDIT — 20-POINT BLUEPRINT
      The Full 20-Point Operational Protocol: No Blind Spots
      Official Systems Edition — Free System Download
===================================================================

───────────────────────────────────────────────────────────────────
[ SECTION 1: TRAFFIC & LEAK PROTECTION ]
───────────────────────────────────────────────────────────────────
POINT 01 // THE MISSED-CALL BLEED OUT
• Our Strategic Solution: Service business owners lose over 60% of incoming customer requests simply by being out in the field. We deploy automatic text-back routines that engage missed calls in under 5 seconds.
• The Cost of Delay: If you wait, hurried customers will click the very next link on Google, handing your local competitor a job that should have belonged to your crew.
• What's In It For You: Total capture security. Your phone locks down opportunities even while you are actively working on a job site.

POINT 02 // ATTIC VENTILATION & PERFORMANCE SLOWDOWN
• Our Strategic Solution: Traditional template sites load sluggishly on modern mobile devices. We hand-craft custom frameworks engineered to clear Google speed metrics instantly.
• The Cost of Delay: A slow-loading image gallery causes impatient local traffic to bounce away before they ever see your craftsmanship.
• What's In It For You: Near-zero mobile latency, keeping premium prospects engaged on your page.

POINT 03 // THE ANONYMOUS SUB-CONTRACTOR GAP
• Our Strategic Solution: Use your digital footprint to establish immediate localized authority. We display custom project photo posting frameworks that highlight your direct local operation.
• The Cost of Delay: Failing to display real, verifiable job site progression leaves your brand looking generic and untrustworthy.
• What's In It For You: Absolute transparency that positions you as the premier choice in your market sector.

───────────────────────────────────────────────────────────────────
[ SECTION 2: ADVERTISING INFRASTRUCTURE & REVENUE WASTAGE ]
───────────────────────────────────────────────────────────────────
POINT 04 // THE "RENTING CLICKS" INEFFICIENCY
• Our Strategic Solution: Most companies spend endlessly on local ads without building independent organic authority. We run precision PPC campaigns mapped directly to custom-coded high-conversion landers.
• The Cost of Delay: If you stop spending on ads, your lead flow immediately dies because you haven't built long-term asset equity.
• What's In It For You: Lower client acquisition costs over time as your custom site framework climbs the local map pack.

POINT 05 // THE OVER-BROAD RADIUS TRAP
• Our Strategic Solution: Standard agency ad packages blast your budget out to a massive 50-mile radius, generating leads too far away to service profitably. We use hyper-targeted zip code geofencing.
• The Cost of Delay: You waste thousands of dollars paying for ad clicks from low-margin "tire-kickers" or distant travel zones.
• What's In It For You: Your ad budget is laser-focused exclusively on your highest-profit neighborhoods and local trade hubs.

POINT 06 // ATTIC-AIRFLOW SUFFOCATION (THE NO-SEARCH INTENT BLINDSPOT)
• Our Strategic Solution: Running generic interruption ads on social media often captures people who aren't ready to buy. We link your pipeline directly into real-time Google Search intent.
• The Cost of Delay: You spend valuable field hours chasing unqualified form fills that never answer your follow-up phone calls.
• What's In It For You: Your sales team only deals with business owners actively searching for immediate local service deployments.

POINT 07 // MISSING CLICK-ATTRIBUTION LAYERS
• Our Strategic Solution: We configure secure tracking layers and server-side conversion pixels right into your domain stack.
• The Cost of Delay: You fly blind, guessing which marketing channels are making you money and which are eating your cash flow.
• What's In It For You: A transparent, data-driven look at exactly where every single lead and dollar originated.

───────────────────────────────────────────────────────────────────
[ SECTION 3: SYSTEM CONVERSION PSYCHOLOGY ]
───────────────────────────────────────────────────────────────────
POINT 08 // THE "JARGON OVERLOAD" CONFUSION
• Our Strategic Solution: Standard websites copy-paste weak, boring, technical descriptions that look identical to every competitor. We rewrite your copy into direct, pain-point-based brand messaging.
• The Cost of Delay: Prospects get confused, lose interest within 3 seconds, and hit back to find an easier-to-understand provider.
• What's In It For You: Plain-English clarity that positions you as the definitive local market leader.

POINT 09 // CURB APPEAL DESTRUCTION (POOR CALL-TO-ACTION POSITIONING)
• Our Strategic Solution: Burying your phone number or forcing users to fill out complex, 10-field quote requests kills conversions. We place clear, high-contrast action prompts across all mobile viewpoints.
• The Cost of Delay: You lose up to 40% of potential inbound clicks simply because your site layout makes it difficult to hire you.
• What's In It For You: Seamless, low-friction entry routes that encourage prospective buyers to immediately lock down a phone consult.

POINT 10 // THE ACCIDENT PROTOCOL BLINDSPOT (ZERO SOCIAL PROOF)
• Our Strategic Solution: Relying on simple star icons without showcasing deep, contextual client transformations. We embed interactive before/after asset matrices and raw, verified project journals.
• The Cost of Delay: Skeptical buyers default to choosing the absolute lowest price bid because you haven't proved premium value.
• What's In It For You: Elite-tier authority that naturally commands premium, high-margin contract prices.

───────────────────────────────────────────────────────────────────
[ SECTION 4: AUTOMATED OPERATIONS & REPUTATION LOOPS ]
───────────────────────────────────────────────────────────────────
POINT 11 // AFTER-HOURS CAPTURE SHUTDOWN
• Our Strategic Solution: High-value customers frequently search for services late at night after long workdays. We deploy 24/7 web assistants that log, qualify, and answer pricing inquiries completely off the clock.
• The Cost of Delay: Your business functionally vanishes at 5 PM, forfeiting premium off-hours market share to automated setups.
• What's In It For You: A pipeline that fills while you sleep, keeping your business fully booked without manual administrative overhead.

POINT 12 // MANUAL REVIEW CHASING
• Our Strategic Solution: Forgetting or avoiding calling past clients to request reviews leaves money on the table. We establish automated review collection loops triggered the moment a project status shifts to "Job Won."
• The Cost of Delay: Your business remains buried beneath competitors on local maps who actively build high-volume 5-star validation.
• What's In It For You: Hands-free, continuous Google Maps authority scaling up without you having to lift a finger.

POINT 13 // UNIFIED DASHBOARD FRAGMENTATION
• Our Strategic Solution: Checking text messages, Yelp, Facebook, Instagram, and emails separately leads to dropped leads. We bridge all local interactions into a single, unified command workspace.
• The Cost of Delay: Missed notifications cause communication delays, destroying your response speed and alienating buyers.
• What's In It For You: A pristine customer interaction log completely accessible right from your smartphone.

POINT 14 // LEAKY CRM SPREADSHEETS
• Our Strategic Solution: Storing past customer data on loose whiteboards, paper notebooks, or messy digital spreadsheets. We lock your customer profiles into an automated central data ledger.
• The Cost of Delay: You completely miss out on seasonal repeat work, referral opportunities, and lifetime customer value optimization.
• What's In It For You: Absolute system control, transforming old contact lists into an active, re-marketable business asset.

───────────────────────────────────────────────────────────────────
[ SECTION 5: COMPLIANCE, SECURITY, & CONTINUOUS GROWTH ]
───────────────────────────────────────────────────────────────────
POINT 15 // THE "LEASING ASSETS" TRAP
• Our Strategic Solution: Many marketing groups tie your brand to proprietary platforms, meaning if you cancel, you lose everything. We provide complete structural ownership and raw site file access.
• The Cost of Delay: You remain trapped paying endless agency rental retainers just to keep your online storefront active.
• What's In It For You: Long-term digital business equity that significantly upgrades the overall valuation of your target company.

POINT 16 // THE GHOSTING PHASE (ZERO PROGRESS TRACKING)
• Our Strategic Solution: Launching a digital asset and letting it sit completely stagnant without ongoing optimization checks. We run structured, monthly multi-point system health updates.
• The Cost of Delay: Search engine algorithms shift, slowing down your organic growth metrics and letting competitors slip ahead.
• What's In It For You: A platform that stays fast, secure, and fully aligned with modern search performance standards.

POINT 17 // EXCLUSIVE PRINT-READY GAP
• Our Strategic Solution: Most web platforms ignore your real-world offline visibility footprint. We build high-resolution vector QR frameworks pre-mapped directly into your lead systems for placement on field vehicles and collateral.
• The Cost of Delay: You miss out on capturing easy, high-intent local neighborhood traffic walking past your live deployment sites.
• What's In It For You: A physical-to-digital lead generation bridge that extracts value from your local presence on the ground.

POINT 18 // THE "VERBAL PROTOCOL" SURFACE OVERLAP
• Our Strategic Solution: Collecting data through unformatted contact boxes without vetting budget expectations. We integrate clear interactive diagnostics that prompt users to declare their project scope upfront.
• The Cost of Delay: Your team spends valuable office hours filtering out ultra-low-budget bids or out-of-scope inquiries.
• What's In It For You: A self-cleaning system infrastructure that only presents high-priority, high-margin opportunities.

POINT 19 // SUB-OPTIMAL OVERHEAD MARGINS
• Our Strategic Solution: Hiring full-time in-house marketers or admin assistants to manage standard data booking tasks. We automate your scheduling flow with custom appointment triggers.
• The Cost of Delay: Your profit margins get eaten up by massive, unnecessary administrative employee payroll burdens.
• What's In It For You: High-velocity business output maintained cleanly through highly scalable operational software.

POINT 20 // THE STATIC TIMELINE RECOGNITION
• Our Strategic Solution: Failing to benchmark your historical traffic baseline before making optimizations. We measure and display clear, normalized growth timelines across all active sectors.
• The Cost of Delay: You have no clear visibility on your real system ROI, preventing you from aggressively scaling your market share.
• What's In It For You: Complete clarity over your company's growth timeline, transforming digital infrastructure into a predictable operational revenue engine.

===================================================================
 This checklist audit guide is provided free of charge by NXLBYLDR.
 Print it. Evaluate your active layout. Hold your systems accountable.
 For strategic deployment access: https://visualdigitalmedia.com
===================================================================`;

const UNLOCKED_SECTIONS: Section[] = [
  {
    title: "SECTION 1: TRAFFIC & LEAK PROTECTION",
    points: [
      {
        num: "POINT 01",
        title: "THE MISSED-CALL BLEED OUT",
        solution: "Service business owners lose over 60% of incoming customer requests simply by being out in the field. We deploy automatic text-back routines that engage missed calls in under 5 seconds.",
        costOfDelay: "If you wait, hurried customers will click the very next link on Google, handing your local competitor a job that should have belonged to your crew.",
        benefit: "Total capture security. Your phone locks down opportunities even while you are actively working on a job site."
      },
      {
        num: "POINT 02",
        title: "ATTIC VENTILATION & PERFORMANCE SLOWDOWN",
        solution: "Traditional template sites load sluggishly on modern mobile devices. We hand-craft custom frameworks engineered to clear Google speed metrics instantly.",
        costOfDelay: "A slow-loading image gallery causes impatient local traffic to bounce away before they ever see your craftsmanship.",
        benefit: "Near-zero mobile latency, keeping premium prospects engaged on your page."
      },
      {
        num: "POINT 03",
        title: "THE ANONYMOUS SUB-CONTRACTOR GAP",
        solution: "Use your digital footprint to establish immediate localized authority. We display custom project photo posting frameworks that highlight your direct local operation.",
        costOfDelay: "Failing to display real, verifiable job site progression leaves your brand looking generic and untrustworthy.",
        benefit: "Absolute transparency that positions you as the premier choice in your market sector."
      }
    ]
  },
  {
    title: "SECTION 2: ADVERTISING INFRASTRUCTURE & REVENUE WASTAGE",
    points: [
      {
        num: "POINT 04",
        title: "THE \"RENTING CLICKS\" INEFFICIENCY",
        solution: "Most companies spend endlessly on local ads without building independent organic authority. We run precision PPC campaigns mapped directly to custom-coded high-conversion landers.",
        costOfDelay: "If you stop spending on ads, your lead flow immediately dies because you haven't built long-term asset equity.",
        benefit: "Lower client acquisition costs over time as your custom site framework climbs the local map pack."
      },
      {
        num: "POINT 05",
        title: "THE OVER-BROAD RADIUS TRAP",
        solution: "Standard agency ad packages blast your budget out to a massive 50-mile radius, generating leads too far away to service profitably. We use hyper-targeted zip code geofencing.",
        costOfDelay: "You waste thousands of dollars paying for ad clicks from low-margin \"tire-kickers\" or distant travel zones.",
        benefit: "Your ad budget is laser-focused exclusively on your highest-profit neighborhoods and local trade hubs."
      },
      {
        num: "POINT 06",
        title: "ATTIC-AIRFLOW SUFFOCATION (THE NO-SEARCH INTENT BLINDSPOT)",
        solution: "Running generic interruption ads on social media often captures people who aren't ready to buy. We link your pipeline directly into real-time Google Search intent.",
        costOfDelay: "You spend valuable field hours chasing unqualified form fills that never answer your follow-up phone calls.",
        benefit: "Your sales team only deals with business owners actively searching for immediate local service deployments."
      },
      {
        num: "POINT 07",
        title: "MISSING CLICK-ATTRIBUTION LAYERS",
        solution: "We configure secure tracking layers and server-side conversion pixels right into your domain stack.",
        costOfDelay: "You fly blind, guessing which marketing channels are making you money and which are eating your cash flow.",
        benefit: "A transparent, data-driven look at exactly where every single lead and dollar originated."
      }
    ]
  },
  {
    title: "SECTION 3: SYSTEM CONVERSION PSYCHOLOGY",
    points: [
      {
        num: "POINT 08",
        title: "THE \"JARGON OVERLOAD\" CONFUSION",
        solution: "Standard websites copy-paste weak, boring, technical descriptions that look identical to every competitor. We rewrite your copy into direct, pain-point-based brand messaging.",
        costOfDelay: "Prospects get confused, lose interest within 3 seconds, and hit back to find an easier-to-understand provider.",
        benefit: "Plain-English clarity that positions you as the definitive local market leader."
      },
      {
        num: "POINT 09",
        title: "CURB APPEAL DESTRUCTION (POOR CALL-TO-ACTION POSITIONING)",
        solution: "Burying your phone number or forcing users to fill out complex, 10-field quote requests kills conversions. We place clear, high-contrast action prompts across all mobile viewpoints.",
        costOfDelay: "You lose up to 40% of potential inbound clicks simply because your site layout makes it difficult to hire you.",
        benefit: "Seamless, low-friction entry routes that encourage prospective buyers to immediately lock down a phone consult."
      },
      {
        num: "POINT 10",
        title: "THE ACCIDENT PROTOCOL BLINDSPOT (ZERO SOCIAL PROOF)",
        solution: "Relying on simple star icons without showcasing deep, contextual client transformations. We embed interactive before/after asset matrices and raw, verified project journals.",
        costOfDelay: "Skeptical buyers default to choosing the absolute lowest price bid because you haven't proved premium value.",
        benefit: "Elite-tier authority that naturally commands premium, high-margin contract prices."
      }
    ]
  },
  {
    title: "SECTION 4: AUTOMATED OPERATIONS & REPUTATION LOOPS",
    points: [
      {
        num: "POINT 11",
        title: "AFTER-HOURS CAPTURE SHUTDOWN",
        solution: "High-value customers frequently search for services late at night after long workdays. We deploy 24/7 web assistants that log, qualify, and answer pricing inquiries completely off the clock.",
        costOfDelay: "Your business functionally vanishes at 5 PM, forfeiting premium off-hours market share to automated setups.",
        benefit: "A pipeline that fills while you sleep, keeping your business fully booked without manual administrative overhead."
      },
      {
        num: "POINT 12",
        title: "MANUAL REVIEW CHASING",
        solution: "Forgetting or avoiding calling past clients to request reviews leaves money on the table. We establish automated review collection loops triggered the moment a project status shifts to \"Job Won.\"",
        costOfDelay: "Your business remains buried beneath competitors on local maps who actively build high-volume 5-star validation.",
        benefit: "Hands-free, continuous Google Maps authority scaling up without you having to lift a finger."
      },
      {
        num: "POINT 13",
        title: "UNIFIED DASHBOARD FRAGMENTATION",
        solution: "Checking text messages, Yelp, Facebook, Instagram, and emails separately leads to dropped leads. We bridge all local interactions into a single, unified command workspace.",
        costOfDelay: "Missed notifications cause communication delays, destroying your response speed and alienating buyers.",
        benefit: "A pristine customer interaction log completely accessible right from your smartphone."
      },
      {
        num: "POINT 14",
        title: "LEAKY CRM SPREADSHEETS",
        solution: "Storing past customer data on loose whiteboards, paper notebooks, or messy digital spreadsheets. We lock your customer profiles into an automated central data ledger.",
        costOfDelay: "You completely miss out on seasonal repeat work, referral opportunities, and lifetime customer value optimization.",
        benefit: "Absolute system control, transforming old contact lists into an active, re-marketable business asset."
      }
    ]
  },
  {
    title: "SECTION 5: COMPLIANCE, SECURITY, & CONTINUOUS GROWTH",
    points: [
      {
        num: "POINT 15",
        title: "THE \"LEASING ASSETS\" TRAP",
        solution: "Many marketing groups tie your brand to proprietary platforms, meaning if you cancel, you lose everything. We provide complete structural ownership and raw site file access.",
        costOfDelay: "You remain trapped paying endless agency rental retainers just to keep your online storefront active.",
        benefit: "Long-term digital business equity that significantly upgrades the overall valuation of your target company."
      },
      {
        num: "POINT 16",
        title: "THE GHOSTING PHASE (ZERO PROGRESS TRACKING)",
        solution: "Launching a digital asset and letting it sit completely stagnant without ongoing optimization checks. We run structured, monthly multi-point system health updates.",
        costOfDelay: "Search engine algorithms shift, slowing down your organic growth metrics and letting competitors slip ahead.",
        benefit: "A platform that stays fast, secure, and fully aligned with modern search performance standards."
      },
      {
        num: "POINT 17",
        title: "EXCLUSIVE PRINT-READY GAP",
        solution: "Most web platforms ignore your real-world offline visibility footprint. We build high-resolution vector QR frameworks pre-mapped directly into your lead systems for placement on field vehicles and collateral.",
        costOfDelay: "You miss out on capturing easy, high-intent local neighborhood traffic walking past your live deployment sites.",
        benefit: "A physical-to-digital lead generation bridge that extracts value from your local presence on the ground."
      },
      {
        num: "POINT 18",
        title: "THE \"VERBAL PROTOCOL\" SURFACE OVERLAP",
        solution: "Collecting data through unformatted contact boxes without vetting budget expectations. We integrate clear interactive diagnostics that prompt users to declare their project scope upfront.",
        costOfDelay: "Your team spends valuable office hours filtering out ultra-low-budget bids or out-of-scope inquiries.",
        benefit: "A self-cleaning system infrastructure that only presents high-priority, high-margin opportunities."
      },
      {
        num: "POINT 19",
        title: "SUB-OPTIMAL OVERHEAD MARGINS",
        solution: "Hiring full-time in-house marketers or admin assistants to manage standard data booking tasks. We automate your scheduling flow with custom appointment triggers.",
        costOfDelay: "Your profit margins get eaten up by massive, unnecessary administrative employee payroll burdens.",
        benefit: "High-velocity business output maintained cleanly through highly scalable operational software."
      },
      {
        num: "POINT 20",
        title: "THE STATIC TIMELINE RECOGNITION",
        solution: "Failing to benchmark your historical traffic baseline before making optimizations. We measure and display clear, normalized growth timelines across all active sectors.",
        costOfDelay: "You have no clear visibility on your real system ROI, preventing you from aggressively scaling your market share.",
        benefit: "Complete clarity over your company's growth timeline, transforming digital infrastructure into a predictable operational revenue engine."
      }
    ]
  }
];

export default function Audit() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    runAudit: false,
    websiteUrl: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Triggering modern on-the-fly blob generation download
  const triggerDownload = () => {
    const blob = new Blob([AUDIT_BLOB_TEXT], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'NXLBYLDR_20_POINT_DIAGNOSTIC_AUDIT.txt';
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
      triggerDownload(); // Auto-download file title directly on submission
    }, 1500);
  };

  return (
    <div id="audit-landing-root" className="relative min-h-screen bg-[#F9F9FB] text-slate-800 selection:bg-[#FF1493] selection:text-white pt-24 pb-20 overflow-hidden font-sans">
      {/* Premium subtle hot pink radial background glow elements */}
      <div id="glow-element-top" className="absolute top-1/4 left-1/4 -translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#FF1493]/5 rounded-full blur-[120px] pointer-events-none z-0" />
      <div id="glow-element-bottom" className="absolute bottom-1/4 right-1/4 translate-y-1/2 translate-x-1/2 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none z-0" />

      <div id="audit-main-content" className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 mt-4 md:mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Panel: Protocol Reveal Window */}
          <div className="lg:col-span-7 space-y-10">
            {/* Unified Business Header Section */}
            <motion.div 
              id="audit-hero-header"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <div className="inline-flex items-center gap-2 bg-slate-200/60 border border-slate-300/80 px-3.5 py-1.5 rounded-full backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF1493] animate-pulse"></span>
                <span className="text-[10px] font-mono tracking-widest uppercase text-slate-700 font-bold">20-Point Operational Protocol</span>
              </div>
              
              <h1 id="audit-title-text" className="text-4xl sm:text-5xl font-display font-black tracking-tight text-[#111111] uppercase leading-none">
                THE NXLBYLDR <span className="text-[#FF1493]">SYSTEM DIAGNOSTIC AUDIT</span>
              </h1>
              
              <h2 id="audit-subheadline" className="text-lg sm:text-xl font-bold font-display text-[#111111] tracking-wide border-l-2 border-[#FF1493] pl-4 leading-snug">
                The 20 Operational Blindspots Costing Growth-Minded Business Owners Premium High-Ticket Contracts.
              </h2>
              
              <p id="audit-hero-paragraph" className="text-sm text-[#333333] leading-relaxed max-w-2xl">
                Don't let leaky digital infrastructure bleed your revenue. Access our complete 20-point conversion protocol used to build high-performance, industry-leading trade websites.
              </p>
            </motion.div>

            {/* Teaser Protocol Window Panel / Live Reveal Grid */}
            <motion.div 
              id="protocols-teaser-container"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-6"
            >
              <div className="border border-slate-200 bg-[#F4F4F6] rounded-2xl p-6 md:p-8 space-y-8 shadow-sm">
                
                {/* Protocol Header Section */}
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <h3 className="font-display font-black tracking-wider uppercase text-xs text-slate-800">
                    {isSubmitted ? "THE COMPLETE 20-POINT DIAGNOSTIC SYSTEM" : "PROTOCOLS 01 - 03 (UNLOCKED PREVIEW)"}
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
                  {UNLOCKED_SECTIONS[0].points.map((pt, i) => (
                    <div key={i} className="group transition-all duration-300">
                      <span className="block font-mono text-[#FF1493] text-xs font-bold tracking-wider mb-1.5">
                        • {pt.num} // {pt.title}
                      </span>
                      <div className="space-y-2 text-xs text-[#333333] pl-3.5 border-l border-slate-300/60 ml-1">
                        <p className="leading-relaxed"><strong className="text-[#111111] font-bold">Our Strategic Solution:</strong> {pt.solution}</p>
                        <p className="leading-relaxed text-slate-600"><strong className="text-[#111111] font-semibold">The Cost of Delay:</strong> {pt.costOfDelay}</p>
                        <p className="leading-relaxed text-slate-600"><strong className="text-[#111111] font-semibold">What's In It For You:</strong> {pt.benefit}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Conditional Animated Magic Viewport Reveal for Points 4 through 20 */}
                <AnimatePresence initial={false}>
                  {!isSubmitted ? (
                    /* LOCKED CONTAINER BOX PANEL (Before Submission) */
                    <motion.div
                      key="locked-preview-panel"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="relative mt-2 pt-6 border-t border-slate-200 overflow-hidden rounded-xl bg-slate-200/40 p-5 border border-dashed border-slate-400/80 text-center space-y-4">
                        <div className="absolute top-0 left-0 w-full h-1.5 bg-stripes bg-yellow-500/10"></div>
                        <div className="inline-flex items-center justify-center gap-2 px-3 py-1 bg-[#FF1493]/10 border border-[#FF1493]/20 text-[#FF1493] rounded-full text-[10px] font-mono font-bold tracking-widest uppercase">
                          [ 🔒 COMPLETE AUDIT SYSTEM LOCKED ]
                        </div>
                        <h4 className="text-sm font-sans font-black text-slate-800 uppercase tracking-wider">
                          Points 04 – 20 are currently locked
                        </h4>
                        <p className="text-xs text-slate-600 max-w-lg mx-auto leading-relaxed">
                          Includes structural blueprints for our complete Optimization Matrix, Google Search intent pathways, click verification nodes, CRM automatic text triggers, and off-hour response engines.
                        </p>
                        <div className="pt-2">
                          <p className="text-[10px] text-[#FF1493] font-bold tracking-widest uppercase font-mono animate-pulse">
                            ➔ Submit GHL secure system request to instantly unlock checklist
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    /* DYNAMIC UNLOCKED REAL RENDER FOR SECTIONS 2 to 5 */
                    <motion.div
                      key="unlocked-full-panel"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="space-y-8 pt-8 mt-8 border-t-2 border-slate-250 border-double overflow-hidden"
                    >
                      {UNLOCKED_SECTIONS.slice(1).map((sec, secIdx) => (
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
                                  <p className="leading-relaxed"><strong className="text-[#111111] font-bold">Our Strategic Solution:</strong> {pt.solution}</p>
                                  <p className="leading-relaxed text-slate-600"><strong className="text-[#111111] font-semibold">The Cost of Delay:</strong> {pt.costOfDelay}</p>
                                  <p className="leading-relaxed text-slate-600"><strong className="text-[#111111] font-semibold">What's In It For You:</strong> {pt.benefit}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}

                      {/* PDF download manual reminder option */}
                      <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
                        <div className="text-left">
                          <p className="text-xs font-bold text-emerald-900 uppercase font-mono tracking-wider">✓ AUTOMATIC SYSTEM DISPATCH COMPLETED</p>
                          <p className="text-[11px] text-emerald-800 font-sans mt-0.5">The secure `.txt` diagnostic protocol has been generated. If download has not started, click right to run it manually.</p>
                        </div>
                        <button
                          onClick={triggerDownload}
                          className="whitespace-nowrap px-4 py-2 bg-emerald-600 text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-emerald-700 transition-colors"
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

          {/* Right Panel: GHL High Converting Interactive Lead Form Container */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white border-2 border-[#FF1493] rounded-3xl p-6 md:p-8 shadow-[0_15px_45px_rgba(255,20,147,0.1)] relative"
            >
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#FF1493] text-white text-[9px] font-mono tracking-[0.25em] font-black py-1 px-4 rounded-full uppercase shadow-md shadow-[#FF1493]/30 whitespace-nowrap">
                GHL SECURITY PORTAL ACTIVATED
              </div>

              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  /* THE DYNAMIC EDITABLE GHL FORM STATE */
                  <motion.div
                    key="form-view"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <div className="text-center pt-2">
                      <h3 className="font-display font-black text-[#111111] text-lg leading-tight uppercase tracking-wide">
                        Unlock the Full 20-Point Protocol & Blueprint PDF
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
                          className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#FF1493] hover:border-slate-400 text-[#111111] transition-colors placeholder-slate-400 font-sans"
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
                          className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#FF1493] hover:border-slate-400 text-[#111111] transition-colors placeholder-slate-400 font-sans"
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
                          className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#FF1493] hover:border-slate-400 text-[#111111] transition-colors placeholder-slate-400 font-sans"
                        />
                      </div>

                      {/* GHL Interactive Order Bump Checkbox Module */}
                      <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3.5 mt-2 select-none text-left">
                        <label className="flex items-start gap-3 cursor-pointer">
                          <input 
                            type="checkbox"
                            checked={formData.runAudit}
                            onChange={(e) => setFormData({ ...formData, runAudit: e.target.checked })}
                            className="mt-1 accent-[#FF1493] w-4 h-4 rounded border-slate-300 bg-white"
                          />
                          <div className="flex flex-col">
                            <span className="text-[11px] font-bold text-[#111111] leading-snug uppercase tracking-wider font-display">
                              YES! Also run a Free NXLBYLDR Website Audit on my current business domain.
                            </span>
                            <span className="text-[9px] text-[#FF1493] font-bold font-mono tracking-wider mt-1">
                              [EXCLUSIVE FOUNDER OFFER // $0 VALUE]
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
                        className="w-full mt-4 bg-[#FF1493] text-white py-4 px-6 text-xs font-display font-black uppercase tracking-[0.2em] rounded-xl hover:bg-slate-900 transition-all duration-300 drop-shadow-[0_0_15px_rgba(255,20,147,0.3)] disabled:opacity-50 select-none flex items-center justify-center gap-2 cursor-pointer"
                      >
                        {isLoading ? (
                          <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            GENERATING SYSTEM SECURE KEY...
                          </>
                        ) : (
                          "SEND MY 20-POINT BLUEPRINT + AUDIT ➔"
                        )}
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  /* THE REVEAL STATE (ACCESS GRANTED) IN PREMIUM LIGHT MODE */
                  <motion.div
                    key="success-view"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-10 space-y-6"
                  >
                    <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto text-emerald-600 text-3xl">
                      ✓
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="font-display font-black text-xl text-[#111111] uppercase tracking-wider">
                        ACCESS GRANTED
                      </h4>
                      <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
                        The full 20-Point Protocol & blueprint checklist text payload has been generated and auto-dispatched to <strong className="text-[#FF1493]">{formData.email}</strong>.
                      </p>
                    </div>

                    {formData.runAudit && (
                      <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl max-w-sm mx-auto text-left space-y-1">
                        <span className="text-[8px] font-mono font-bold text-slate-500 block tracking-widest uppercase">
                          WEB DIAGNOSTIC QUEUED
                        </span>
                        <span className="text-[11px] text-slate-700 font-sans leading-normal block">
                          Our analysis team will run the complete NXLBYLDR Website Audit onto <span className="font-mono text-[#FF1493] font-semibold">{formData.websiteUrl}</span>. Expect your diagnostic report within 24 hours.
                        </span>
                      </div>
                    )}

                    <div className="pt-2">
                      <p className="text-[9px] text-[#FF1493] font-mono tracking-wider uppercase font-bold bg-[#FF1493]/5 border border-[#FF1493]/10 py-1 px-3 rounded-full inline-block">
                        INITIALIZING SYSTEM DETECTORS: APPROVED ✔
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
                      className="px-6 py-2.5 border border-slate-300 bg-slate-100 rounded-full text-[10px] font-bold text-slate-800 uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all"
                    >
                      REQUEST AGAIN
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
}
