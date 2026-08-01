import React, { useState } from 'react';
import {
  ShieldCheck,
  Leaf,
  Layers,
  GraduationCap,
  LayoutDashboard,
  Code,
  Sparkles,
  FileText,
  Mail,
  Phone,
  Briefcase,
  Menu,
  X,
  ChevronRight,
  Circle,
  Users
} from 'lucide-react';

interface SidebarNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  pendingCount: number;
}

export const SidebarNav: React.FC<SidebarNavProps> = ({ activeTab, setActiveTab, pendingCount }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const tabs = [
    { id: 'registration', label: '1. Register & Appointment', category: 'Onboarding', icon: FileText },
    { id: 'acceptance', label: '2. Acceptance Portal', category: 'Onboarding', icon: ShieldCheck, badge: pendingCount > 0 ? `${pendingCount} Pending` : undefined },
    { id: 'learning', label: '3. Digital Kit & Learning Hub', category: 'Consultant Tools', icon: GraduationCap },
    { id: 'tasks', label: '4. Tasks, Projects & Eco Mall', category: 'Consultant Tools', icon: Briefcase },
    { id: 'crm', label: '5. CRM & Consultant Pipeline', category: 'Management', icon: Users, badge: pendingCount > 0 ? `${pendingCount} Pending` : undefined },
    { id: 'admin', label: '6. Admin & Project Launch Engine', category: 'Management', icon: LayoutDashboard },
    { id: 'ai', label: 'AI Net Zero Advisor', category: 'Intelligence', icon: Sparkles },
    { id: 'workflow', label: '15-Step Architecture', category: 'Documentation', icon: Layers },
    { id: 'code', label: 'Apps Script Code Hub', category: 'Documentation', icon: Code },
  ];

  const handleSelectTab = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Top Navigation Header */}
      <div className="lg:hidden bg-[#064e3b] text-white px-4 py-3 border-b border-emerald-800 flex items-center justify-between sticky top-0 z-50 shadow-md">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shadow-sm">
            <Leaf className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight text-white">
              ECOPOLY<span className="text-emerald-400 font-light ml-1">ADMIN</span>
            </h1>
            <p className="text-[10px] text-emerald-200/80">Xylem Foundations</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-lg bg-emerald-900/80 text-emerald-100 hover:bg-emerald-800 transition-colors border border-emerald-700/60"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Vertical Navigation Drawer / Sidebar */}
      <aside
        className={`bg-[#053e2f] text-white w-full lg:w-72 shrink-0 border-r border-emerald-900/80 flex flex-col justify-between transition-all duration-300 z-40 ${
          mobileMenuOpen ? 'block fixed inset-0 top-14 bg-[#053e2f] overflow-y-auto' : 'hidden lg:flex lg:sticky lg:top-0 lg:h-screen'
        }`}
      >
        {/* Top Section: Brand Identity & Status */}
        <div className="p-5 space-y-5 border-b border-emerald-800/60">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-md shrink-0">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <h1 className="text-lg font-black tracking-tight text-white font-sans">
                  ECOPOLY<span className="text-emerald-400 font-normal ml-1">ADMIN</span>
                </h1>
              </div>
              <p className="text-[11px] text-emerald-200/90 font-medium leading-tight mt-0.5">
                Promoted by <strong className="text-white font-semibold">Xylem Foundations</strong>
              </p>
            </div>
          </div>

          {/* System Status Pill */}
          <div className="bg-emerald-950/80 rounded-xl p-3 border border-emerald-800/80 space-y-1.5 shadow-inner">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-emerald-300 font-semibold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Net Zero Engine
              </span>
              <span className="bg-emerald-900 text-emerald-200 text-[9px] font-mono font-bold px-2 py-0.5 rounded border border-emerald-700">
                Active
              </span>
            </div>
            <p className="text-[10px] text-emerald-300/80 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-emerald-400 shrink-0" />
              <span>Auto-Onboarding & CRM Pipeline</span>
            </p>
          </div>
        </div>

        {/* Middle Section: Vertical Navigation Tabs List */}
        <div className="flex-1 px-3 py-4 space-y-2 overflow-y-auto custom-scrollbar">
          <div className="px-3 text-[10px] font-extrabold uppercase tracking-wider text-emerald-400/80 flex items-center justify-between">
            <span>Main Navigation Tabs</span>
            <span className="text-[9px] font-mono text-emerald-400/60">8 Modules</span>
          </div>

          <nav className="space-y-1.5 mt-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  id={`side-nav-tab-${tab.id}`}
                  type="button"
                  onClick={() => handleSelectTab(tab.id)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center justify-between group ${
                    isActive
                      ? 'bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-md ring-1 ring-emerald-400/30'
                      : 'text-emerald-100/80 hover:bg-emerald-900/60 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-3 min-w-0">
                    <div
                      className={`p-1.5 rounded-lg shrink-0 transition-colors ${
                        isActive ? 'bg-white/20 text-white' : 'bg-emerald-950/50 text-emerald-400 group-hover:text-emerald-200'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="truncate leading-tight">{tab.label}</span>
                  </div>

                  {tab.badge ? (
                    <span className="bg-amber-500 text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full shrink-0 shadow-sm animate-bounce">
                      {tab.badge}
                    </span>
                  ) : isActive ? (
                    <ChevronRight className="w-4 h-4 text-emerald-300 shrink-0" />
                  ) : (
                    <Circle className="w-1.5 h-1.5 text-emerald-800 shrink-0 group-hover:text-emerald-500" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Section: Support & Contact Details */}
        <div className="p-4 border-t border-emerald-800/60 bg-emerald-950/60 space-y-2.5 text-xs">
          <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400/80">
            System Admin Contact
          </div>

          <div className="space-y-1.5 text-[11px]">
            <a
              href="mailto:admin@ecopoly.org"
              className="flex items-center space-x-2 text-emerald-200 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="truncate font-medium">admin@ecopoly.org</span>
            </a>

            <a
              href="https://wa.me/919344621432"
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-2 text-emerald-300 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="font-mono font-bold">+91 9344621432</span>
            </a>
          </div>

          <div className="pt-2 border-t border-emerald-800/40 text-[10px] text-emerald-400/70 flex items-center justify-between">
            <span>ECOPOLY.ORG v2.4</span>
            <span className="font-mono">Cap: 100k</span>
          </div>
        </div>
      </aside>
    </>
  );
};
