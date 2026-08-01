import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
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
  Users,
  LogOut,
  LogIn
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface SidebarNavProps {
  pendingCount: number;
}

export const SidebarNav: React.FC<SidebarNavProps> = ({ pendingCount }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, role, logout } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Define full tabs list
  const allTabs = [
    { id: '/learning', label: 'Digital Kit & Learning Hub', category: 'Consultant Tools', icon: GraduationCap, roles: ['consultant', 'admin', 'superadmin'] },
    { id: '/tasks', label: 'Tasks, Projects & Eco Mall', category: 'Consultant Tools', icon: Briefcase, roles: ['consultant', 'admin', 'superadmin'] },
    
    { id: '/admin', label: 'Admin Dashboard', category: 'Management', icon: LayoutDashboard, roles: ['admin', 'superadmin'] },
    { id: '/crm', label: 'CRM & Consultants', category: 'Management', icon: Users, badge: pendingCount > 0 ? `${pendingCount} Pending` : undefined, roles: ['admin', 'superadmin'] },
    
    { id: '/ai', label: 'AI Net Zero Advisor', category: 'Intelligence', icon: Sparkles, roles: ['consultant', 'admin', 'superadmin'] },
    { id: '/workflow', label: '15-Step Architecture', category: 'Documentation', icon: Layers, roles: ['admin', 'superadmin'] },
    { id: '/code', label: 'Apps Script Code Hub', category: 'Documentation', icon: Code, roles: ['admin', 'superadmin'] },
  ];

  const handleLogout = async () => {
    if (window.confirm('Are you sure you want to log out?')) {
      setIsLoggingOut(true);
      try {
        await fetch('/api/auth/logout', { method: 'POST' });
        window.location.href = '/login';
      } catch (err) {
        console.error(err);
      }
    }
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
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-lg bg-emerald-900/80 text-emerald-100 hover:bg-emerald-800 transition-colors border border-emerald-700/60"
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
        {/* Top Section */}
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
                Role: <strong className="text-white font-semibold uppercase">{role || 'Guest'}</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Middle Section: Navigation */}
        <div className="flex-1 px-3 py-4 space-y-2 overflow-y-auto custom-scrollbar">
          <nav className="space-y-1.5 mt-2">
            {!isAuthenticated ? (
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center justify-between group ${
                    isActive
                      ? 'bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-md ring-1 ring-emerald-400/30'
                      : 'text-emerald-100/80 hover:bg-emerald-900/60 hover:text-white'
                  }`
                }
              >
                <div className="flex items-center space-x-3 min-w-0">
                  <div className="p-1.5 rounded-lg shrink-0 transition-colors bg-emerald-950/50 text-emerald-400">
                    <LogIn className="w-4 h-4" />
                  </div>
                  <span className="truncate leading-tight">Login</span>
                </div>
              </NavLink>
            ) : (
              allTabs.filter(t => t.roles.includes(role || '')).map((tab) => {
                const Icon = tab.icon;

                return (
                  <NavLink
                    key={tab.id}
                    to={tab.id}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center justify-between group ${
                        isActive
                          ? 'bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-md ring-1 ring-emerald-400/30'
                          : 'text-emerald-100/80 hover:bg-emerald-900/60 hover:text-white'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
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
                      </>
                    )}
                  </NavLink>
                );
              })
            )}
          </nav>
        </div>

        {/* Bottom Section */}
        <div className="p-4 border-t border-emerald-800/60 bg-emerald-950/60 space-y-2.5 text-xs">
          {isAuthenticated && (
            <button
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl text-red-400 hover:bg-red-950/40 hover:text-red-300 transition-colors border border-transparent hover:border-red-900/50 disabled:opacity-50"
            >
              <LogOut className="w-4 h-4" />
              <span className="font-semibold">{isLoggingOut ? 'Logging out...' : 'Sign Out'}</span>
            </button>
          )}

          <div className="pt-2 border-t border-emerald-800/40 text-[10px] text-emerald-400/70 flex items-center justify-between">
            <span>ECOPOLY.ORG v2.4</span>
            <span className="font-mono">Cap: 100k</span>
          </div>
        </div>
      </aside>
    </>
  );
};
