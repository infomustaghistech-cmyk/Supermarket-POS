import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Settings,
  Store,
  HardDrive,
  ShieldCheck,
  CreditCard,
  Wifi,
  ToggleLeft,
  ToggleRight,
  CheckCircle2
} from 'lucide-react';

export const SettingsView: React.FC = () => {
  const {
    currentTenant,
    hardwareDevices,
    toggleHardwareStatus,
    showToast
  } = useApp();

  const [storeName, setStoreName] = useState(currentTenant.name);
  const [trnNumber, setTrnNumber] = useState(currentTenant.trn);
  const [storeAddress, setStoreAddress] = useState(currentTenant.address);
  const [storePhone, setStorePhone] = useState(currentTenant.phone);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Store Profile Saved', 'Multi-tenant store details & TRN updated successfully');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl text-white">
        <div>
          <h1 className="text-xl font-bold">Settings</h1>
          <p className="text-xs text-slate-400 mt-1">
            Store profile, TRN configuration, and hardware device setup.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Tenant Profile Form */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl text-white space-y-4 shadow-xl">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <Store className="w-5 h-5 text-emerald-400" />
            <h2 className="font-bold text-base">Store Legal & Tax Profile</h2>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-300 mb-1 font-semibold">Store Legal Name *</label>
              <input
                type="text"
                required
                value={storeName}
                onChange={e => setStoreName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                id="settings-store-name-input"
              />
            </div>

            <div>
              <label className="block text-slate-300 mb-1 font-semibold">UAE TRN Tax Registration Number *</label>
              <input
                type="text"
                required
                value={trnNumber}
                onChange={e => setTrnNumber(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-emerald-400 font-mono font-bold focus:outline-none"
                id="settings-trn-input"
              />
            </div>

            <div>
              <label className="block text-slate-300 mb-1 font-semibold">Physical Outlet Address</label>
              <textarea
                rows={2}
                value={storeAddress}
                onChange={e => setStoreAddress(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none"
                id="settings-address-input"
              />
            </div>

            <div>
              <label className="block text-slate-300 mb-1 font-semibold">Store Contact Phone</label>
              <input
                type="text"
                value={storePhone}
                onChange={e => setStorePhone(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono focus:outline-none"
                id="settings-phone-input"
              />
            </div>

            <div className="pt-3">
              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-lg transition"
                id="save-settings-btn"
              >
                Save Tenant Store Profile
              </button>
            </div>
          </form>
        </div>

        {/* Hardware Peripheral Cards */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl text-white space-y-4 shadow-xl">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <HardDrive className="w-5 h-5 text-emerald-400" />
            <h2 className="font-bold text-base">POS Hardware Peripheral Links</h2>
          </div>

          <div className="space-y-3">
            {hardwareDevices.map(dev => (
              <div
                key={dev.id}
                className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-slate-200">{dev.name}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-400 font-mono">
                      {dev.connection}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-0.5">Device Type: {dev.type}</p>
                </div>

                <button
                  onClick={() => {
                    toggleHardwareStatus(dev.id);
                    showToast('Hardware Updated', `${dev.name} connection status toggled`);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 border ${
                    dev.status === 'Connected'
                      ? 'bg-emerald-950/80 text-emerald-300 border-emerald-800/60'
                      : 'bg-red-950/80 text-red-300 border-red-800/60'
                  }`}
                  id={`toggle-hardware-${dev.id}`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      dev.status === 'Connected' ? 'bg-emerald-400' : 'bg-red-500'
                    }`}
                  />
                  <span>{dev.status}</span>
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* SaaS Multi-Tenant Subscription Plan Card */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border border-slate-800 p-6 rounded-2xl text-white space-y-3 shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
              White-Label Multi-Tenant SaaS License
            </span>
            <h3 className="text-lg font-black text-white mt-1">
              Subscription Plan: {currentTenant.plan}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Unlimited POS Till Terminals • Real-time Head Office Synchronization • FTA Tax Engine Enabled.
            </p>
          </div>

          <div className="text-right">
            <span className="text-xs text-slate-400 block">Status:</span>
            <span className="text-sm font-bold text-emerald-400 flex items-center gap-1 justify-end font-mono">
              <CheckCircle2 className="w-4 h-4" />
              <span>ACTIVE LICENSE</span>
            </span>
          </div>
        </div>
      </div>

    </div>
  );
};
