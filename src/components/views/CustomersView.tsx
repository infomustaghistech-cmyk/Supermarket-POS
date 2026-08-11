import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Customer } from '../../types';
import { ArrowLeft, Plus, Search, X } from 'lucide-react';

export const CustomersView: React.FC = () => {
  const { customers, addCustomer, redeemCustomerPoints, showToast } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const [showAddModal, setShowAddModal] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [pointsToRedeem, setPointsToRedeem] = useState('100');

  const filteredCustomers = customers.filter(
    c =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone.includes(searchQuery) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      showToast('Validation Error', 'Name and phone number are required', 'error');
      return;
    }
    addCustomer({
      name,
      phone,
      email: email || `${name.toLowerCase().replace(/\s+/g, '')}@gmail.com`
    });
    setShowAddModal(false);
    setName('');
    setPhone('');
    setEmail('');
  };

  const handleRedeem = () => {
    if (!selectedCustomer) return;
    const pts = parseInt(pointsToRedeem) || 50;
    if (selectedCustomer.loyaltyPoints < pts) {
      showToast('Redemption Failed', 'Not enough loyalty points', 'error');
      return;
    }
    redeemCustomerPoints(selectedCustomer.id, pts);
    setSelectedCustomer(prev =>
      prev ? { ...prev, loyaltyPoints: Math.max(0, prev.loyaltyPoints - pts) } : null
    );
  };

  const tierBadge = (tier: string) => {
    if (tier === 'Platinum') return 'bg-slate-700 text-slate-100';
    if (tier === 'Gold') return 'bg-amber-900/60 text-amber-300';
    return 'bg-slate-800 text-slate-400';
  };

  // ── DETAIL VIEW ──────────────────────────────────────────────────────────────
  if (selectedCustomer) {
    return (
      <div className="space-y-4">
        {/* Back button */}
        <button
          onClick={() => setSelectedCustomer(null)}
          className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition"
          id="back-to-customers-btn"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Customers
        </button>

        <div className="border border-slate-800 rounded-lg p-5 space-y-5 bg-slate-900">
          {/* Customer header */}
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">{selectedCustomer.name}</h2>
              <p className="text-xs text-slate-400 mt-0.5">{selectedCustomer.phone} · {selectedCustomer.email}</p>
              <p className="text-xs text-slate-500 mt-0.5">Last visit: {selectedCustomer.lastVisit}</p>
            </div>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded ${tierBadge(selectedCustomer.tier)}`}>
              {selectedCustomer.tier}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="border border-slate-800 rounded-lg p-4">
              <p className="text-xs text-slate-400 mb-1">Loyalty Points</p>
              <p className="text-2xl font-bold text-white font-mono">{selectedCustomer.loyaltyPoints}</p>
              <p className="text-xs text-slate-500 mt-1">10 pts = AED 1.00</p>
            </div>
            <div className="border border-slate-800 rounded-lg p-4">
              <p className="text-xs text-slate-400 mb-1">Lifetime Spend</p>
              <p className="text-2xl font-bold text-emerald-400 font-mono">AED {selectedCustomer.totalSpend.toFixed(0)}</p>
            </div>
          </div>

          {/* Redeem points */}
          <div className="border border-slate-800 rounded-lg p-4">
            <p className="text-xs font-medium text-slate-300 mb-3">Redeem Points</p>
            <div className="flex items-center gap-3">
              <input
                type="number"
                value={pointsToRedeem}
                onChange={e => setPointsToRedeem(e.target.value)}
                className="w-24 bg-slate-950 border border-slate-700 rounded px-2 py-1.5 text-sm text-white font-mono focus:outline-none focus:border-emerald-600"
                id="redeem-points-input"
              />
              <span className="text-xs text-slate-400">points</span>
              <button
                onClick={handleRedeem}
                className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded transition"
                id="execute-redeem-btn"
              >
                Redeem
              </button>
            </div>
          </div>

          {/* Purchase history */}
          <div>
            <p className="text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider">Purchase History</p>
            {selectedCustomer.purchaseHistory.length === 0 ? (
              <p className="text-xs text-slate-500 italic py-3">No purchase history yet.</p>
            ) : (
              <div className="divide-y divide-slate-800">
                {selectedCustomer.purchaseHistory.map((hist, i) => (
                  <div key={i} className="flex items-center justify-between py-3 text-sm">
                    <div>
                      <p className="font-mono text-slate-200 text-xs">{hist.invoiceNo}</p>
                      <p className="text-xs text-slate-500">{hist.date}</p>
                    </div>
                    <p className="font-mono font-semibold text-emerald-400">AED {hist.total.toFixed(2)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ── LIST VIEW ─────────────────────────────────────────────────────────────────
  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-white">Customers</h1>
          <p className="text-xs text-slate-400 mt-0.5">Customer profiles, purchase history, and loyalty points.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1.5 px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded transition"
          id="add-customer-modal-btn"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Customer
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
        <input
          type="text"
          placeholder="Search name, phone, or email..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="w-full bg-slate-900 border border-slate-800 rounded pl-9 pr-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-slate-600"
          id="customer-search-input"
        />
      </div>

      {/* Customer table */}
      <div className="border border-slate-800 rounded-lg overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-900 text-slate-400 text-xs border-b border-slate-800">
            <tr>
              <th className="py-3 px-4 font-medium">Name</th>
              <th className="py-3 px-4 font-medium">Contact</th>
              <th className="py-3 px-4 font-medium text-center">Tier</th>
              <th className="py-3 px-4 font-medium text-right">Points</th>
              <th className="py-3 px-4 font-medium text-right">Lifetime Spend</th>
              <th className="py-3 px-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 bg-slate-900">
            {filteredCustomers.map(cust => (
              <tr key={cust.id} className="hover:bg-slate-800/40 transition">
                <td className="py-3 px-4">
                  <div className="font-medium text-slate-100">{cust.name}</div>
                  <div className="text-xs text-slate-500">Last visit: {cust.lastVisit}</div>
                </td>
                <td className="py-3 px-4">
                  <div className="text-slate-300 font-mono text-xs">{cust.phone}</div>
                  <div className="text-xs text-slate-500">{cust.email}</div>
                </td>
                <td className="py-3 px-4 text-center">
                  <span className={`text-xs px-2 py-0.5 rounded font-medium ${tierBadge(cust.tier)}`}>
                    {cust.tier}
                  </span>
                </td>
                <td className="py-3 px-4 text-right font-mono text-sm text-white">
                  {cust.loyaltyPoints}
                </td>
                <td className="py-3 px-4 text-right font-mono text-sm text-emerald-400">
                  AED {cust.totalSpend.toFixed(2)}
                </td>
                <td className="py-3 px-4 text-right">
                  <button
                    onClick={() => setSelectedCustomer(cust)}
                    className="text-xs text-slate-400 hover:text-white border border-slate-700 hover:border-slate-500 px-2.5 py-1 rounded transition"
                    id={`view-profile-${cust.id}`}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Customer Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setShowAddModal(false)}>
          <div className="bg-slate-900 border border-slate-700 rounded-lg p-6 max-w-sm w-full space-y-4" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-white">Add Customer</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white" id="close-add-customer-btn">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCustomer} className="space-y-3 text-sm">
              <div>
                <label className="block text-slate-400 mb-1">Full Name *</label>
                <input
                  type="text" required
                  placeholder="e.g. Rashid Al Nuaimi"
                  value={name} onChange={e => setName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded px-3 py-2 text-white focus:outline-none focus:border-emerald-600"
                  id="customer-name-input"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Phone Number *</label>
                <input
                  type="text" required
                  placeholder="+971 50 123 4567"
                  value={phone} onChange={e => setPhone(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded px-3 py-2 text-white font-mono focus:outline-none focus:border-emerald-600"
                  id="customer-phone-input"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Email (optional)</label>
                <input
                  type="email"
                  placeholder="rashid@outlook.com"
                  value={email} onChange={e => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded px-3 py-2 text-white focus:outline-none focus:border-emerald-600"
                  id="customer-email-input"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-sm"
                  id="cancel-add-customer-btn"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded text-sm"
                  id="save-customer-btn"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
