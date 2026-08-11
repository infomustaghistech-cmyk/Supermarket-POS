import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Tag, Plus, CheckCircle2, XCircle, Calendar, Percent, X } from 'lucide-react';

export const PromotionsView: React.FC = () => {
  const { promotions, addPromotion, togglePromotionActive, showToast } = useApp();

  const [showAddModal, setShowAddModal] = useState(false);
  const [title, setTitle] = useState('');
  const [type, setType] = useState<'Percentage' | 'Fixed Discount' | 'Buy X Get Y'>('Percentage');
  const [value, setValue] = useState('15');
  const [category, setCategory] = useState('Dairy & Eggs');
  const [code, setCode] = useState('SUPER15');
  const [startDate, setStartDate] = useState('2026-08-11');
  const [endDate, setEndDate] = useState('2026-08-25');

  const handleSavePromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !code) {
      showToast('Validation Error', 'Please complete title and promo code', 'error');
      return;
    }

    addPromotion({
      title,
      type,
      value: parseFloat(value) || 10,
      applicableCategory: category,
      startDate,
      endDate,
      isActive: true,
      code: code.toUpperCase()
    });

    setShowAddModal(false);
    setTitle('');
    setCode('');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl text-white">
        <div>
          <h1 className="text-xl font-bold">Promotions</h1>
          <p className="text-xs text-slate-400 mt-1">
            Manage discount codes, category offers, and bundle deals.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs flex items-center gap-2 transition"
          id="create-promotion-modal-btn"
        >
          <Plus className="w-4 h-4" />
          <span>Add Promotion</span>
        </button>
      </div>

      {/* Promotions Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {promotions.map(promo => (
          <div
            key={promo.id}
            className={`bg-slate-900 border p-5 rounded-2xl text-white space-y-4 transition shadow-sm ${
              promo.isActive ? 'border-emerald-500/50' : 'border-slate-800 opacity-60'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 uppercase tracking-wider border border-emerald-800/40">
                  {promo.type}
                </span>
                <h3 className="font-extrabold text-sm text-white mt-2 leading-snug">{promo.title}</h3>
              </div>

              {/* Enable / Disable Toggle Switch */}
              <button
                onClick={() => {
                  togglePromotionActive(promo.id);
                  showToast('Promo Updated', `"${promo.title}" status toggled`);
                }}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  promo.isActive ? 'bg-emerald-600' : 'bg-slate-700'
                }`}
                id={`toggle-promo-${promo.id}`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    promo.isActive ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1.5 text-xs font-mono">
              <div className="flex justify-between text-slate-300">
                <span>Promo Code:</span>
                <span className="font-bold text-amber-400">{promo.code || 'N/A'}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Discount Value:</span>
                <span className="font-bold text-emerald-400">
                  {promo.type === 'Percentage' ? `${promo.value}% OFF` : `AED ${promo.value} OFF`}
                </span>
              </div>
              {promo.applicableCategory && (
                <div className="flex justify-between text-slate-400">
                  <span>Category:</span>
                  <span className="text-slate-200">{promo.applicableCategory}</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <Calendar className="w-3.5 h-3.5" />
              <span>
                Valid: {promo.startDate} to {promo.endDate}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Create Promo Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-md w-full text-white space-y-4 shadow-2xl animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-bold text-base flex items-center gap-2">
                <Tag className="w-5 h-5 text-emerald-400" />
                <span>Create Promotion Campaign</span>
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 text-slate-400 hover:text-white rounded-lg"
                id="close-promo-modal-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePromo} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 mb-1 font-semibold">Promotion Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Summer Dairy Festival 15% Off"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none"
                  id="promo-title-input"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1 font-semibold">Discount Type</label>
                  <select
                    value={type}
                    onChange={e => setType(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none"
                    id="promo-type-select"
                  >
                    <option value="Percentage">Percentage Off (%)</option>
                    <option value="Fixed Discount">Fixed AED Off</option>
                    <option value="Buy X Get Y">Buy X Get Y Free</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 mb-1 font-semibold">Value *</label>
                  <input
                    type="number"
                    required
                    value={value}
                    onChange={e => setValue(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono focus:outline-none"
                    id="promo-value-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1 font-semibold">Promo Code *</label>
                  <input
                    type="text"
                    required
                    placeholder="SUPER15"
                    value={code}
                    onChange={e => setCode(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono uppercase focus:outline-none"
                    id="promo-code-input-modal"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-1 font-semibold">Category</label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none"
                    id="promo-category-select"
                  >
                    <option value="Dairy & Eggs">Dairy & Eggs</option>
                    <option value="Beverages">Beverages</option>
                    <option value="Bakery">Bakery</option>
                    <option value="Fresh Produce">Fresh Produce</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1 font-semibold">Start Date</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={e => setStartDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono focus:outline-none"
                    id="promo-start-date"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-1 font-semibold">End Date</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={e => setEndDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono focus:outline-none"
                    id="promo-end-date"
                  />
                </div>
              </div>

              <div className="pt-3 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-xl"
                  id="cancel-promo-btn"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-lg"
                  id="save-promo-btn"
                >
                  Save Promotion
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
