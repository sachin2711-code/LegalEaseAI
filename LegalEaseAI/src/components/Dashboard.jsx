import React, { useState } from 'react';
import { 
  LayoutDashboard, FileText, Search, MessageSquare, 
  BarChart3, Map, Scale, ShieldCheck, UploadCloud, Send 
} from 'lucide-react';

const Dashboard = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [showPanel, setShowPanel] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', text: "Hello! I've completed analyzing your employment contract. I found 6 red flags including a potentially non-compliant termination clause.", citation: "↳ Analysis based on Indian Labour Law 2021" }
  ]);
  const [input, setInput] = useState("");

  const startAnalysis = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setShowPanel(true);
    }, 1500);
  };

  const handleSend = () => {
    if(!input.trim()) return;
    const newMessages = [...messages, { role: 'user', text: input }];
    setMessages(newMessages);
    setInput("");
    
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'ai', 
        text: "Based on Section 27 of the Indian Contract Act, this non-compete clause is likely unenforceable.",
        citation: "↳ Source: Indian Contract Act §27"
      }]);
    }, 800);
  };

  return (
    <div className="flex h-screen bg-[#0d1220]">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0a0f1e] border-r border-white/10 flex flex-col p-6">
        <div className="text-2xl font-serif font-semibold mb-10">LegalEase<span className="text-[#c9a84c]">AI</span></div>
        <nav className="space-y-2 flex-1">
          <NavItem icon={<LayoutDashboard size={18}/>} label="Dashboard" active />
          <NavItem icon={<FileText size={18}/>} label="Documents" />
          <NavItem icon={<Search size={18}/>} label="Analysis" />
          <NavItem icon={<MessageSquare size={18}/>} label="Q&A" />
        </nav>
        <div className="bg-white/5 p-4 rounded-xl flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#c9a84c]/20 flex items-center justify-center text-[#c9a84c] text-xs">AK</div>
          <div className="text-xs">
            <div className="font-medium text-white">Arjun Kumar</div>
            <div className="text-white/40">Pro Plan</div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-10">
        <header className="flex justify-between items-center mb-10">
          <h2 className="text-xl font-medium">Document Analysis</h2>
          <div className="bg-[#c9a84c]/10 border border-[#c9a84c]/30 text-[#c9a84c] px-4 py-1.5 rounded-full text-xs">
            ✦ 3 documents analyzed today
          </div>
        </header>

        {!showPanel ? (
          <div 
            onClick={startAnalysis}
            className={`border-2 border-dashed border-[#c9a84c]/30 rounded-3xl p-20 text-center bg-[#c9a84c]/5 cursor-pointer hover:bg-[#c9a84c]/10 transition-all ${analyzing ? 'animate-pulse' : ''}`}
          >
            <UploadCloud className="mx-auto mb-4 text-[#c9a84c]" size={48} />
            <h3 className="text-lg font-medium mb-2">{analyzing ? 'Analyzing Document...' : 'Upload a legal document to analyze'}</h3>
            <p className="text-white/40 text-sm">Drop your file here, or click to browse.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Left Column: Agents & Flags */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-[#111828] border border-white/10 rounded-2xl p-6">
                <h4 className="text-sm font-bold text-white/40 uppercase tracking-widest mb-4 text-xs">Agent Pipeline Status</h4>
                <div className="space-y-3">
                  <AgentStep name="Document Reception Agent" time="0.8s" status="done" />
                  <AgentStep name="Classification Agent → Employment Contract" time="1.2s" status="done" />
                  <AgentStep name="Risk Assessment Agent" time="2.3s" status="done" />
                </div>
              </div>
              
              <div className="bg-[#111828] border border-white/10 rounded-2xl overflow-hidden">
                <div className="p-4 border-b border-white/10 flex justify-between items-center">
                  <span className="text-sm font-medium">Red Flags Detected (6)</span>
                  <button className="text-[#c9a84c] text-xs">Export Report</button>
                </div>
                <div className="p-6 space-y-4">
                  <RedFlag sev="high" text="Non-compete clause: 24-month restriction exceeds industry standard." meta="Clause 9.2 · High Risk" />
                  <RedFlag sev="high" text="Unilateral termination: 7-day notice is below statutory minimum." meta="Clause 12.1 · High Risk" />
                </div>
              </div>
            </div>

            {/* Right Column: Risk Score & Summary */}
            <div className="space-y-6">
              <div className="bg-[#111828] border border-white/10 rounded-2xl p-8 text-center">
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full border-4 border-[#e8a930] mb-4">
                  <span className="text-3xl font-serif text-[#e8a930]">68</span>
                </div>
                <h4 className="text-[#e8a930] font-medium mb-1">Medium-High Risk</h4>
                <p className="text-white/40 text-xs">Review required before signing</p>
              </div>

              <div className="bg-[#111828] border border-white/10 rounded-2xl p-6">
                <h4 className="text-sm font-medium mb-4">Action Roadmap</h4>
                <RoadmapItem color="#e05555" title="Request Amendment" sub="Clause 12.1 — Urgent" />
                <RoadmapItem color="#e8a930" title="Negotiate IP Rights" sub="Clause 7.4 — 3 days" />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

// Sub-components for clean code
const NavItem = ({ icon, label, active }) => (
  <a className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all ${active ? 'bg-[#c9a84c]/10 text-[#c9a84c] border-r-2 border-[#c9a84c]' : 'text-white/40 hover:text-white hover:bg-white/5'}`}>
    {icon} {label}
  </a>
);

const AgentStep = ({ name, time, status }) => (
  <div className="flex items-center gap-3 bg-white/3 p-3 rounded-lg text-sm">
    <div className={`w-2 h-2 rounded-full ${status === 'done' ? 'bg-[#4caf82]' : 'bg-[#c9a84c]'}`}></div>
    <span className="flex-1">{name}</span>
    <span className="text-white/20 text-xs">{time}</span>
  </div>
);

const RedFlag = ({ sev, text, meta }) => (
  <div className="flex gap-4 p-4 bg-white/3 rounded-xl border-l-4 border-[#e05555]">
    <div className="flex-1">
      <div className="text-sm text-white mb-1">{text}</div>
      <div className="text-[11px] text-white/40">{meta}</div>
    </div>
  </div>
);

const RoadmapItem = ({ color, title, sub }) => (
  <div className="flex gap-4 mb-4">
    <div className="w-1 rounded-full" style={{ backgroundColor: color }}></div>
    <div>
      <div className="text-sm font-medium">{title}</div>
      <div className="text-[11px] text-white/40">{sub}</div>
    </div>
  </div>
);

export default Dashboard;