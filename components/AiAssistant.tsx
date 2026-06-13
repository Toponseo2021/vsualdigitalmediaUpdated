import React, { useState, useRef, useEffect, useMemo } from 'react';
import { MessageSquare, X, Send, Sparkles, Loader2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { motion, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';
import { createChatSession, sendMessageToGemini } from '../services/geminiService';
import { ChatMessage } from '../types';
import { Chat } from '@google/genai';

const MagneticButton: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  repelRadius?: number;
  repelStrength?: number;
  id: string;
}> = ({ children, onClick, className, repelRadius = 150, repelStrength = 40, id }) => {
  const x = useSpring(0, { stiffness: 150, damping: 15 });
  const y = useSpring(0, { stiffness: 150, damping: 15 });
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distX = e.clientX - centerX;
      const distY = e.clientY - centerY;
      const distance = Math.sqrt(distX * distX + distY * distY);

      if (distance < repelRadius) {
        // Calculate push direction (opposite to mouse)
        const angle = Math.atan2(distY, distX);
        const pushX = Math.cos(angle + Math.PI) * (repelRadius - distance) * (repelStrength / repelRadius);
        const pushY = Math.sin(angle + Math.PI) * (repelRadius - distance) * (repelStrength / repelRadius);

        // Limit the push to stay within bounds
        x.set(pushX);
        y.set(pushY);
      } else {
        x.set(0);
        y.set(0);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [repelRadius, repelStrength, x, y]);

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      className={className}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};

const ParticleWeb: React.FC<{ buttonRefs: React.RefObject<HTMLElement>[] }> = ({ buttonRefs }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const render = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const points: { x: number, y: number }[] = [];

      buttonRefs.forEach(ref => {
        if (ref.current) {
          const rect = ref.current.getBoundingClientRect();
          points.push({
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2
          });
        }
      });

      if (points.length >= 2) {
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length; i++) {
          ctx.lineTo(points[i].x, points[i].y);
        }
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.lineWidth = 1;
        ctx.setLineDash([5, 5]);
        ctx.stroke();

        // Draw some extra geometric lines around the buttons
        points.forEach(p => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 60, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
          ctx.setLineDash([]);
          ctx.stroke();
        });
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [buttonRefs]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-40"
    />
  );
};

interface AiAssistantProps {
  isIntroDone: boolean;
}

