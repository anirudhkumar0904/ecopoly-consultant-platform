import React from 'react';
import { ShieldCheck, Leaf, Layers, GraduationCap, LayoutDashboard, Code, Sparkles, FileText, Mail, Phone, Briefcase } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  pendingCount: number;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, pendingCount }) => {
  const tabs = [
    { id: 'registration', label: '1. Register & Appointment', icon: FileText },
    { id: 'acceptance', label: '2. Acceptance Portal', icon: ShieldCheck },
    { id: 'learning', label: '3. Digital Kit & Learning Hub', icon: GraduationCap },
    { id: 'tasks', label: '4. Tasks, Projects & Eco Mall', icon: Briefcase },
    { id: 'admin', label: 'CRM & Admin Dashboard', icon: LayoutDashboard },
    { id: 'ai', label: 'AI Net Zero Advisor', icon: Sparkles },
    { id: 'workflow', label: '15-Step Architecture', icon: Layers },
    { id: 'code', label: 'Apps Script Code Hub', icon: Code },
  ];

  return (
    <header className="bg-[#064e3b] text-white border-b border-emerald-800/60 sticky top-0 z-40 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between py-3.5 gap-3">
          
          {/* Brand Logo & Subtitle */}
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 bg-emerald-500 rounded-lg flex items-center justify-center shadow-sm">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-bold tracking-tight text-white font-sans">
                  ECOPOLY<span className="text-emerald-400 font-light text-base ml-1">ADMIN</span>
                </h1>
                <span className="bg-emerald-900/90 text-emerald-300 text-[10px] px-2 py-0.5 rounded uppercase font-bold tracking-wider border border-emerald-700/60">
                  Net Zero Automation
                </span>
              </div>
              <p className="text-xs text-emerald-200/80 flex items-center gap-1.5 mt-0.5">
                <span>Promoted by <strong className="text-white font-semibold">Xylem Foundations</strong></span>
                <span className="text-emerald-500">•</span>
                <span className="text-emerald-300 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Auto-Onboarding Engine
                </span>
              </p>
            </div>
          </div>

          {/* Metrics Badge & Admin Endorsement Contact */}
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <div className="flex items-center space-x-2 bg-emerald-950/80 px-3 py-1.5 rounded-lg border border-emerald-700/60 text-[11px] text-emerald-200 shadow-inner">
              <div className="flex items-center space-x-1">
                <Mail className="w-3 h-3 text-emerald-400" />
                <a href="mailto:admin@ecopoly.org" className="text-white font-semibold hover:underline">admin@ecopoly.org</a>
              </div>
              <span className="text-emerald-600 font-bold">•</span>
              <div className="flex items-center space-x-1">
                <Phone className="w-3 h-3 text-emerald-400" />
                <a href="https://wa.me/919344621432" target="_blank" rel="noreferrer" className="text-emerald-300 font-mono font-bold hover:underline">+91 9344621432</a>
              </div>
            </div>

            <div className="hidden sm:flex items-center space-x-2 bg-black/20 px-3 py-1.5 rounded-lg border border-white/10">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-emerald-200 font-mono text-[11px]">System Active • 100k Capacity</span>
            </div>

            {pendingCount > 0 && (
              <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2.5 py-1 rounded-lg font-medium flex items-center gap-1 text-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                {pendingCount} Pending Acceptance
              </span>
            )}
          </div>
        </div>

        {/* Tab Navigation */}
        <nav className="flex space-x-1 overflow-x-auto pb-2 pt-1 no-scrollbar border-t border-emerald-800/60 text-sm">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`nav-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-3 py-1.5 rounded-md font-medium transition-colors whitespace-nowrap text-xs sm:text-sm ${
                  isActive
                    ? 'bg-white/15 text-white font-semibold'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${tab.id === 'ai' && isActive ? 'text-emerald-300' : ''}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
