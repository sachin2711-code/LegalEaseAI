import React from 'react';
import { Shield, Scale, Search, FileText, BarChart3, MessageSquare, Map, Zap, CheckCircle } from 'lucide-react';

const LandingPage = ({ onExplore }) => {
  return (
    <div className="relative overflow-hidden">
      {/* ─── HERO SECTION ─── */}
      <section className="relative min-h-screen flex items-center pt-20">
        {/* Hero Background Effects */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_60%_40%,rgba(201,168,76,0.06)_0%,transparent_70%)]"></div>
          <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(var(--cream)_1px,transparent_1px),linear-gradient(90deg,var(--cream)_1px,transparent_1px)] bg-[size:80px_80px]"></div>
        </div>

        <div className="container mx-auto px-10 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-8 animate-fade-in">
                <div className="w-10 h-[1px] bg-[#c9a84c]"></div>
                <span className="text-xs font-medium tracking-[0.15em] uppercase text-[#c9a84c]">
                  Agentic AI · Legal Intelligence · 2026
                </span>
              </div>
              
              <h1 className="text-6xl lg:text-8xl font-serif font-semibold leading-[1.1] mb-8">
                Justice,<br />
                <span className="italic text-[#c9a84c]">Simplified</span><br />
                by Intelligence
              </h1>

              <p className="text-lg text-[#7a8399] leading-relaxed mb-10 max-w-xl">
                LegalEase AI transforms complex legal documents into clear, actionable intelligence — 
                powered by a team of specialized AI agents that reason and collaborate.
              </p>

              <div className="flex flex-wrap gap-4 items-center">
                <button 
                  onClick={onExplore}
                  className="bg-[#c9a84c] text-[#0a0f1e] px-8 py-3.5 rounded-full font-medium hover:bg-[#e8c97a] transition-all transform hover:-translate-y-0.5"
                >
                  Explore Dashboard →
                </button>
                <a href="#features" className="px-8 py-3.5 rounded-full border border-white/10 hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all">
                  See How It Works
                </a>
              </div>

              {/* Stats */}
              <div className="flex gap-12 mt-16 pt-12 border-t border-white/10">
                <StatItem num="10+" label="AI Agents" />
                <StatItem num="4" label="Doc Types" />
                <StatItem num="16wk" label="Roadmap" />
              </div>
            </div>

            {/* Hero Visual (Mock Card) */}
            <div className="hidden lg:block">
              <div className="bg-[#111828] border border-white/10 rounded-2xl overflow-hidden shadow-2xl transform rotate-2">
                <div className="bg-[#1a2540] p-4 flex gap-2 border-b border-white/10">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white/10">
                    <FileText size={16} className="text-[#c9a84c]" />
                    <span className="text-sm font-medium">Employment_Contract_2026.pdf</span>
                  </div>
                  <div className="space-y-4">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[#7a8399]">Risk Analysis</div>
                    <MockRiskBar label="Non-compete" pct="75%" color="bg-red-500" />
                    <MockRiskBar label="Termination" pct="45%" color="bg-amber-500" />
                  </div>
                  <div className="mt-8 p-4 bg-white/5 rounded-lg border-l-2 border-[#c9a84c] text-xs leading-relaxed text-[#7a8399]">
                    ⚠ Non-compete clause extends to 24 months — significantly above industry standard. Recommend negotiation.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FEATURES SECTION ─── */}
      <section id="features" className="py-24 bg-[#0a0f1e]">
        <div className="container mx-auto px-10">
          <div className="mb-16">
            <span className="px-3 py-1 rounded-full border border-[#c9a84c]/30 bg-[#c9a84c]/10 text-[#c9a84c] text-[10px] font-bold uppercase tracking-widest">
              Core Capabilities
            </span>
            <h2 className="text-4xl lg:text-5xl font-serif mt-6">
              More than analysis. <br />
              <span className="italic text-[#c9a84c]">Actionable intelligence.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard 
              icon={<Search size={20} />} 
              title="Intelligent Classification" 
              desc="Automatically identifies rent agreements, FIRs, and contracts, routing to specialized pipelines." 
            />
            <FeatureCard 
              icon={<Shield size={20} />} 
              title="Red Flag Detection" 
              desc="Detects hidden risks like unlimited liability and compliance gaps far beyond keyword matching." 
            />
            <FeatureCard 
              icon={<Map size={20} />} 
              title="Dynamic Roadmaps" 
              desc="Step-by-step action plans based on your role, jurisdiction, and document deadlines." 
            />
          </div>
        </div>
      </section>
    </div>
  );
};

// Helper Components
const StatItem = ({ num, label }) => (
  <div>
    <div className="text-4xl font-serif font-semibold">{num}</div>
    <div className="text-xs text-[#7a8399] mt-1 uppercase tracking-wider">{label}</div>
  </div>
);

const FeatureCard = ({ icon, title, desc }) => (
  <div className="p-8 bg-[#111828] border border-white/10 rounded-2xl hover:border-[#c9a84c]/50 transition-all group">
    <div className="w-12 h-12 rounded-xl bg-[#c9a84c]/10 border border-[#c9a84c]/20 flex items-center justify-center text-[#c9a84c] mb-6 group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h3 className="text-lg font-medium mb-3">{title}</h3>
    <p className="text-sm text-[#7a8399] leading-relaxed">{desc}</p>
  </div>
);

const MockRiskBar = ({ label, pct, color }) => (
  <div className="flex items-center gap-4">
    <span className="text-[12px] text-[#7a8399] w-20">{label}</span>
    <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
      <div className={`h-full ${color}`} style={{ width: pct }}></div>
    </div>
    <span className="text-[10px] text-[#7a8399]">{pct}</span>
  </div>
);

export default LandingPage;