import React, { useState } from 'react';
import { ChevronDown, ChevronUp, CheckCircle2, AlertTriangle } from 'lucide-react';

interface TierData {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  priceValue: string;
  priceColor: string;
  triggerText: string;
  visualResp: string;
  clientResp: string;
}

interface ChooseOperationalTierProps {
  selectedTier: string;
  onTierChange: (id: string) => void;
}

export default function ChooseOperationalTier({ selectedTier, onTierChange }: ChooseOperationalTierProps) {
  const [expandedTier, setExpandedTier] = useState<string | null>(null);

  const tiers: TierData[] = [
    {
      id: 'tier-1',
      title: 'Tier 1: The Presence Ecosystem',
      subtitle: 'The Presence Ecosystem',
      price: '$35 / Day',
      priceValue: '$35',
      priceColor: 'text-slate-800',
      triggerText: 'CLICK FOR OPERATIONAL BREAKDOWN',
      visualResp: 'Builds core site, hosts servers, manages ad campaigns to start getting clicks.',
      clientResp: 'You must answer all incoming business phone calls live and reply to web form inquiries manually yourself.'
    },
    {
      id: 'tier-2',
      title: 'Tier 2: The Revenue Performance System',
      subtitle: 'The Revenue Performance System',
      price: '$50 / Day',
      priceValue: '$50',
      priceColor: 'text-[#E11D48]', 
      triggerText: 'WHY THIS IS FULLY AUTOMATED',
      visualResp: 'Vidual activates full system automation (30-second missed call text backs, localized area matches, smart AI assistants).',
      clientResp: 'Leads are captured, answered, and booked for sales appointments without you lifting a finger.'
    }
  ];

  const activeTierData = tiers.find(t => t.id === selectedTier) || tiers[0];

  const handleDropdownToggle = (e: React.MouseEvent, id: string) => {
    e.stopPropagation(); 
    setExpandedTier(expandedTier === id ? null : id);
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-8 bg-white rounded-3xl shadow-sm border border-slate-100">
      {/* Dynamic Tier Header - Cleaner Structure */}
      <div className="flex flex-col items-center mb-10 text-center animate-fadeIn">
        <span className={`text-5xl font-black mb-2 tracking-tighter ${activeTierData.id === 'tier-2' ? 'text-pink-600' : 'text-slate-900'}`}>
          {activeTierData.priceValue}<span className="text-lg font-bold text-slate-400 lowercase"> / day</span>
        </span>
        <h2 className="text-xl font-black uppercase tracking-tight text-slate-800">
          {activeTierData.subtitle}
        </h2>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-slate-900 text-white text-[10px] font-bold">
          2
        </span>
        <h2 className="text-[10px] font-bold tracking-widest uppercase text-slate-400">
          SELECT OPERATIONAL MODE
        </h2>
      </div>

      <div className="space-y-4">
        {tiers.map((tier) => {
          const isSelected = selectedTier === tier.id;
          const isOpen = expandedTier === tier.id;

          return (
            <div
              key={tier.id}
              onClick={() => onTierChange(tier.id)}
              className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                isSelected
                  ? 'border-slate-900 ring-1 ring-slate-900 bg-slate-50/40'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-center justify-between p-4 cursor-pointer select-none">
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-sm text-slate-800">
                    {tier.title}
                  </span>
                  
                  <button
                    onClick={(e) => handleDropdownToggle(e, tier.id)}
                    className={`flex items-center gap-1 text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded transition-all duration-200 ${
                      isOpen 
                        ? 'bg-slate-100 text-slate-400 hover:bg-slate-200' 
                        : 'bg-slate-500 text-white hover:bg-slate-600'
                    }`}
                  >
                    <span>{isOpen ? 'Hide' : 'Info'}</span>
                    {isOpen ? <ChevronUp size={10} /> : <ChevronDown size={10} />}
                  </button>
                </div>

                <div className={`text-sm font-bold ${tier.priceColor}`}>
                  {tier.price}
                </div>
              </div>

              {isOpen && (
                <div className="px-4 pb-4 pt-2 border-t border-dashed border-slate-200 bg-slate-50/50 space-y-3">
                  <div className="text-[10px] font-bold tracking-wide text-slate-400 uppercase flex items-center gap-1">
                    <span>▼</span> <span>{tier.triggerText}</span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-green-600 uppercase">
                        <CheckCircle2 size={12} />
                        <span>VISUAL RESPONSIBILITY:</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed pl-4">
                        {tier.visualResp}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <div className={`flex items-center gap-1.5 text-[10px] font-bold uppercase ${tier.id === 'tier-1' ? 'text-amber-500' : 'text-purple-600'}`}>
                        {tier.id === 'tier-1' ? <AlertTriangle size={12} /> : <CheckCircle2 size={12} />}
                        <span>CLIENT RESPONSIBILITY:</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed pl-4">
                        {tier.clientResp}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
