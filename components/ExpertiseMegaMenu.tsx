import React, { useState } from 'react';
import { 
  ChevronRight, 
  Target, 
  Cpu, 
  Layers, 
  Crown, 
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface ExpertiseMegaMenuProps {
  onItemClick?: () => void;
}

const renderSolutionText = (text: string) => {
  const highlights = [
    "lightning-fast, ultra-premium web systems",
    "undisputed leader",
    "high-intent local customers",
    "smart AI workflows",
    "Elite brand identity design",
    "market authority"
  ];

  let currentArray: React.ReactNode[] = [text];

  highlights.forEach((highlight) => {
    const nextArray: React.ReactNode[] = [];
    currentArray.forEach((item) => {
      if (typeof item === 'string') {
        const index = item.indexOf(highlight);
        if (index !== -1) {
          const parts = item.split(highlight);
          parts.forEach((part, idx) => {
            nextArray.push(part);
            if (idx < parts.length - 1) {
              nextArray.push(
                <span key={`${highlight}-${idx}`} className="text-[#ff1393] font-extrabold">
                  {highlight}
                </span>
              );
            }
          });
        } else {
          nextArray.push(item);
        }
      } else {
        nextArray.push(item);
      }
    });
    currentArray = nextArray;
  });

  return <>{currentArray}</>;
};

export default function ExpertiseMegaMenu({ onItemClick }: ExpertiseMegaMenuProps) {
  const [activeTab, setActiveTab] = useState('infrastructure');

  const expertiseData: Record<string, any> = {
    dominance: {
      title: "Growth & Performance",
      problem: "You are spending thousands on generic marketing but still chasing low-budget price shoppers.",
      solution: "We position your business directly in front of high-intent local customers the exact second they are ready to buy.",
      outcome: "Premium local traffic engineered to dominate your competitors and keep your phones ringing consistently.",
      tags: ["Inbound Lead Velocity", "High-Ticket Ads", "Market Domination", "Predictable Revenue"],
      icon: <Target className="text-pink-500" size={24} />,
      link: "/services"
    },
    infrastructure: {
      title: "Software Engineering",
      problem: "Your website is slow, outdated, and fails to convert visitors into booked appointments.",
      solution: "We build lightning-fast, ultra-premium web systems that make your company look like the undisputed leader in your territory.",
      outcome: "Immediate mobile loading, trust-building design, and frictionless booking that crushes the competition.",
      tags: ["Instant Mobile Loading", "Zero Friction Booking", "Enterprise Security", "Competitor Crushing UI"],
      icon: <Layers className="text-pink-500" size={24} />,
      link: "/services"
    },
    automation: {
      title: "AI & Automation",
      problem: "Missed calls and slow follow-ups are leaking qualified leads directly to your competitors.",
      solution: "We deploy smart AI workflows that instantly capture incoming leads and handle scheduling around the clock.",
      outcome: "Never lose another job—automated missed-call recovery and auto-scheduling handles operations while you rest.",
      tags: ["Instant Lead Capture", "Missed-Call Recovery", "Auto-Scheduling AI", "Zero Wasted Overhead"],
      icon: <Cpu className="text-pink-500" size={24} />,
      link: "/services"
    },
    authority: {
      title: "Product Design",
      problem: "Your digital presentation looks small-time, making it difficult to command top-dollar rates.",
      solution: "Elite brand identity design and visual presentation that completely elevates your company's market authority.",
      outcome: "attract luxury high-value clientele and look like a world-class operation that seamlessly commands premium rates.",
      tags: ["Premium Market Pricing", "Instant Authority UI", "High-End Asset Design", "Irresistible Brand Image"],
      icon: <Crown className="text-pink-500" size={24} />,
      link: "/services"
    }
  };

  return (
    <div className="w-full bg-white shadow-2xl rounded-3xl border border-slate-100 overflow-hidden flex flex-col md:flex-row min-h-[500px] animate-fadeIn">
      {/* Left Navigation: The "Problems" */}
      <div className="w-full md:w-1/3 bg-slate-50 p-6 border-r border-slate-100">
        <div className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-6">Expertise Categories</div>
        <div className="space-y-2">
          {Object.entries(expertiseData).map(([key, data]) => (
            <button
              key={key}
              onMouseEnter={() => setActiveTab(key)}
              className={`w-full flex items-center justify-between p-4 rounded-xl transition-all duration-200 group text-left ${
                activeTab === key ? 'bg-white shadow-md border border-slate-200 text-slate-900' : 'text-slate-500 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center gap-3">
                {activeTab === key ? data.icon : <div className="opacity-40 group-hover:opacity-100">{data.icon}</div>}
                <span className="font-bold text-sm">{data.title}</span>
              </div>
              <ChevronRight size={16} className={`${activeTab === key ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'} transition-all`} />
            </button>
          ))}
        </div>

        <div className="mt-12 p-4 bg-slate-900 rounded-2xl text-white">
          <p className="text-[11px] font-medium opacity-70 leading-relaxed">
            Not sure where to start? We help you diagnose your biggest bottleneck first.
          </p>
          <Link 
            to="/build" 
            onClick={onItemClick}
            className="mt-3 flex items-center gap-2 text-xs font-bold text-pink-400 hover:text-pink-300 transition-colors"
          >
            Book a Strategy Audit <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* Right Content: The "Self-Sell" Education */}
      <div className="w-full md:w-2/3 p-8 bg-white flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-6">
            <span className="bg-slate-500 text-white text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded">
              HOW WE HELP
            </span>
          </div>

          <h2 className="text-3xl font-black text-slate-900 mb-4 leading-tight">
            {expertiseData[activeTab].title}
          </h2>

          <div className="space-y-8">
            <section>
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">The Problem</h3>
              <p className="text-slate-600 text-lg font-medium leading-relaxed italic">
                "{expertiseData[activeTab].problem}"
              </p>
            </section>

            <section>
              <div className="mb-3">
                <span className="bg-[#ff1393] text-white text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded">
                  OUR STRATEGIC SOLUTION
                </span>
              </div>
              <p className="text-slate-900 text-xl font-semibold leading-relaxed">
                {renderSolutionText(expertiseData[activeTab].solution)}
              </p>
            </section>

            <div className="bg-green-50 p-4 rounded-xl border border-green-100 flex flex-col gap-1">
              <h3 className="text-[10px] font-bold text-green-600 uppercase tracking-widest">Real-World Outcome</h3>
              <p className="text-green-800 text-sm font-bold leading-relaxed">
                {expertiseData[activeTab].outcome}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-end gap-6">
          <div className="flex flex-wrap gap-2">
            {expertiseData[activeTab].tags.map((tag: string) => (
              <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-500 rounded-full text-[10px] font-bold uppercase tracking-wide">
                {tag}
              </span>
            ))}
          </div>
          
          <a 
            href={expertiseData[activeTab].link}
            onClick={onItemClick}
            className="flex items-center gap-2 text-sm font-black text-[#FF1493] uppercase tracking-widest hover:translate-x-1 transition-transform whitespace-nowrap"
          >
            Learn More <ChevronRight size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}
