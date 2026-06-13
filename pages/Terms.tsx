import React from 'react';
import { motion } from 'framer-motion';
import Layout from '../components/Layout';
import { Reveal } from '../components/Reveal';

const Terms: React.FC = () => {
  return (
    <Layout>
      <div className="min-h-screen bg-black text-slate-300 relative overflow-hidden flex flex-col justify-center">
        {/* Subtle background gradient glow */}
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-tl from-[#FF1493]/10 to-transparent rounded-full blur-[100px] pointer-events-none -z-10"></div>
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-[#FF1493]/5 to-transparent rounded-full blur-[120px] pointer-events-none -z-10"></div>

        <div className="max-w-4xl mx-auto px-6 sm:px-8 w-full relative z-[20] py-32 flex-grow">
          <div className="border-b border-white/10 pb-12 mb-16">
            <Reveal>
              <div className="text-[10px] font-mono font-black uppercase tracking-[0.3em] text-[#FF1493] mb-4">
                LEGAL AGREEMENTS
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 id="terms-title" className="text-4xl md:text-6xl font-display font-black text-white mb-6 uppercase tracking-tight">
                TERMS OF SERVICE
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
                  Welcome to <strong>VSUALdigitalmedia</strong>. These Terms of Service (&quot;Terms&quot;) govern your use of our website, layout platforms, system endpoints, and the proprietary <strong>NXL BYLDR</strong> software systems. By accessing or using our services, you agree to be bound by these Terms. If you do not agree to these Terms, please do not use our platform.
                </p>
              </div>
            </Reveal>

            {/* Section 1 */}
            <Reveal delay={0.4}>
              <div id="terms-section-1" className="space-y-4">
                <h2 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight flex items-center gap-3">
                  <span className="text-[#FF1493] font-mono text-lg">01.</span> Acceptance of Terms
                </h2>
                <p className="text-slate-400">
                  By accessing the VSUALdigitalmedia website, signing setup proposals, or operating inside our dedicated client command centers, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service, as well as our Privacy Policy. These Terms apply to all visitors, commercial clients, corporate partners, and system managers. We reserve the right to refuse service to anyone for any reason at any time.
                </p>
              </div>
            </Reveal>

            {/* Section 2 */}
            <Reveal delay={0.45}>
              <div id="terms-section-2" className="space-y-4 pt-4 border-t border-white/5">
                <h2 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight flex items-center gap-3">
                  <span className="text-[#FF1493] font-mono text-lg">02.</span> Service &amp; System Description
                </h2>
                <p className="text-slate-400">
                  VSUALdigitalmedia architectures high-performance, multi-channel business identities, digital marketing systems, and automated communication pipelines via the <strong className="text-white">NXL BYLDR</strong> CRM framework. All specific setups, active recurring package tiers, standalone flat development parameters, and system manifests are managed via independent proposal estimates issued exclusively to individual clients.
                </p>
                <p className="text-slate-400">
                  We do not directly perform manual trade labors. Final project agreements, expectations, and deliverables are dictated entirely by the custom estimate documentation authorized between the client and VSUALdigitalmedia.
                </p>
              </div>
            </Reveal>

            {/* Section 3 */}
            <Reveal delay={0.5}>
              <div id="terms-section-3" className="space-y-4 pt-4 border-t border-white/5">
                <h2 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight flex items-center gap-3">
                  <span className="text-[#FF1493] font-mono text-lg">03.</span> User Responsibilities
                </h2>
                <p className="text-slate-400">
                  When using our platform, you agree to:
                </p>
                <ul className="space-y-4 pl-4 border-l border-white/5 mt-4">
                  <li className="relative pl-6">
                    <span className="absolute left-0 top-2 w-2 h-2 bg-[#FF1493] rounded-full"></span>
                    Provide accurate, truthful, and complete business data indicators when submitting requests or creating an account.
                  </li>
                  <li className="relative pl-6">
                    <span className="absolute left-0 top-2 w-2 h-2 bg-[#FF1493] rounded-full"></span>
                    Not use the platform or deployed systems for any fraudulent, deceptive, or unlawful purpose.
                  </li>
                  <li className="relative pl-6">
                    <span className="absolute left-0 top-2 w-2 h-2 bg-[#FF1493] rounded-full"></span>
                    Not attempt to bypass, disable, perform cross-site scripting actions, or interfere with the platform&apos;s security features, network hosts, or functionality.
                  </li>
                  <li className="relative pl-6">
                    <span className="absolute left-0 top-2 w-2 h-2 bg-[#FF1493] rounded-full"></span>
                    Maintain complete professional accountability for operational media components, assets, and copywriting themes authorized under your individual corporate approval.
                  </li>
                </ul>
              </div>
            </Reveal>

            {/* Section 4 */}
            <Reveal delay={0.55}>
              <div id="terms-section-4" className="space-y-4 pt-4 border-t border-white/5">
                <h2 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight flex items-center gap-3">
                  <span className="text-[#FF1493] font-mono text-lg">04.</span> System Performance &amp; Disclaimers
                </h2>
                <p className="text-slate-400">
                  Although our systems are meticulously constructed to eliminate lead fragmentation and maximize consumer visibility, VSUALdigitalmedia provides no arbitrary promises or explicit performance warranties regarding fluctuating commercial market factors, real-time lead volumes, or static conversion percentages. Final transaction volumes rely entirely on the client’s internal industry pricing setups, call-back speeds, local reputation metrics, and marketplace variables.
                </p>
              </div>
            </Reveal>

            {/* Section 5 */}
            <Reveal delay={0.6}>
              <div id="terms-section-5" className="space-y-4 pt-4 border-t border-white/5">
                <h2 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight flex items-center gap-3">
                  <span className="text-[#FF1493] font-mono text-lg">05.</span> Limitation of Liability
                </h2>
                <p className="text-slate-400">
                  To the fullest extent permitted by applicable law, VSUALdigitalmedia, its officers, directors, employees, agents, and affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or goodwill, arising out of or related to your use of or inability to use the platform. Our total liability to you for any claims arising from these Terms shall not exceed the collective capital sums explicitly delivered by you to VSUALdigitalmedia during the twelve (12) initial months preceding the claim.
                </p>
              </div>
            </Reveal>

            {/* Section 6 */}
            <Reveal delay={0.65}>
              <div id="terms-section-6" className="space-y-4 pt-4 border-t border-white/5">
                <h2 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight flex items-center gap-3">
                  <span className="text-[#FF1493] font-mono text-lg">06.</span> Changes to Terms
                </h2>
                <p className="text-slate-400">
                  We reserve the right to modify, amend, or update these Terms of Service at any time at our sole discretion. When we make changes, we will update the &quot;Last Updated&quot; date at the top of this page. Your continued use of the platform after any changes to these Terms constitutes your acceptance of the revised Terms.
                </p>
              </div>
            </Reveal>

            {/* Section 7 */}
            <Reveal delay={0.7}>
              <div id="terms-section-7" className="space-y-6 pt-4 border-t border-white/5">
                <h2 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight flex items-center gap-3">
                  <span className="text-[#FF1493] font-mono text-lg">07.</span> Contact &amp; Jurisdiction
                </h2>
                <p className="text-slate-400">
                  If you have any questions about these Terms of Service or need assistance, please contact us:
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

                <p className="text-slate-400 text-sm mt-6">
                  These Terms of Service shall be governed by and construed in accordance with the laws of the State of California, without regard to its conflict of law provisions. Any disputes arising under these Terms shall be resolved in the courts of California.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Terms;
