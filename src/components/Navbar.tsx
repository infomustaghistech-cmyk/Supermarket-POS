import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Store,
  MapPin,
  Monitor,
  Bell,
  LogOut,
} from 'lucide-react';


export const Navbar: React.FC = () => {
  const {
    tenants,
    currentTenant,
    setCurrentTenant,
    branches,
    currentBranch,
    setCurrentBranch,
    activeView,
    setActiveView,
    showToast,
    currentUser,
    logout
  } = useApp();

  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-30 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Left Brand & Tenant Selector */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2.5">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center font-extrabold text-lg text-white shadow-lg transition"
              style={{ backgroundColor: currentTenant.primaryColor }}
            >
              {currentTenant.code.substring(0, 2)}
            </div>
            <div className="hidden sm:block">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-emerald-400 block">
                POS Manager
              </span>
              <h1 className="text-sm font-bold leading-tight text-white flex items-center gap-1.5">
                {currentTenant.name}
              </h1>
            </div>
          </div>

          <div className="h-6 w-px bg-slate-800 hidden md:block" />

          {/* Tenant / Store Switcher Dropdown */}
          <div className="relative group">
            <div className="flex items-center gap-2 bg-slate-800/80 hover:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700/60 text-xs font-medium cursor-pointer transition">
              <Store className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={currentTenant.id}
                onChange={e => {
                  const selected = tenants.find(t => t.id === e.target.value);
                  if (selected) {
                    setCurrentTenant(selected);
                    showToast('Tenant Switched', `Active store set to ${selected.name}`);
                  }
                }}
                className="bg-transparent text-slate-200 font-semibold focus:outline-none cursor-pointer text-xs pr-2"
                id="tenant-switcher-select"
              >
                {tenants.map(t => (
                  <option key={t.id} value={t.id} className="bg-slate-900 text-white">
                    {t.name} ({t.plan})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Branch Switcher Dropdown */}
          <div className="relative hidden lg:flex items-center gap-2 bg-slate-800/80 hover:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700/60 text-xs font-medium">
            <MapPin className="w-3.5 h-3.5 text-emerald-400" />
            <select
              value={currentBranch.id}
              onChange={e => {
                const b = branches.find(br => br.id === e.target.value);
                if (b) {
                  setCurrentBranch(b);
                  showToast('Branch Changed', `Current outlet: ${b.name}`);
                }
              }}
              className="bg-transparent text-slate-200 font-medium focus:outline-none cursor-pointer text-xs"
              id="branch-switcher-select"
            >
              {branches.map(b => (
                <option key={b.id} value={b.id} className="bg-slate-900 text-white">
                  {b.name} ({b.city})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Right Actions & POS Launcher */}
        <div className="flex items-center gap-3">
          

          {/* Mode Switch Button (POS Till vs Admin) */}
          {activeView === 'pos-till' ? (
            <button
              onClick={() => setActiveView('dashboard')}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border border-slate-700 transition shadow-sm"
              id="exit-pos-till-btn"
            >
              <Monitor className="w-4 h-4 text-emerald-400" />
              <span>Back to Admin Dashboard</span>
            </button>
          ) : (
            <button
              onClick={() => setActiveView('pos-till')}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition border border-emerald-500/30"
              id="launch-pos-till-btn"
            >
              <Monitor className="w-4 h-4" />
              <span>POS Till</span>
            </button>
          )}

          {/* Notification Bell */}
          <button
            onClick={() => showToast('Notifications', 'No new notifications.')}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition relative"
            title="Notifications"
            id="navbar-bell-btn"
          >
            <Bell className="w-4 h-4" />
          </button>

          {/* User Profile Avatar & Logout */}
          <div className="flex items-center gap-3 pl-2 border-l border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-slate-200">
                {currentUser?.name ? currentUser.name.substring(0, 2).toUpperCase() : 'US'}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-semibold leading-tight text-slate-200">
                  {currentUser?.name || 'Zaid Hassan'}
                </p>
                <p className="text-[10px] text-slate-400 leading-none">
                  {currentUser?.role || 'Admin'}
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                logout();
                showToast('Logged Out', 'You have been logged out.');
              }}
              className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-lg transition"
              title="Logout"
              id="logout-btn"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </header>
  );
};
