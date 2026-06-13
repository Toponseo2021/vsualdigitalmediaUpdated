import React from 'react';

interface EstimateHeaderProps {
  clientName?: string;
  firstName?: string;
}

export default function EstimateHeader({ clientName = "JOHN", firstName }: EstimateHeaderProps) {
  // Extract first name dynamically from client name input
  const getFirstName = () => {
    if (firstName && firstName.trim()) {
      return firstName.trim().toUpperCase();
    }
    const trimmed = clientName.trim();
    if (!trimmed) return "EST";
    const parts = trimmed.split(/\s+/);
    return parts[0].toUpperCase();
  };

  // Dynamic Date Generation Engine
  const getEstimateNumber = () => {
    const today = new Date();
    
    // Get last two digits of the year (2026 -> 26)
    const yy = today.getFullYear().toString().slice(-2); 
    
    // Ensure 2-digit format for month and day
    const mm = String(today.getMonth() + 1).padStart(2, '0'); // 05
    const dd = String(today.getDate()).padStart(2, '0');     // 20
    
    // Clean name text (uppercase, strip spaces)
    const firstName = getFirstName();

    // Returns: 260520-JOHN
    return `${yy}${mm}${dd}-${firstName}`;
  };

  // Current Date Formatter
  const getFormattedDate = () => {
    const today = new Date();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const yyyy = today.getFullYear();
    return `${mm}/${dd}/${yyyy}`;
  };

  return (
    <div className="w-full bg-white pb-6 mb-6 border-b border-slate-100 flex justify-between items-start font-sans">
      <div>
        {/* Main Header Tag */}
        <h1 className="text-2xl font-black tracking-tight text-slate-900 uppercase">
          System Cost Estimate
        </h1>
        
        {/* Dynamic ID Output Badge */}
        <div className="mt-1 flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Document ID:
          </span>
          <span className="font-mono text-xs font-bold text-[#E11D48] bg-rose-50 px-2.5 py-0.5 rounded border border-rose-100/60 transition-all duration-200">
            #{getEstimateNumber()}
          </span>
        </div>
      </div>

      {/* Date Metatag Column */}
      <div className="text-right font-mono text-xs text-slate-500 space-y-0.5">
        <div><strong>Date:</strong> {getFormattedDate()}</div>
        <div><strong>Valid For:</strong> 14 Days</div>
      </div>
    </div>
  );
}
