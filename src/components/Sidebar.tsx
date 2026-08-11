import React from 'react';
import { useApp, ViewMode } from '../context/AppContext';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Truck,
  Tag,
  Users,
  Store,
  Receipt,
  ShieldCheck,
  Bike,
  Settings,
  ChevronRight,
} from 'lucide-react';


interface NavItem {
  id: ViewMode;
  label: string;
  icon: React.ReactNode;
  badge?: string;
}

export const Sidebar: React.FC = () => {
  const { activeView, setActiveView, currentTenant, aggregatorOrders } = useApp();

  const pendingAggregators = aggregatorOrders.filter(o => o.status === 'New').length;

  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'pos-till', label: 'POS Till', icon: <ShoppingCart className="w-4 h-4" />, badge: 'Touch' },
    { id: 'products', label: 'Products & Inventory', icon: <Package className="w-4 h-4" /> },
    { id: 'purchasing', label: 'Purchasing & Vendors', icon: <Truck className="w-4 h-4" /> },
    { id: 'promotions', label: 'Promotions', icon: <Tag className="w-4 h-4" /> },
    { id: 'customers', label: 'Customers', icon: <Users className="w-4 h-4" /> },
    { id: 'branches', label: 'Branches', icon: <Store className="w-4 h-4" /> },
    { id: 'vat-reports', label: 'VAT Reports', icon: <Receipt className="w-4 h-4" /> },
    { id: 'users-rbac', label: 'Users & Roles', icon: <ShieldCheck className="w-4 h-4" /> },
    {
      id: 'aggregators',
      label: 'Aggregator Orders',
      icon: <Bike className="w-4 h-4" />,
      badge: pendingAggregators > 0 ? `${pendingAggregators} New` : undefined
    },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col shrink-0 min-h-[calc(100vh-4rem)]">
      
      {/* SaaS Tenant Card */}
      <div className="p-4 border-b border-slate-800">
        <div className="bg-slate-850 p-3 rounded-xl border border-slate-800 bg-slate-950/40">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Active Tenant
            </span>
          </div>
          <p className="text-sm font-bold text-slate-100 truncate mt-0.5">{currentTenant.name}</p>
          <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2 pt-2 border-t border-slate-800">
            <span>TRN:</span>
            <span className="font-mono text-slate-300 font-semibold">{currentTenant.trn}</span>
          </div>
        </div>
      </div>

      {/* Nav Menu Items */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <p className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">
          Navigation
        </p>

        {navItems.map(item => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              id={`nav-item-${item.id}`}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition group ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/80'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </div>

              {item.badge && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                    isActive
                      ? 'bg-emerald-800 text-emerald-100'
                      : item.badge.includes('New')
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800 text-xs text-slate-500">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-slate-400 text-[11px]">GreenMart POS v1.0</span>
          <span className="text-[10px] px-1.5 py-0.5 bg-slate-800 text-slate-400 rounded font-mono">
            Demo
          </span>
        </div>
      </div>

    </aside>
  );
};
