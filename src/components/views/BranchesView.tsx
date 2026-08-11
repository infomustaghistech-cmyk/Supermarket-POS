import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Store,
  ArrowRightLeft,
  Building2,
  AlertTriangle,
  UserCheck,
  Phone,
  CheckCircle2,
  X
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';

export const BranchesView: React.FC = () => {
  const { branches, products, transferStock, showToast } = useApp();

  const [showTransferModal, setShowTransferModal] = useState(false);
  const [sourceBranchId, setSourceBranchId] = useState(branches[0]?.id || '');
  const [destBranchId, setDestBranchId] = useState(branches[1]?.id || '');
  const [productId, setProductId] = useState(products[0]?.id || '');
  const [transferQty, setTransferQty] = useState('20');

  const handleExecuteTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    if (sourceBranchId === destBranchId) {
      showToast('Transfer Error', 'Source and destination branches cannot be the same', 'error');
      return;
    }

    const qty = parseInt(transferQty) || 10;
    transferStock(sourceBranchId, destBranchId, productId, qty);
    setShowTransferModal(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl text-white">
        <div>
          <h1 className="text-xl font-bold">Branches</h1>
          <p className="text-xs text-slate-400 mt-1">
            Manage outlets and transfer stock between branches.
          </p>
        </div>

        <button
          onClick={() => setShowTransferModal(true)}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs flex items-center gap-2 transition"
          id="stock-transfer-modal-btn"
        >
          <ArrowRightLeft className="w-4 h-4" />
          <span>Stock Transfer</span>
        </button>
      </div>

      {/* Comparative Bar Chart */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl text-white space-y-4 shadow-sm">
        <h2 className="text-sm font-bold text-white">Comparative Branch Revenue Performance (Today)</h2>

        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={branches} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                formatter={(val: any) => [`AED ${Number(val).toLocaleString()}`, 'Today Sales']}
              />
              <Bar dataKey="todaySales" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Branch Outlet Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {branches.map(branch => (
          <div
            key={branch.id}
            className="bg-slate-900 border border-slate-800 p-5 rounded-2xl text-white space-y-4 shadow-sm hover:border-slate-700 transition"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                  {branch.code}
                </span>
                <h3 className="font-extrabold text-base text-white mt-1">{branch.name}</h3>
                <p className="text-xs text-slate-400">{branch.city}, UAE</p>
              </div>

              <div className="text-right font-mono">
                <p className="text-[10px] text-slate-400 uppercase tracking-wider">Today Sales:</p>
                <p className="text-lg font-black text-emerald-400">
                  AED {branch.todaySales.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </p>
              </div>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-slate-500 block text-[10px]">Manager:</span>
                <span className="font-bold text-slate-200">{branch.manager}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Phone:</span>
                <span className="font-mono text-slate-300">{branch.phone}</span>
              </div>
              <div className="col-span-2 pt-1 border-t border-slate-800 flex items-center justify-between">
                <span className="text-slate-400">Stock Reorder Alerts:</span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    branch.stockAlerts > 0
                      ? 'bg-amber-500/20 text-amber-300'
                      : 'bg-emerald-500/20 text-emerald-300'
                  }`}
                >
                  {branch.stockAlerts} Items Low
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Stock Transfer Modal */}
      {showTransferModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-md w-full text-white space-y-4 shadow-2xl animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-bold text-base flex items-center gap-2">
                <ArrowRightLeft className="w-5 h-5 text-emerald-400" />
                <span>Inter-Branch Stock Transfer</span>
              </h3>
              <button
                onClick={() => setShowTransferModal(false)}
                className="p-1 text-slate-400 hover:text-white rounded-lg"
                id="close-transfer-modal-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleExecuteTransfer} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 mb-1 font-semibold">Source Branch (From) *</label>
                <select
                  value={sourceBranchId}
                  onChange={e => setSourceBranchId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none"
                  id="transfer-source-select"
                >
                  {branches.map(b => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-300 mb-1 font-semibold">Destination Branch (To) *</label>
                <select
                  value={destBranchId}
                  onChange={e => setDestBranchId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none"
                  id="transfer-dest-select"
                >
                  {branches.map(b => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-300 mb-1 font-semibold">Select Product *</label>
                <select
                  value={productId}
                  onChange={e => setProductId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none"
                  id="transfer-product-select"
                >
                  {products.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.sku})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-300 mb-1 font-semibold">Transfer Quantity *</label>
                <input
                  type="number"
                  required
                  value={transferQty}
                  onChange={e => setTransferQty(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono focus:outline-none"
                  id="transfer-qty-input"
                />
              </div>

              <div className="pt-3 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowTransferModal(false)}
                  className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-xl"
                  id="cancel-transfer-btn"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-lg"
                  id="save-transfer-btn"
                >
                  Transfer Stock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
