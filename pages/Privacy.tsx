import React from 'react';
import { motion } from 'framer-motion';
import Layout from '../components/Layout';
import { Reveal } from '../components/Reveal';

const Privacy: React.FC = () => {
  return (
    <Layout>
      <div className="min-h-screen bg-black text-slate-300 relative overflow-hidden flex flex-col justify-center">
        {/* Subtle background gradient glow */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-[#FF1493]/10 to-transparent rounded-full blur-[100px] pointer-events-none -z-10"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-bl from-[#FF1493]/5 to-transparent rounded-full blur-[120px] pointer-events-none -z-10"></div>

        <div className="max-w-4xl mx-auto px-6 sm:px-8 w-full relative z-[20] py-32 flex-grow">
          <div className="border-b border-white/10 pb-12 mb-16">
            <Reveal>
              <div className="text-[10px] font-mono font-black uppercase tracking-[0.3em] text-[#FF1493] mb-4">
                LEGAL COMPLIANCE
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 id="privacy-title" className="text-4xl md:text-6xl font-display font-black text-white mb-6 uppercase tracking-tight">
                PRIVACY POLICY
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="flex items-center gap-2 text-xs font-mono text-slate-500 uppercase tracking-widest">
                <span>Last Updated:</span>
                <span className="text-white hover:text-[#FF1493] transition-colors">June 1, 2026</span>
              </div>
            </Reveal>
          </div>

          <div className="space-y-12 text-slate-300 leading-relaxed font-sans text-sm md:text-base">
            <Reveal delay={0.3}>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl relative overflow-hidden group hover:border-[#FF1493]/30 transition-colors">
                <div className="absolute top-0 left-0 w-1 h-full bg-[#FF1493]"></div>
                <p className="font-display text-slate-200">
                  At <strong>VSUALdigitalmedia</strong>, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our <strong>NXL BYLDR</strong> revenue performance systems. Please read this policy carefully. By using our services, you consent to the data practices described in this policy.
                </p>
              </div>
            </Reveal>

            {/* Section 1 */}
            <Reveal delay={0.4}>
              <div id="privacy-section-1" className="space-y-4">
                <h2 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight flex items-center gap-3">
                  <span className="text-[#FF1493] font-mono text-lg">01.</span> Information We Collect
                </h2>
                <p className="text-slate-400">
                  We may collect the following types of information when you use our platform:
                </p>
                <ul className="space-y-4 pl-4 border-l border-white/5 mt-4">
                  <li className="relative pl-6">
                    <span className="absolute left-0 top-2 w-2 h-2 bg-[#FF1493] rounded-full"></span>
                    <strong className="text-white">Personal & Business Information:</strong> Your name, business name, email address, direct cell phone number, and commercial billing addresses when setting up customized client portfolios.
                  </li>
                  <li className="relative pl-6">
                    <span className="absolute left-0 top-2 w-2 h-2 bg-[#FF1493] rounded-full"></span>
                    <strong className="text-white">System Architecture Request Data:</strong> Specific operational details regarding your local corporate structure, target service category markets, promotional tracking setups, or asset configurations uploaded directly into our client panels.
                  </li>
                  <li className="relative pl-6">
                    <span className="absolute left-0 top-2 w-2 h-2 bg-[#FF1493] rounded-full"></span>
                    <strong className="text-white">Analytical & Usage Data:</strong> Information about how you interact with our website and tools, including pages visited, time spent, browser type, device information, and IP address.
                  </li>
                  <li className="relative pl-6">
                    <span className="absolute left-0 top-2 w-2 h-2 bg-[#FF1493] rounded-full"></span>
                    <strong className="text-white">Corporate Communication Records:</strong> Secure records of strategy inquiries, configuration blueprints, or direct updates facilitated between our operations command seat and your designated team.
                  </li>
                </ul>
              </div>
            </Reveal>

            {/* Section 2 */}
            <Reveal delay={0.45}>
              <div id="privacy-section-2" className="space-y-4 pt-4 border-t border-white/5">
                <h2 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight flex items-center gap-3">
                  <span className="text-[#FF1493] font-mono text-lg">02.</span> How We Use Your Information
                </h2>
                <p className="text-slate-400">
                  We use the information we collect strictly to fulfill designated performance revenue provisions:
                </p>
                <ul className="space-y-4 pl-4 border-l border-white/5 mt-4">
                  <li className="relative pl-6">
                    <span className="absolute left-0 top-2 w-2 h-2 bg-[#FF1493] rounded-full"></span>
                    To design, test, build, and deploy high-authority custom multi-channel brand layouts and automated client systems.
                  </li>
                  <li className="relative pl-6">
                    <span className="absolute left-0 top-2 w-2 h-2 bg-[#FF1493] rounded-full"></span>
                    To coordinate precise platform configurations, operational audit deliverables, and setup evaluations.
                  </li>
                  <li className="relative pl-6">
                    <span className="absolute left-0 top-2 w-2 h-2 bg-[#FF1493] rounded-full"></span>
                    To scale system analytics tracking metrics and upgrade responsive interaction workflows based on client performance outcomes.
                  </li>
                  <li className="relative pl-6">
                    <span className="absolute left-0 top-2 w-2 h-2 bg-[#FF1493] rounded-full"></span>
                    To safely deploy core communication routing engines, localized ad campaign funnels, and automated CRM pipelines.
                  </li>
                  <li className="relative pl-6">
                    <span className="absolute left-0 top-2 w-2 h-2 bg-[#FF1493] rounded-full"></span>
                    To evaluate system integrity benchmarks, safeguard data transmissions, and eliminate illegal cross-traffic exploits or term violations.
                  </li>
                </ul>
              </div>
            </Reveal>

            {/* Section 3 */}
            <Reveal delay={0.5}>
              <div id="privacy-section-3" className="space-y-4 pt-4 border-t border-white/5">
                <h2 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight flex items-center gap-3">
                  <span className="text-[#FF1493] font-mono text-lg">03.</span> Information Sharing
                </h2>
                <p className="text-slate-400">
                  We take your privacy seriously and are completely transparent about how your information may be shared:
                </p>
                <ul className="space-y-4 pl-4 border-l border-white/5 mt-4">
                  <li className="relative pl-6">
                    <span className="absolute left-0 top-2 w-2 h-2 bg-[#FF1493] rounded-full"></span>
                    <strong className="text-white">Zero Broker Distribution:</strong> VSUALdigitalmedia will never sell, lease, exchange, or rent your corporate information or client profiles to independent data brokers, outside marketing agencies, or third-party advertisers.
                  </li>
                  <li className="relative pl-6">
                    <span className="absolute left-0 top-2 w-2 h-2 bg-[#FF1493] rounded-full"></span>
                    <strong className="text-white">Infrastructure Integration:</strong> Information points may interact safely with trusted technical sub-processors (including server hosting systems, SMS/Email communication delivery gateways, and cloud databases) managed under strict confidentiality agreements.
                  </li>
                  <li className="relative pl-6">
                    <span className="absolute left-0 top-2 w-2 h-2 bg-[#FF1493] rounded-full"></span>
                    <strong className="text-white">Legal Framework Protections:</strong> Data records may be processed if mandatory to fulfill local, state, or federal statutory compliance commands, legitimate court discovery orders, or immediate protective security overrides.
                  </li>
                </ul>
              </div>
            </Reveal>

            {/* Section 4 */}
            <Reveal delay={0.55}>
              <div id="privacy-section-4" className="space-y-4 pt-4 border-t border-white/5">
                <h2 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight flex items-center gap-3">
                  <span className="text-[#FF1493] font-mono text-lg">04.</span> Data Security
                </h2>
                <p className="text-slate-400">
                  We implement industry-standard security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. These measures include encrypted data transmission (SSL/TLS), secure server infrastructure, regular security audits, and restricted access to personal information. While we strive to protect your data, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
                </p>
              </div>
            </Reveal>

            {/* Section 5 */}
            <Reveal delay={0.6}>
              <div id="privacy-section-5" className="space-y-4 pt-4 border-t border-white/5">
                <h2 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight flex items-center gap-3">
                  <span className="text-[#FF1493] font-mono text-lg">05.</span> Your Rights
                </h2>
                <p className="text-slate-400">
                  You have the following rights regarding your personal information:
                </p>
                <ul className="space-y-4 pl-4 border-l border-white/5 mt-4">
                  <li className="relative pl-6">
                    <span className="absolute left-0 top-2 w-2 h-2 bg-[#FF1493] rounded-full"></span>
                    <strong className="text-white">Access:</strong> You may request a copy of the specific operational profile information retained inside our databases.
                  </li>
                  <li className="relative pl-6">
                    <span className="absolute left-0 top-2 w-2 h-2 bg-[#FF1493] rounded-full"></span>
                    <strong className="text-white">Correction:</strong> You can initiate dynamic modifications to mismatched, updated, or invalid profile data points instantly.
                  </li>
                  <li className="relative pl-6">
                    <span className="absolute left-0 top-2 w-2 h-2 bg-[#FF1493] rounded-full"></span>
                    <strong className="text-white">Deletion:</strong> You may request that we delete your personal information, subject to certain legal exceptions or active billing requirements.
                  </li>
                  <li className="relative pl-6">
                    <span className="absolute left-0 top-2 w-2 h-2 bg-[#FF1493] rounded-full"></span>
                    <strong className="text-white">Opt-Out:</strong> You may opt out of marketing communications at any time by clicking the unsubscribe link in our emails or contacting us directly.
                  </li>
                </ul>
              </div>
            </Reveal>

            {/* Section 6 */}
            <Reveal delay={0.65}>
              <div id="privacy-section-6" className="space-y-6 pt-4 border-t border-white/5">
                <h2 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight flex items-center gap-3">
                  <span className="text-[#FF1493] font-mono text-lg">06.</span> Contact Us
                </h2>
                <p className="text-slate-400">
                  If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please reach out to us:
                </p>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-4 font-display">
                  <div className="text-white font-bold tracking-wide uppercase">VSUALdigitalmedia</div>
                  <div className="text-sm space-y-2 text-slate-300">
                    <div>
                      <span className="text-slate-500 font-mono block text-xs uppercase tracking-wider">Email</span>
                      <a href="mailto:info.vsualdm@gmail.com" className="text-white hover:text-[#FF1493] transition-colors">info.vsualdm@gmail.com</a>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                      <div>
                        <span className="text-slate-500 font-mono block text-xs uppercase tracking-wider">LA Office</span>
                        <div className="text-slate-300">12510 Mc Cann Dr.,<br/>Santa Fe Springs, CA 90670, United States</div>
                      </div>
                      <div>
                        <span className="text-slate-500 font-mono block text-xs uppercase tracking-wider">OC Office</span>
                        <div className="text-slate-300">Irvine Spectrum Center,<br/>Irvine, CA 92618, United States</div>
                      </div>
                    </div>
                    <div className="pt-2">
                      <span className="text-slate-500 font-mono block text-xs uppercase tracking-wider">Phone</span>
                      <a href="tel:+15629440500" className="text-white hover:text-[#FF1493] transition-colors">+1 (562) 944-0500</a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Privacy;
