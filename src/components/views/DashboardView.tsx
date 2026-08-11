import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  TrendingUp,
  DollarSign,
  ShoppingBag,
  AlertTriangle,
  Building2,
  Receipt,
  ArrowUpRight,
  Printer
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';

export const DashboardView: React.FC = () => {
  const {
    currentTenant,
    branches,
    products,
    salesHistory,
    setActiveReceipt,
    setActiveView
  } = useApp();

  const salesData7Days = [
    { day: 'Wed', sales: 18200 },
    { day: 'Thu', sales: 21400 },
    { day: 'Fri', sales: 32500 },
    { day: 'Sat', sales: 38900 },
    { day: 'Sun', sales: 29800 },
    { day: 'Mon', sales: 24100 },
    { day: 'Today', sales: 28450 },
  ];

  const totalTodaySales = branches.reduce((acc, b) => acc + b.todaySales, 0);
  const totalOrdersCount = salesHistory.length + 142;
  const lowStockProductsCount = products.filter(p => {
    const totalQty = p.stockPerBranch.reduce((acc, sb) => acc + sb.quantity, 0);
    return totalQty <= p.reorderLevel;
  }).length;
  const vatCollectedToday = totalTodaySales * currentTenant.vatRate;

  return (
    <div className="space-y-5">

      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-white">{currentTenant.name}</h1>
          <p className="text-xs text-slate-400 mt-0.5">Sales overview — today across all branches</p>
        </div>
        <button
          onClick={() => setActiveView('pos-till')}
          className="flex items-center gap-1.5 px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded transition"
          id="dash-launch-till-btn"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          Open POS Till
        </button>
      </div>

      {/* KPI row — 4 cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="border border-slate-800 bg-slate-900 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400">Today's Revenue</span>
            <DollarSign className="w-4 h-4 text-slate-600" />
          </div>
          <p className="text-xl font-bold text-white font-mono">
            AED {totalTodaySales.toLocaleString('en-US', { minimumFractionDigits: 0 })}
          </p>
          <div className="flex items-center gap-1 text-xs text-emerald-400 mt-1">
            <TrendingUp className="w-3 h-3" />
            <span>+14.2% vs yesterday</span>
          </div>
        </div>

        <div className="border border-slate-800 bg-slate-900 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400">Transactions</span>
            <ShoppingBag className="w-4 h-4 text-slate-600" />
          </div>
          <p className="text-xl font-bold text-white font-mono">{totalOrdersCount}</p>
          <p className="text-xs text-slate-500 mt-1">Across {branches.length} branches</p>
        </div>

        <div className="border border-slate-800 bg-slate-900 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400">Low Stock Alerts</span>
            <AlertTriangle className="w-4 h-4 text-slate-600" />
          </div>
          <p className={`text-xl font-bold font-mono ${lowStockProductsCount > 0 ? 'text-amber-400' : 'text-white'}`}>
            {lowStockProductsCount}
          </p>
          <button
            onClick={() => setActiveView('products')}
            className="text-xs text-slate-400 hover:text-white mt-1 flex items-center gap-0.5"
          >
            <span>Review inventory</span>
            <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>

        <div className="border border-slate-800 bg-slate-900 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400">VAT Collected</span>
            <Receipt className="w-4 h-4 text-slate-600" />
          </div>
          <p className="text-xl font-bold text-white font-mono">
            AED {vatCollectedToday.toLocaleString('en-US', { minimumFractionDigits: 0 })}
          </p>
          <button
            onClick={() => setActiveView('vat-reports')}
            className="text-xs text-slate-400 hover:text-white mt-1 flex items-center gap-0.5"
          >
            <span>VAT report</span>
            <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue chart */}
        <div className="lg:col-span-2 border border-slate-800 bg-slate-900 rounded-lg p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-white">7-Day Revenue Trend</h2>
              <p className="text-xs text-slate-500">Combined daily sales across branches</p>
            </div>
            <span className="text-sm font-mono font-semibold text-emerald-400">AED 193,350</span>
          </div>
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData7Days} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#059669" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="day" stroke="#475569" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#475569" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '6px', color: '#fff', fontSize: '12px' }}
                  formatter={(val: number) => [`AED ${val.toLocaleString()}`, 'Revenue']}
                />
                <Area type="monotone" dataKey="sales" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Branch bar chart */}
        <div className="border border-slate-800 bg-slate-900 rounded-lg p-5">
          <h2 className="text-sm font-semibold text-white mb-1">Branch Comparison</h2>
          <p className="text-xs text-slate-500 mb-4">Today's sales by outlet</p>
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={branches} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="code" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '6px', color: '#fff', fontSize: '12px' }}
                  formatter={(val: number) => [`AED ${val.toLocaleString()}`, 'Sales']}
                />
                <Bar dataKey="todaySales" fill="#059669" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <button
            onClick={() => setActiveView('branches')}
            className="w-full mt-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs rounded transition"
          >
            Manage Branches
          </button>
        </div>
      </div>

      {/* Bottom: Products + Recent Sales */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Top products */}
        <div className="border border-slate-800 bg-slate-900 rounded-lg p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-white">Products</h3>
            <button onClick={() => setActiveView('products')} className="text-xs text-slate-400 hover:text-white">
              Full Inventory →
            </button>
          </div>
          <div className="divide-y divide-slate-800">
            {products.slice(0, 5).map((prod, index) => {
              const totalQty = prod.stockPerBranch.reduce((a, b) => a + b.quantity, 0);
              return (
                <div key={prod.id} className="py-2.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-5 h-5 rounded bg-slate-800 text-slate-400 flex items-center justify-center text-xs font-mono">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-sm text-slate-200">{prod.name}</p>
                      <p className="text-xs text-slate-500">{prod.category}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-mono text-white">AED {prod.price.toFixed(2)}</p>
                    <p className="text-xs text-slate-500">Stock: {totalQty}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent transactions */}
        <div className="border border-slate-800 bg-slate-900 rounded-lg p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-white">Recent Transactions</h3>
            <span className="text-xs text-slate-500">Today</span>
          </div>
          <div className="divide-y divide-slate-800">
            {salesHistory.slice(0, 4).map(sale => (
              <div key={sale.id} className="py-2.5 flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-slate-200">{sale.invoiceNo}</span>
                    <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 text-xs">
                      {sale.payment.method}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {sale.customerName} · {sale.branchName}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-right font-mono">
                    <p className="text-sm font-semibold text-white">AED {sale.total.toFixed(2)}</p>
                    <p className="text-xs text-slate-500">VAT {sale.vatAmount.toFixed(2)}</p>
                  </div>
                  <button
                    onClick={() => setActiveReceipt(sale)}
                    className="p-1.5 text-slate-500 hover:text-white border border-slate-800 hover:border-slate-600 rounded transition"
                    title="View receipt"
                  >
                    <Printer className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};