const AiAssistant: React.FC<AiAssistantProps> = ({ isIntroDone }) => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [showWidget, setShowWidget] = useState(false);
  const bookRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { 
      role: 'model', 
      text: 'Welcome to the Architect’s desk. We build high-level neural networks for businesses. Are you ready to initiate the Rapid Execution sequence for your territory?\n\n[START A PROJECT](/sprint) [BUILD MINE](/#crm)' 
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatSessionRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isIntroDone) {
      const timer = setTimeout(() => {
        setShowWidget(true);
      }, 500);
      return () => clearTimeout(timer);
    } else {
      setShowWidget(false);
    }
  }, [isIntroDone]);

  useEffect(() => {
    if (isOpen && !chatSessionRef.current) {
      chatSessionRef.current = createChatSession();
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (text?: string) => {
    const messageText = text || inputValue;
    if (!messageText.trim() || !chatSessionRef.current) return;

    const userMsg: ChatMessage = { role: 'user', text: messageText };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      const responseText = await sendMessageToGemini(chatSessionRef.current, userMsg.text);
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "I'm having trouble connecting right now. Please try again later.", isError: true }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Custom component for Markdown links to render them as buttons
  const MarkdownLink = ({ href, children }: any) => {
    const isSprint = href === '/sprint';
    const isCrm = href === '/#crm';
    const isPortal = href === '/portal';

    if (isSprint || isCrm || isPortal) {
      return (
          <button
            onClick={(e) => {
              e.preventDefault();
              if (isSprint) window.location.href = '#/sprint';
              else if (isCrm) window.location.href = '#/crm'; // Assuming HashRouter and crm is an ID on Home
              else if (isPortal) window.location.href = '#/portal';
            }}
            className={`inline-block mt-2 mr-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all neon-hover-text ${
              isSprint || isPortal
                ? 'bg-[#FF1493] hover:bg-[#D5117E] text-white shadow-lg shadow-[#FF1493]/20' 
                : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
            }`}
          >
            {children}
          </button>
      );
    }

    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline">
        {children}
      </a>
    );
  };

  return (
    <>
      {/* Custom Styles for the High-Contrast Solid AI Architect Tab */}
      <style>{`
        /* 1. Snappy Easing & Layout Framework */
        .plush-ai-tab {
          position: fixed;
          right: 0;
          top: 40%;
          background-color: #ff1393;
          border-radius: 24px 0 0 24px;
          padding: 24px 14px;
          cursor: pointer;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
          box-shadow: -4px 10px 30px rgba(255, 19, 147, 0.3);
          transform: translateX(15px);
          /* Snappy premium deceleration profile */
          transition: transform 0.32s cubic-bezier(0.15, 0.85, 0.35, 1);
          z-index: 5000;
          border: none;
          outline: none;
        }

        /* Snappy Glide Effect on Hover */
        .plush-ai-tab:hover {
          transform: translateX(0px);
          box-shadow: -8px 12px 40px rgba(255, 19, 147, 0.5);
        }

        /* 2. Typography & Interface Styling */
        .tab-content {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
        }

        .vertical-text {
          writing-mode: vertical-rl;
          text-orientation: mixed;
          color: #ffffff;
          font-family: sans-serif;
          font-weight: 700;
          letter-spacing: 0.15em;
          font-size: 13px;
        }

        .star-icon {
          width: 18px;
          height: 18px;
          color: #ffffff;
        }
      `}</style>

      <AnimatePresence>
        {showWidget && !isOpen && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="plush-ai-tab"
          >
            {/* Active Text/Icon Content Layer */}
            <div className="tab-content">
              <span className="vertical-text">AI ARCHITECT</span>
              {/* Custom 4-Point Star Glyph with Bottom-Left Accent Circle */}
              <svg className="star-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 3 Q12 12 21 12 Q12 12 12 21 Q12 12 3 12 Q12 12 12 3 Z" />
                <circle cx="6" cy="18" r="1.5" />
              </svg>
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[9999]"
            />

            {/* Side Console Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
              className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-[#000000] border-l-[3px] border-[#FF1493] z-[10000] shadow-[-20px_0_50px_rgba(0,0,0,0.5)] flex flex-col"
            >
              {/* Close Button Top Left */}
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-6 left-6 z-10 text-white/40 hover:text-[#FF1493] transition-colors p-2 rounded-full hover:bg-white/5"
              >
                <X size={24} />
              </button>

              {/* Header with Logo */}
              <div className="pt-20 pb-8 px-8 border-b border-white/5 bg-gradient-to-b from-[#FF1493]/10 to-transparent">
                <div className="flex flex-col items-center gap-4">
                  <svg viewBox="0 0 144 144" className="w-12 h-12 drop-shadow-[0_0_15px_rgba(255,20,147,0.6)]" xmlns="http://www.w3.org/2000/svg">
                    <polygon fill="#FF1493" points="41.66,143.61 0.32,143.61 0.37,0.59" />
                    <polygon fill="#FF1493" points="143.68,0.34 102.39,143.36 143.72,143.36" />
                    <polygon fill="#FF1493" points="71.46,98.11 93.64,36.18 87.29,39.32 95.96,0.57 47.65,0.57 62.18,73.05 67.34,68.55" />
                  </svg>
                  <div className="text-center">
                    <h3 className="font-display font-black text-white tracking-[0.2em] text-sm uppercase neon-hover-text">VSUAL<span className="font-light">digitalmedia</span></h3>
                    <p className="text-[10px] text-[#FF1493] font-black uppercase tracking-[0.4em] mt-2 flex items-center justify-center gap-2">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                      AI Architect Active
                    </p>
                  </div>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-grow overflow-y-auto px-6 py-8 space-y-6 scrollbar-thin scrollbar-thumb-[#FF1493]/20">
                {messages.map((msg, idx) => {
                  if (idx === 0 && msg.role === 'model') {
                    return (
                      <div key={idx} className="flex justify-start w-full">
                        {/* 🟢 AIAgentCommandCenter */}
                        <div className="relative bg-zinc-950/95 border border-zinc-800/80 rounded-3xl p-6 max-w-sm w-full backdrop-blur-xl shadow-2xl overflow-hidden select-none">
                          
                          {/* 🟢 TOP LAYER: LIVE OPERATOR STATUS INFRASTRUCTURE */}
                          <div className="flex items-center justify-between border-b border-zinc-900 pb-4 mb-5">
                            
                            {/* Active Pulse & Verification */}
                            <div className="flex items-center gap-2.5">
                              <div className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                              </div>
                              <div className="flex flex-col">
                                <span className="text-[10px] font-black tracking-widest text-emerald-400 uppercase leading-none">
                                  Live Network Active
                                </span>
                                <span className="text-[9px] font-bold text-zinc-500 uppercase mt-0.5 tracking-wider">
                                  Human Over-watch Mode
                                </span>
                              </div>
                            </div>

                            {/* Dynamic Operator Avatar Stack (Proves real people are here!) */}
                            <div className="flex -space-x-2 overflow-hidden">
                              <div className="w-6 h-6 rounded-full bg-zinc-800 border-2 border-zinc-950 flex items-center justify-center text-[9px] font-black text-white uppercase ring-1 ring-zinc-800">
                                OP
                              </div>
                              <div className="w-6 h-6 rounded-full bg-pink-600 border-2 border-zinc-950 flex items-center justify-center text-[9px] font-black text-white uppercase ring-1 ring-pink-500/30">
                                AI
                              </div>
                            </div>
                          </div>

                          {/* 💬 SYSTEM LOG & MESSAGING PANEL */}
                          <div className="space-y-4 mb-6">
                            <div className="flex items-start gap-3">
                              {/* Neon Identity Tag */}
                              <div className="bg-pink-950/40 border border-pink-500/20 text-pink-400 text-[9px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider mt-0.5">
                                Architect
                              </div>
                              <div className="space-y-2.5">
                                <p className="text-sm font-semibold text-zinc-200 leading-relaxed m-0">
                                  Welcome to the VSUAL Command Center. Our AI Strategy Engine is ready to instantly blueprint your custom website, lead-generation system, and automation roadmap. Start below—our design desk will review your generated strategy live as you submit it.
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* 🚀 CALL TO ACTIONS: Focused & Direct */}
                          <div className="space-y-3">
                            <button 
                              type="button" 
                              onClick={() => {
                                navigate('/build');
                                setIsOpen(false);
                              }}
                              className="w-full bg-pink-600 hover:bg-pink-500 text-white font-black tracking-widest text-xs uppercase py-4 rounded-xl transition-all duration-200 shadow-lg shadow-pink-600/10 active:scale-[0.99] cursor-pointer"
                            >
                              BUILD YOUR SYSTEM PROPOSAL ➔
                            </button>
                          </div>

                          {/* 🔒 SECURITY FOOTER */}
                          <div className="mt-5 pt-3 border-t border-zinc-900 flex items-center justify-center gap-1.5 text-[9px] text-zinc-600 font-medium uppercase tracking-wider">
                            <span>End-to-End Encrypted Tunnel</span>
                            <span>•</span>
                            <span>Managed by VSUAL</span>
                          </div>

                        </div>
                      </div>
                    );
                  }

                  return (
                    <div 
                      key={idx} 
                      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div 
                        className={`max-w-[90%] rounded-2xl px-5 py-4 text-sm leading-relaxed ${
                          msg.role === 'user' 
                            ? 'bg-[#FF1493] text-white rounded-tr-sm shadow-lg shadow-[#FF1493]/20' 
                            : 'bg-white/5 text-slate-100 rounded-tl-sm border border-white/10 backdrop-blur-md'
                        } ${msg.isError ? 'bg-red-900/40 border-red-800 text-red-200' : ''}`}
                      >
                        <div className="prose prose-invert prose-sm max-w-none">
                          <ReactMarkdown 
                            components={{
                              a: MarkdownLink
                            }}
                          >
                            {msg.text}
                          </ReactMarkdown>
                        </div>
                      </div>
                    </div>
                  );
                })}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white/5 rounded-2xl rounded-tl-sm px-5 py-4 border border-white/10">
                      <Loader2 className="w-5 h-5 animate-spin text-[#FF1493]" />
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-6 bg-black border-t border-white/5">
                <div className="relative">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder="Type your business name or what you want to build..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl pl-5 pr-14 py-4 text-sm text-white focus:outline-none focus:border-[#FF1493] transition-all placeholder-white/20"
                  />
                  <button 
                    onClick={() => handleSend()}
                    disabled={isLoading || !inputValue.trim()}
                    className="absolute right-2 top-2 bottom-2 px-4 bg-[#FF1493] hover:bg-[#D5117E] disabled:opacity-50 text-white rounded-xl transition-all shadow-lg shadow-[#FF1493]/20"
                  >
                    <Send size={18} />
                  </button>
                </div>
                <p className="text-[9px] text-center text-white/20 font-black uppercase tracking-[0.2em] mt-4">
                  Powered by VSUAL Neural Engine v4.0
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default AiAssistant;