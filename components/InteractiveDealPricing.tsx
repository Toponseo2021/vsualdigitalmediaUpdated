import React from 'react';
import { ToggleLeft, ToggleRight, Check, Sparkles } from 'lucide-react';

interface InteractiveDealPricingProps {
  selectedTier: string;
  isSetupDeferred: boolean;
  onSetupDeferredChange: (deferred: boolean) => void;
}

export default function InteractiveDealPricing({
  selectedTier,
  isSetupDeferred,
  onSetupDeferredChange
}: InteractiveDealPricingProps) {
  // Constants based on your sheet
  const originalRetailValue = 5000;
  const founderDiscount = 2500;
  const originalSetupInvestment = 2500;
  
  const dailyRate = selectedTier === 'tier-1' ? 35 : 50;
  const baseMonthlyRunRate = dailyRate * 30;

  // Dynamic calculations based on toggle state
  const currentSetupInvestment = isSetupDeferred ? 0 : originalSetupInvestment;
  const currentMonthlyRunRate = isSetupDeferred 
    ? baseMonthlyRunRate + 100 // Spreading the build costs out smoothly
    : baseMonthlyRunRate;

  return (
    <div className="w-full max-w-3xl mx-auto p-6 bg-white rounded-2xl shadow-sm border border-slate-100 space-y-6">
      
      {/* Live Sales Desk Closer Control Bar */}
      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200/60">
        <div className="flex flex-col">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
            Closer Control Panel
          </span>
          <span className="text-xs font-bold text-slate-700">
            {isSetupDeferred ? "Setup Cost Deferred to Terms" : "Standard Upfront Terms"}
          </span>
        </div>
        <button 
          onClick={() => onSetupDeferredChange(!isSetupDeferred)}
          className="text-slate-900 hover:text-pink-600 transition-colors duration-200 focus:outline-none"
          aria-label="Toggle setup fee terms"
        >
          {isSetupDeferred ? (
            <ToggleRight size={36} className="text-pink-500" />
          ) : (
            <ToggleLeft size={36} className="text-slate-400" />
          )}
        </button>
      </div>

      {/* Pricing Sheet Block Output */}
      <div className="space-y-2.5 font-mono">
        <div className="flex justify-between text-xs text-slate-400 font-medium">
          <span>Retail Value:</span>
          <span>${originalRetailValue.toLocaleString()}.00</span>
        </div>

        <div className="flex justify-between text-xs text-[#E11D48] font-bold">
          <span>Founder Discount (50% Off):</span>
          <span>-${founderDiscount.toLocaleString()}.00</span>
        </div>

        {/* Dynamic Setup Investment Container with Strikethrough Engine */}
        <div className="flex justify-between items-center py-1 border-b border-slate-100">
          <div className="flex flex-col text-left">
            <span className={`text-xs font-black transition-all ${isSetupDeferred ? 'line-through text-slate-400 decoration-pink-500 decoration-2' : 'text-slate-900'}`}>
              TOTAL SETUP INVESTMENT:
            </span>
            {isSetupDeferred && (
              <span className="text-[9px] font-bold uppercase tracking-wider text-pink-600 flex items-center gap-1 mt-0.5 animate-pulse">
                <Sparkles size={10} /> Deferred to Run Rate
              </span>
            )}
          </div>
          <span className={`text-sm font-black transition-all ${isSetupDeferred ? 'line-through text-slate-400 decoration-pink-500 decoration-2' : 'text-slate-900'}`}>
            ${originalSetupInvestment.toLocaleString()}.00
          </span>
        </div>

        {/* Live Adjusting Monthly Run Rate Output Display */}
        <div className="pt-2 flex justify-between items-end">
          <div className="flex flex-col text-left">
            <span className="text-xs font-black text-[#E11D48] uppercase tracking-tight">
              MONTHLY RUN RATE:
            </span>
            {isSetupDeferred && (
              <span className="text-[9px] text-slate-500 font-sans mt-0.5">
                Includes +$100 NXL BYLDR Web Infrastructure Amortization
              </span>
            )}
          </div>
          <div className="text-right">
            <span className="text-xl font-black text-[#E11D48]">
              ${currentMonthlyRunRate.toLocaleString()}.00
            </span>
            <span className="text-xs font-bold text-slate-400"> / MO</span>
          </div>
        </div>
      </div>

      {/* Contract Verification Flag */}
      {isSetupDeferred && (
        <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 flex gap-2.5 items-start">
          <Check size={16} className="text-emerald-600 mt-0.5 shrink-0" />
          <p className="text-[11px] text-emerald-800 font-medium leading-relaxed font-sans text-left">
            <strong>Payment Exception Activated:</strong> By putting the upfront costs on hold, this system establishes a mandatory 12-month performance agreement to protect engineering overhead.
          </p>
        </div>
      )}
    </div>
  );
}
