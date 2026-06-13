import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, User, Phone, Building2, Globe, Target, Compass, Layers, Activity, Loader2, ArrowLeft, Briefcase, Users, MessageSquare, Flame, TrendingUp, Video, Cpu, BarChart3, HelpCircle, Clock, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { Reveal } from '../components/Reveal';

const SprintDiscovery: React.FC = () => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    website: '',
    phone: '',
    objective: '',
    targetAudience: '',
    bottleneck: '',
    projectOverview: '',
    competitors: '',
    budget: ''
  });

  const timeline = [
    {
      week: "01",
      title: "Clean Up & Access",
      desc: "Getting your logins and raw project pictures.",
      details: "Establishing your digital fingerprint and content baseline."
    },
    {
      week: "02",
      title: "Website Build",
      desc: "Setting up your fast website and the NXLBYLDR tracking software.",
      details: "Deployment of the Performance Ecosystem infrastructure."
    },
    {
      week: "03",
      title: "Text Bot Training",
      desc: "Linking your social media and teaching your AI worker to answer customers.",
      details: "Connecting the systems to form your business brain."
    },
    {
      week: "04",
      title: "Launch & Ads",
      desc: "Turning on your marketing budget and sending live phone calls to your phone.",
      details: "Initialization complete. Moving into active market dominance."
    }
  ];

  const monthTwoTimeline = [
    {
      week: "05",
      title: "Turn On Ads",
      desc: "We put your business in front of local homeowners on Google and Meta.",
      icon: <TrendingUp className="text-[#FF1493]" size={24} />
    },
    {
      week: "06",
      title: "Video Blast",
      desc: "Your real work videos go live everywhere so everyone in your town knows your name.",
      icon: <Video className="text-[#FF1493]" size={24} />
    },
    {
      week: "07",
      title: "Smart Updates",
      desc: "We tweak the text-bot using real data so more people book appointments with you.",
      icon: <Cpu className="text-[#FF1493]" size={24} />
    },
    {
      week: "08",
      title: "Count the Cash",
      desc: "We look at how many jobs you closed from our ads and double down on what works.",
      icon: <BarChart3 className="text-[#FF1493]" size={24} />
    }
  ];

  const [counter, setCounter] = useState(0);
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCounter(prev => prev + Math.floor(Math.random() * 5) + 1);
    }, 100);
    return () => clearInterval(timer);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API Call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      // Redirect to Google Calendar
      setTimeout(() => {
        window.location.href = 'https://calendar.google.com'; // Placeholder redirect
      }, 2000);
    }, 2000);
  };

  return (
    <Layout bgColor="bg-[#f5f5f7]" className="text-[#1d1d1f]">
      <div className="min-h-screen pt-32 pb-24 relative overflow-hidden font-sans">
        {/* Subtle Accent Glows */}
        <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] bg-[#FF1493]/3 rounded-full blur-[120px] -z-0"></div>
        <div className="absolute bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-[#FF1493]/3 rounded-full blur-[120px] -z-0"></div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          {/* Back to Home */}
          <Reveal>
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 mb-12 text-[10px] font-black uppercase tracking-[0.3em] text-[#86868b] hover:text-[#FF1493] transition-colors"
            >
              <ArrowLeft size={14} /> Back to Home
            </Link>
          </Reveal>

          <div className="text-center flex flex-col items-center justify-center mx-auto w-full mb-24">
            <Reveal>
              <div className="inline-block px-4 py-1.5 bg-[#FF1493]/5 border border-[#FF1493]/10 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-[#FF1493] mb-8">
                Official Strategic Enrollment
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-black leading-[0.9] mb-8 tracking-tighter uppercase bg-gradient-to-b from-slate-900 via-slate-800 to-slate-600 bg-clip-text text-transparent">
                YOUR REVENUE <br/>
                ENGINE BLUEPRINT.
              </h1>
              <p className="text-xl md:text-2xl text-[#86868b] max-w-3xl mx-auto font-light leading-relaxed mb-12">
                From Branding to Revenue Infrastructure. <br className="hidden md:block" />
                We build your <span className="text-[#FF1493] font-bold">8-Channel Brain</span> while you focus on the job site.
              </p>
            </Reveal>
          </div>

          <div className="mb-32">
            <Reveal>
              <div className="w-full max-w-5xl mx-auto flex flex-col items-center justify-center text-center px-4 mt-16 mb-12">
                <h2 className="text-3xl md:text-5xl font-black text-[#1d1d1f] tracking-tight text-center w-full block uppercase">
                  THE 3 SILENT COMMISSION KILLERS
                </h2>
                <p className="text-sm md:text-lg font-bold text-pink-600 tracking-wider mt-4 text-center w-full block uppercase">
                  (AND HOW OUR AI AGENTS ELIMINATE THEM TO MAKE YOU MONEY)
                </p>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  id: "01",
                  title: "Speed To Lead Agent",
                  problem: "Web leads cold-call your competitors if you don't reply instantly.",
                  solve: "Our AI intercepts inbound leads within 30 seconds via text, keeping them hooked before they can look anywhere else."
                },
                {
                  id: "02",
                  title: "24/7 AI Receptionist",
                  problem: "Missed phone calls are literally dropped revenue.",
                  solve: "An AI voice assistant that answers instantly, qualifies the client, takes a message, or books them straight into your calendar without a human salary."
                },
                {
                  id: "03",
                  title: "Midnight Ghost Coverage",
                  problem: "High-value prospects look for help outside of the standard 9-to-5.",
                  solve: "Capture, qualify, and secure motivated leads late at night while you sleep, ensuring you wake up to booked business instead of missed opportunities."
                }
              ].map((killer, idx) => (
                <Reveal key={idx} delay={idx * 0.1}>
                  <div className="p-10 bg-white/80 backdrop-blur-md rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-md transition-all duration-500">
                    <div className="text-3xl font-display font-black text-[#1d1d1f] mb-6"><span className="text-[#FF1493]">{killer.id}</span> / {killer.title}</div>
                    <div className="space-y-6">
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-2">The Problem:</span>
                        <p className="text-slate-500 italic text-sm leading-relaxed">&quot;{killer.problem}&quot;</p>
                      </div>
                      <div className="pt-6 border-t border-slate-100">
                        <span className="text-[10px] font-black uppercase tracking-widest text-[#FF1493] block mb-2">Benefit:</span>
                        <p className="text-slate-900 font-medium text-sm leading-relaxed">{killer.solve}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* THE TRANSITION */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <Reveal>
              <h3 className="text-2xl md:text-3xl font-display font-black uppercase tracking-tight text-[#1d1d1f] mb-4">
                The Baseline: Your Inbound Lead Gen System
              </h3>
              <p className="text-lg text-[#86868b] font-light">
                Before we optimize your conversion speed, we build your rock-solid local traffic foundation. <br/>
                Here is what your first two months look like inside the engine:
              </p>
            </Reveal>
          </div>

          {/* 4-Week Sprint Visual */}
          <div className="mb-32">
            <Reveal>
              <h2 className="text-2xl font-display font-black uppercase tracking-tight text-center mb-16 text-[#1d1d1f]">The 4-Week Sprint Roadmap</h2>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {timeline.map((item, idx) => (
                <Reveal key={item.week} delay={idx * 0.1}>
                  <div className="group h-full p-8 rounded-2xl bg-white/80 backdrop-blur-md border border-slate-200/60 shadow-sm hover:shadow-md transition-all duration-500 relative">
                    <div className="text-6xl font-display font-black text-[#FF1493]/10 mb-6 group-hover:text-[#FF1493]/20 transition-colors">
                      {item.week}
                    </div>
                    <h3 className="text-sm font-black uppercase tracking-[0.2em] text-[#FF1493] mb-2">WEEK {item.week}: {item.title}</h3>
                    <p className="text-slate-900 text-[11px] font-bold uppercase tracking-wider mb-4">{item.desc}</p>
                    <div className="text-xs font-medium text-slate-500 leading-relaxed pt-4 border-t border-slate-100">
                      {item.details}
                    </div>
                    
                    {/* Progress visual */}
                    {idx < 3 && (
                      <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 z-20">
                        <ArrowRight className="text-slate-300" size={24} />
                      </div>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Month 2 Roadmap Extension */}
          <div className="mb-40">
            <Reveal>
              <h2 className="text-2xl font-display font-black uppercase tracking-tight text-center mb-16 text-[#1d1d1f]">MONTH 2: SCALING UP YOUR BUSINESS</h2>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {monthTwoTimeline.map((item, idx) => (
                <Reveal key={item.week} delay={idx * 0.1}>
                  <div className="group h-full p-8 rounded-2xl bg-white/80 backdrop-blur-md border border-slate-200/60 shadow-sm hover:shadow-md transition-all duration-500 relative">
                    <div className="text-6xl font-display font-black text-[#FF1493]/10 mb-6 group-hover:text-[#FF1493]/20 transition-colors">
                      {item.week}
                    </div>
                    <div className="flex items-center gap-4 mb-4">
                      {item.icon}
                      <h3 className="text-sm font-black uppercase tracking-[0.2em] text-[#FF1493]">WEEK {item.week}: {item.title}</h3>
                    </div>
                    <p className="text-slate-600 text-xs font-medium leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* THE "HELP ME HELP YOU" SELF-CLOSING MECHANISM */}
          <div className="mb-40 py-24 bg-white/80 backdrop-blur-3xl rounded-[3rem] text-[#1d1d1f] overflow-hidden relative border border-slate-200/60 shadow-xl">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FF1493]/5 rounded-full blur-[100px] -z-0"></div>
            <div className="relative z-10 px-8 md:px-16 text-center">
              <Reveal>
                <h2 className="text-4xl md:text-7xl font-display font-black uppercase tracking-tighter mb-12 bg-gradient-to-b from-slate-900 to-slate-600 bg-clip-text text-transparent">NOTHING CHANGES <br className="hidden md:block" /> UNTIL YOU CHANGE.</h2>
                <div className="max-w-4xl mx-auto">
                  <blockquote className="text-xl md:text-3xl font-light leading-relaxed italic text-slate-500 mb-12">
                    "Look, we built the infrastructure, the tracking software, and the AI text systems so you don’t have to play tech guy. But the engine stays idle until you turn the key. You focus on the job site; let us handle the town. Help me help you grow this business. Let's talk, let's deploy, and let's win your market."
                  </blockquote>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Digital Intake Form */}
          <div className="max-w-3xl mx-auto">
            <Reveal>
              <div className="bg-white/90 backdrop-blur-xl border border-slate-200/60 p-10 md:p-16 rounded-[2.5rem] shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8">
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em]">PHASE {step}/3</div>
                </div>

                {!submitted ? (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <AnimatePresence mode="wait">
                      {step === 1 && (
                        <motion.div
                          key="step1"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          className="space-y-8"
                        >
                          <div className="mb-8">
                            <h3 className="text-2xl font-display font-black uppercase text-[#1d1d1f] mb-2">Section 1: Client Info</h3>
                            <p className="text-slate-400 text-sm">Identifying the entity for ecosystem integration.</p>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#FF1493]">Company Name</label>
                              <div className="relative">
                                <Building2 className="absolute left-0 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                                <input required name="companyName" value={formData.companyName} onChange={handleInputChange} placeholder="LEGAL BUSINESS NAME" className="w-full bg-transparent border-b border-slate-200 py-4 pl-8 text-lg font-display placeholder:text-slate-300 focus:border-[#FF1493] outline-none transition-colors text-[#1d1d1f]" />
                              </div>
                            </div>
                            <div className="space-y-2">
                              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#FF1493]">Contact Person</label>
                              <div className="relative">
                                <User className="absolute left-0 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                                <input required name="contactPerson" value={formData.contactPerson} onChange={handleInputChange} placeholder="FULL NAME" className="w-full bg-transparent border-b border-slate-200 py-4 pl-8 text-lg font-display placeholder:text-slate-300 focus:border-[#FF1493] outline-none transition-colors text-[#1d1d1f]" />
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#FF1493]">Digital HQ</label>
                              <div className="relative">
                                <Globe className="absolute left-0 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                                <input required name="website" value={formData.website} onChange={handleInputChange} placeholder="CURRENT WEBSITE URL" className="w-full bg-transparent border-b border-slate-200 py-4 pl-8 text-lg font-display placeholder:text-slate-300 focus:border-[#FF1493] outline-none transition-colors text-[#1d1d1f]" />
                              </div>
                            </div>
                            <div className="space-y-2">
                              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#FF1493]">Direct Line</label>
                              <div className="relative">
                                <Phone className="absolute left-0 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                                <input required type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="MOBILE NUMBER" className="w-full bg-transparent border-b border-slate-200 py-4 pl-8 text-lg font-display placeholder:text-slate-300 focus:border-[#FF1493] outline-none transition-colors text-[#1d1d1f]" />
                              </div>
                            </div>
                          </div>

                          <button type="submit" className="w-full py-6 bg-[#FF1493] hover:bg-[#D5117E] text-white font-black uppercase tracking-[0.3em] text-xs transition-all shadow-[0_10px_30px_rgba(255,20,147,0.2)] flex items-center justify-center gap-3 rounded-xl">
                            CONTINUE TO STRATEGY <ArrowRight size={16} />
                          </button>
                        </motion.div>
                      )}

                      {step === 2 && (
                        <motion.div
                          key="step2"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          className="space-y-8"
                        >
                          <div className="mb-8">
                            <h3 className="text-2xl font-display font-black uppercase text-[#1d1d1f] mb-2">Section 2: The Strategy</h3>
                            <p className="text-slate-400 text-sm">Aligning the system with your primary growth vectors.</p>
                          </div>

                          <div className="space-y-6">
                            <div className="space-y-2">
                              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#FF1493]">Primary Objective?</label>
                              <div className="relative">
                                <Target className="absolute left-0 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                                <select required name="objective" value={formData.objective} onChange={handleInputChange} className="w-full bg-transparent border-b border-slate-200 py-4 pl-8 text-lg font-display placeholder:text-slate-300 focus:border-[#FF1493] outline-none transition-colors text-[#1d1d1f] appearance-none">
                                  <option value="">SELECT OBJECTIVE</option>
                                  <option value="Lead Gen">Lead Gen (More Revenue)</option>
                                  <option value="Brand Authority">Brand Authority (Elite Positioning)</option>
                                  <option value="Automated Follow-up">Automated Follow-up (Efficiency)</option>
                                </select>
                              </div>
                            </div>

                            <div className="space-y-2">
                              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#FF1493]">Target Audience?</label>
                              <div className="relative">
                                <Users className="absolute left-0 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                                <select required name="targetAudience" value={formData.targetAudience} onChange={handleInputChange} className="w-full bg-transparent border-b border-slate-200 py-4 pl-8 text-lg font-display placeholder:text-slate-300 focus:border-[#FF1493] outline-none transition-colors text-[#1d1d1f] appearance-none">
                                  <option value="">SELECT AUDIENCE</option>
                                  <option value="Residential">Residential</option>
                                  <option value="Commercial">Commercial</option>
                                  <option value="Industrial">Industrial</option>
                                </select>
                              </div>
                            </div>

                            <div className="space-y-2">
                              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#FF1493]">Biggest Bottleneck?</label>
                              <div className="relative">
                                <Activity className="absolute left-0 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                                <select required name="bottleneck" value={formData.bottleneck} onChange={handleInputChange} className="w-full bg-transparent border-b border-slate-200 py-4 pl-8 text-lg font-display placeholder:text-slate-300 focus:border-[#FF1493] outline-none transition-colors text-[#1d1d1f] appearance-none">
                                  <option value="">SELECT BOTTLENECK</option>
                                  <option value="Missed Calls">Missed Calls (Lost Revenue)</option>
                                  <option value="Low Lead Quality">Low Lead Quality (Noisy Pipelines)</option>
                                  <option value="No Social Presence">No Social Presence (Invisible Identity)</option>
                                </select>
                              </div>
                            </div>
                          </div>

                          <div className="flex gap-4">
                            <button type="button" onClick={() => setStep(1)} className="px-8 py-6 border border-slate-200 text-slate-400 font-black uppercase tracking-[0.2em] text-[10px] hover:text-[#FF1493] transition-colors rounded-xl">BACK</button>
                            <button type="submit" className="flex-grow py-6 bg-[#FF1493] hover:bg-[#D5117E] text-white font-black uppercase tracking-[0.3em] text-xs transition-all shadow-[0_10px_30px_rgba(255,20,147,0.2)] flex items-center justify-center gap-3 rounded-xl">
                              LAST STEP: DETAILS <ArrowRight size={16} />
                            </button>
                          </div>
                        </motion.div>
                      )}

                      {step === 3 && (
                        <motion.div
                          key="step3"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          className="space-y-8"
                        >
                          <div className="mb-8">
                            <h3 className="text-2xl font-display font-black uppercase text-[#1d1d1f] mb-2">Section 3: The Details</h3>
                            <p className="text-slate-400 text-sm">Deep-dive into your specific mission parameters.</p>
                          </div>

                          <div className="space-y-6">
                            <div className="space-y-2">
                              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#FF1493]">Project Overview & Goals</label>
                              <div className="relative">
                                <MessageSquare className="absolute left-0 top-4 text-slate-300" size={18} />
                                <textarea name="projectOverview" value={formData.projectOverview} onChange={handleInputChange} placeholder="DESCRIBE YOUR CURRENT STATE AND END GOAL..." className="w-full bg-slate-50 border-b border-slate-200 py-4 pl-8 text-sm font-sans placeholder:text-slate-300 focus:border-[#FF1493] outline-none transition-colors text-[#1d1d1f] min-h-[100px]" />
                              </div>
                            </div>

                            <div className="space-y-2">
                              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#FF1493]">Competitors</label>
                              <div className="relative">
                                <Briefcase className="absolute left-0 top-4 text-slate-300" size={18} />
                                <textarea name="competitors" value={formData.competitors} onChange={handleInputChange} placeholder="WHO ARE WE OUTPERFORMING?" className="w-full bg-slate-50 border-b border-slate-200 py-4 pl-8 text-sm font-sans placeholder:text-slate-300 focus:border-[#FF1493] outline-none transition-colors text-[#1d1d1f] min-h-[80px]" />
                              </div>
                            </div>

                            <div className="space-y-2">
                              <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#FF1493]">Budget Allocation</label>
                              <div className="relative">
                                <Flame className="absolute left-0 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                                <select required name="budget" value={formData.budget} onChange={handleInputChange} className="w-full bg-transparent border-b border-slate-200 py-4 pl-8 text-lg font-display placeholder:text-slate-300 focus:border-[#FF1493] outline-none transition-colors text-[#1d1d1f] appearance-none">
                                  <option value="">SELECT BUDGET RANGE</option>
                                  <option value="$1k-$3k">$1,000 - $3,000</option>
                                  <option value="$3k-$5k">$3,000 - $5,000</option>
                                  <option value="$10k+">$10,000+</option>
                                </select>
                              </div>
                            </div>
                          </div>

                          <div className="flex gap-4">
                            <button type="button" onClick={() => setStep(2)} className="px-8 py-6 border border-slate-200 text-slate-400 font-black uppercase tracking-[0.2em] text-[10px] hover:text-[#FF1493] transition-colors rounded-xl">BACK</button>
                            <button type="submit" disabled={isSubmitting} className="flex-grow py-6 bg-[#FF1493] hover:bg-[#D5117E] text-white font-black uppercase tracking-[0.3em] text-xs transition-all shadow-[0_10px_30px_rgba(255,20,147,0.2)] flex items-center justify-center gap-3 disabled:opacity-50 rounded-xl">
                              {isSubmitting ? <Loader2 className="animate-spin" size={18} /> : <>INITIALIZE MY SYSTEM &amp; LET&apos;S TALK ➔</>}
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </form>
                ) : (
                  <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-24 h-24 bg-[#FF1493]/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-[#FF1493]/20">
                      <CheckCircle2 size={48} className="text-[#FF1493]" />
                    </div>
                    <h3 className="text-3xl font-black uppercase tracking-widest mb-4 text-[#1d1d1f]">INITIALIZED.</h3>
                    <p className="text-slate-500 mb-12">Strategic intake complete. Redirecting to initialization calendar...</p>
                    <div className="w-32 h-1 px-1 bg-slate-100 mx-auto rounded-full overflow-hidden">
                      <motion.div initial={{ x: -100 }} animate={{ x: 100 }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }} className="w-full h-full bg-[#FF1493]" />
                    </div>
                  </motion.div>
                )}
              </div>
            </Reveal>
          </div>

          {/* Lead Counter Footer */}
          <div className="mt-32 border-t border-slate-200 pt-16 text-center">
            <Reveal>
              <div className="inline-flex flex-col items-center">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em] mb-4">Live Ecosystem Metric</div>
                <div className="text-5xl md:text-7xl font-display font-black text-[#1d1d1f] tabular-nums">
                  {counter.toLocaleString()}
                </div>
                <div className="text-sm font-bold text-[#FF1493] uppercase tracking-widest mt-4">Total Leads Recovered via AI</div>
                <div className="mt-8 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-[9px] font-black uppercase tracking-widest text-[#86868b]">System Performance: Optimal</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default SprintDiscovery;
