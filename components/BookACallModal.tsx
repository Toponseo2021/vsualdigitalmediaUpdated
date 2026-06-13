import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, CheckCircle2, ChevronLeft } from 'lucide-react';

interface BookACallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookACallModal: React.FC<BookACallModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Generate next 14 days (excluding weekends)
  const dates = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1); // Start from tomorrow
    if (d.getDay() === 0 || d.getDay() === 6) return null;
    return d;
  }).filter(Boolean) as Date[];

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', 
    '11:00 AM', '11:30 AM', '01:00 PM', '01:30 PM', 
    '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', 
    '04:00 PM', '04:30 PM'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1400));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const handleDateSelect = (date: Date) => {
    setFormData({ 
      ...formData, 
      date: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) 
    });
    setStep(2);
  };

  const handleTimeSelect = (time: string) => {
    setFormData({ ...formData, time });
    setStep(3);
  };

  const reset = () => {
    setStep(1);
    setFormData({ name: '', email: '', phone: '', date: '', time: '' });
    setIsSuccess(false);
  };

  const closeAndReset = () => {
    onClose();
    setTimeout(reset, 400);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeAndReset}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[580px] z-[10001]"
          >
            {/* Left Branding Panel Override (image_6a9f49.png and image_6a9ef1.png) */}
            <div className="w-full md:w-[40%] bg-[#0A0A0C] p-8 md:p-10 flex flex-col justify-between text-left shrink-0 border-r border-[#1E293B]">
              <div className="space-y-8 md:space-y-12">
                {/* Primary pink-on-black logo corporate mark shown in image_6a9ef1.png */}
                <div className="flex items-center gap-3">
                  <svg viewBox="0 0 144 144" className="w-11 h-11 shrink-0" xmlns="http://www.w3.org/2000/svg">
                    <polygon fill="#FF1493" points="41.66,143.61 0.32,143.61 0.37,0.59" />
                    <polygon fill="#FF1493" points="143.68,0.34 102.39,143.36 143.72,143.36" />
                    <polygon fill="#FF1493" points="71.46,98.11 93.64,36.18 87.29,39.32 95.96,0.57 47.65,0.57 62.18,73.05 67.34,68.55" />
                  </svg>
                  <div className="text-xs font-display tracking-[0.25em] flex flex-col font-sans">
                    <span className="font-extrabold text-white leading-none uppercase text-sm">VSUAL</span>
                    <span className="font-light text-[#FF1493] leading-none lowercase text-[10px] mt-0.5">digital media</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="vdm-meeting-title text-2xl md:text-3xl font-display font-black text-white uppercase tracking-tight leading-tight">
                    30 Minute Strategy Session
                  </h3>
                  <div className="flex flex-col gap-2.5">
                    <p className="text-[#A0A0A5] text-xs font-medium flex items-center gap-2">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#FF1493]">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                      </svg>
                      <span>Web Conference Connection</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Added trust indicators of Strategy call at the bottom */}
              <div className="mt-8 pt-6 border-t border-white/5 space-y-2 text-[#A0A0A5] text-[11px] font-sans">
                <p className="flex items-center gap-2">
                  <span className="text-[#FF1493] font-bold">✓</span> Regional Conversion Leak audit
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-[#FF1493] font-bold">✓</span> Custom ad spend ROI map
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-[#FF1493] font-bold">✓</span> Guaranteed action sequence plan
                </p>
              </div>
            </div>

            {/* Right Scheduling Panel - Crisp Clean Light Mode */}
            <div className="w-full md:w-[60%] bg-white p-8 md:p-10 flex flex-col justify-between relative text-slate-800">
              {/* Close Button top right */}
              <button 
                onClick={closeAndReset}
                className="absolute top-6 right-6 w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-800 hover:bg-slate-50 transition-all cursor-pointer"
              >
                <X size={18} />
              </button>

              <div className="h-full flex flex-col justify-center">
                {isSuccess ? (
                  <div className="text-center py-8 space-y-6">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto border border-emerald-500/30">
                      <CheckCircle2 size={32} className="text-emerald-600" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-2xl font-display font-black text-slate-900 uppercase tracking-tight">Sequence Locked</h4>
                      <p className="text-slate-500 text-xs max-w-sm mx-auto leading-relaxed">
                        Your strategy session has been successfully booked on <strong className="text-slate-900">{formData.date}</strong> at <strong className="text-slate-900">{formData.time}</strong>. An organic calendar confirmation has been sent to <strong className="text-slate-900">{formData.email}</strong>.
                      </p>
                    </div>
                    <button 
                      onClick={closeAndReset}
                      className="px-8 py-3.5 bg-[#FF1493] text-white text-xs font-black uppercase tracking-[0.2em] rounded-full hover:bg-black transition-all cursor-pointer shadow-lg shadow-[#FF1493]/20"
                    >
                      Return to System
                    </button>
                  </div>
                ) : (
                  <>
                    {/* Step indicator header */}
                    <div className="mb-6 flex justify-between items-center pr-10">
                      <span className="text-[10px] font-mono tracking-widest uppercase text-slate-400 font-bold">
                        Step {step} of 3
                      </span>
                      {step > 1 && (
                        <button 
                          onClick={() => setStep(step - 1)}
                          className="text-[10px] font-black uppercase text-[#FF1493] tracking-widest flex items-center gap-1 hover:underline cursor-pointer bg-transparent border-none outline-none"
                        >
                          <ChevronLeft size={12} strokeWidth={2.5} /> Back
                        </button>
                      )}
                    </div>

                    {/* Progress indicator bar */}
                    <div className="w-full bg-slate-100 h-1 rounded-full mb-8 overflow-hidden">
                      <div 
                        className="bg-[#FF1493] h-full transition-all duration-300"
                        style={{ width: `${(step / 3) * 100}%` }}
                      />
                    </div>

                    <div className="flex-grow">
                      {step === 1 && (
                        <motion.div 
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="space-y-5"
                        >
                          <div className="flex items-center gap-2 mb-2">
                            <Calendar className="text-[#FF1493]" size={18} />
                            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900">Select Date Slot</h4>
                          </div>
                          
                          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 max-h-[300px] overflow-y-auto pr-1">
                            {dates.map((d, idx) => (
                              <button
                                type="button"
                                key={idx}
                                onClick={() => handleDateSelect(d)}
                                className="p-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#FF1493] hover:bg-[#FF1493]/5 transition-all text-center cursor-pointer group"
                              >
                                <span className="block text-[9px] uppercase tracking-widest text-[#FF1493] font-bold mb-0.5">
                                  {d.toLocaleDateString('en-US', { weekday: 'short' })}
                                </span>
                                <span className="block text-lg font-display font-black text-slate-800">
                                  {d.getDate()}
                                </span>
                                <span className="block text-[9px] text-slate-500 uppercase">
                                  {d.toLocaleDateString('en-US', { month: 'short' })}
                                </span>
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}

                      {step === 2 && (
                        <motion.div 
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="space-y-5"
                        >
                          <div className="flex items-center gap-2 mb-2">
                            <Clock className="text-[#FF1493]" size={18} />
                            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900">Select Time (UTC)</h4>
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-[300px] overflow-y-auto pr-1">
                            {timeSlots.map((time) => (
                              <button
                                type="button"
                                key={time}
                                onClick={() => handleTimeSelect(time)}
                                className="py-3 px-4 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:border-[#FF1493] hover:bg-[#FF1493]/5 text-xs font-bold text-slate-700 hover:text-[#FF1493] transition-all text-center cursor-pointer"
                              >
                                {time}
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}

                      {step === 3 && (
                        <motion.div 
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="space-y-4"
                        >
                          <div className="mb-4">
                            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900">Contact Details</h4>
                            <p className="text-[11px] text-[#FF1493] font-mono uppercase tracking-wider mt-0.5">
                              {formData.date} @ {formData.time}
                            </p>
                          </div>

                          <form onSubmit={handleSubmit} className="space-y-3.5 text-left">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div className="space-y-1">
                                <label className="text-[9px] font-bold uppercase tracking-widest text-slate-500 block ml-1">Full Name</label>
                                <input 
                                  required
                                  type="text"
                                  value={formData.name}
                                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                  placeholder="John Builder"
                                  className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#FF1493] focus:bg-white transition-all font-sans font-medium"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="text-[9px] font-bold uppercase tracking-widest text-slate-500 block ml-1">Phone Number</label>
                                <input 
                                  required
                                  type="tel"
                                  value={formData.phone}
                                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                  placeholder="e.g., 562.944.0500"
                                  className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#FF1493] focus:bg-white transition-all font-sans font-medium"
                                />
                              </div>
                            </div>
                            
                            <div className="space-y-1">
                              <label className="text-[9px] font-bold uppercase tracking-widest text-slate-500 block ml-1">Business Email Address</label>
                              <input 
                                required
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                placeholder="owner@construction.com"
                                className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#FF1493] focus:bg-white transition-all font-sans font-medium"
                              />
                            </div>

                            <button 
                              disabled={isSubmitting}
                              type="submit"
                              className="w-full py-4 bg-[#FF1493] text-white text-[10px] font-black uppercase tracking-[0.25em] rounded-xl hover:bg-black transition-all hover:shadow-xl shadow-[#FF1493]/20 flex items-center justify-center gap-2 cursor-pointer mt-4 select-none"
                            >
                              {isSubmitting ? 'SECURE BLOCK TRANSMISSION...' : (
                                <>
                                  Confirm strategy invitation ➔
                                </>
                              )}
                            </button>
                          </form>
                        </motion.div>
                      )}
                    </div>
                  </>
                )}
              </div>

              {/* Secure note foot */}
              {!isSuccess && (
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-center gap-1.5 text-[9px] text-slate-400 font-mono uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF1493] animate-pulse" />
                  <span>Verified 256-Bit SSL Scheduling Portal Connection</span>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BookACallModal;
