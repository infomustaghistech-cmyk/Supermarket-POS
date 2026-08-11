import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Product } from '../../types';
import {
  Package,
  Plus,
  Search,
  AlertTriangle,
  Calendar,
  Layers,
  Barcode,
  X,
  Filter,
  CheckCircle2
} from 'lucide-react';

export const ProductsView: React.FC = () => {
  const { products, addProduct, branches, currentBranch, showToast } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [stockFilter, setStockFilter] = useState<'All' | 'LowStock' | 'NearExpiry'>('All');

  // Add Product Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [barcode, setBarcode] = useState('');
  const [category, setCategory] = useState('Dairy & Eggs');
  const [price, setPrice] = useState('');
  const [costPrice, setCostPrice] = useState('');
  const [unit, setUnit] = useState('Piece');
  const [batchNo, setBatchNo] = useState('B-2026-08X');
  const [expiryDate, setExpiryDate] = useState('2027-01-01');
  const [reorderLevel, setReorderLevel] = useState('20');
  const [initialStock, setInitialStock] = useState('50');

  const categories = [
    'All',
    'Dairy & Eggs',
    'Beverages',
    'Grains & Staples',
    'Fresh Produce',
    'Snacks',
    'Household',
  ];

  // Filter products
  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.barcode.includes(searchQuery);

    const totalStock = p.stockPerBranch.reduce((acc, sb) => acc + sb.quantity, 0);
    const isLowStock = totalStock <= p.reorderLevel;

    // Near expiry check (within 10 days of today 2026-08-11)
    const isNearExpiry = new Date(p.expiryDate) <= new Date('2026-08-20');

    if (stockFilter === 'LowStock' && !isLowStock) return false;
    if (stockFilter === 'NearExpiry' && !isNearExpiry) return false;

    return matchesCategory && matchesSearch;
  });

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !sku || !barcode || !price) {
      showToast('Validation Error', 'Please complete all required fields', 'error');
      return;
    }

    const priceNum = parseFloat(price) || 0;
    const costNum = parseFloat(costPrice) || priceNum * 0.7;
    const reorderNum = parseInt(reorderLevel) || 15;
    const stockNum = parseInt(initialStock) || 30;

    const stockPerBranchData = branches.map(b => ({
      branchId: b.id,
      branchName: b.name,
      quantity: stockNum
    }));

    addProduct({
      sku,
      barcode,
      name,
      category,
      price: priceNum,
      costPrice: costNum,
      unit,
      batchNo,
      expiryDate,
      reorderLevel: reorderNum,
      stockPerBranch: stockPerBranchData
    });

    setShowAddModal(false);
    // Reset form
    setName('');
    setSku('');
    setBarcode('');
    setPrice('');
    setCostPrice('');
  };

  return (
    <div className="space-y-6">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl text-white">
        <div>
          <h1 className="text-xl font-bold">Products & Inventory</h1>
          <p className="text-xs text-slate-400 mt-1">
            Manage stock, batch numbers, expiry dates, and reorder levels.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs flex items-center gap-2 transition self-start sm:self-auto"
          id="add-product-modal-btn"
        >
          <Plus className="w-4 h-4" />
          <span>Add Product</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          
          {/* Search Input */}
          <div className="relative sm:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search product name, SKU, or barcode..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none"
              id="inventory-search-input"
            />
          </div>

          {/* Category Dropdown */}
          <div>
            <select
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none"
              id="inventory-category-select"
            >
              {categories.map(c => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Alert Status Filter */}
          <div>
            <select
              value={stockFilter}
              onChange={e => setStockFilter(e.target.value as any)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none font-medium"
              id="inventory-stock-filter-select"
            >
              <option value="All">All Items Status</option>
              <option value="LowStock">⚠️ Low Stock Alerts</option>
              <option value="NearExpiry">⏳ Near Expiry Items</option>
            </select>
          </div>

        </div>
      </div>

      {/* Products Data Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 font-bold uppercase tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-3.5 px-4">Product & SKU</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Batch & Expiry</th>
                <th className="py-3.5 px-4 text-center">Branch Stock Qty</th>
                <th className="py-3.5 px-4 text-right">Retail Price</th>
                <th className="py-3.5 px-4 text-center">Stock Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 font-medium">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-500">
                    No matching products found in master catalog.
                  </td>
                </tr>
              ) : (
                filteredProducts.map(prod => {
                  const totalStock = prod.stockPerBranch.reduce((acc, sb) => acc + sb.quantity, 0);
                  const isLowStock = totalStock <= prod.reorderLevel;
                  const isNearExpiry = new Date(prod.expiryDate) <= new Date('2026-08-20');

                  return (
                    <tr
                      key={prod.id}
                      className="hover:bg-slate-800/50 transition border-b border-slate-800/40"
                    >
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-100">{prod.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                          SKU: {prod.sku} | BAR: {prod.barcode}
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-semibold text-[11px]">
                          {prod.category}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 font-mono">
                        <div className="text-slate-200">{prod.batchNo}</div>
                        <div
                          className={`text-[10px] flex items-center gap-1 ${
                            isNearExpiry ? 'text-amber-400 font-bold' : 'text-slate-400'
                          }`}
                        >
                          <Calendar className="w-3 h-3" />
                          <span>Exp: {prod.expiryDate}</span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-center">
                        <div className="font-bold font-mono text-white text-sm">
                          {totalStock} {prod.unit}s
                        </div>
                        <div className="text-[10px] text-slate-400">
                          Al Barsha: {prod.stockPerBranch[0]?.quantity || 0}
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-right font-mono font-bold text-emerald-400 text-sm">
                        AED {prod.price.toFixed(2)}
                      </td>

                      <td className="py-3.5 px-4 text-center">
                        {isNearExpiry ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 font-bold text-[10px]">
                            <AlertTriangle className="w-3 h-3" />
                            Near Expiry
                          </span>
                        ) : isLowStock ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-500/20 text-red-300 font-bold text-[10px]">
                            <AlertTriangle className="w-3 h-3" />
                            Low Stock ({totalStock})
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold text-[10px]">
                            <CheckCircle2 className="w-3 h-3" />
                            Healthy
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-lg w-full text-white space-y-4 shadow-2xl animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-bold text-base flex items-center gap-2">
                <Plus className="w-5 h-5 text-emerald-400" />
                <span>Add Master Product SKU</span>
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 text-slate-400 hover:text-white rounded-lg"
                id="close-add-product-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 mb-1 font-semibold">Product Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Al Safa Organic Eggs 10-Pack"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-emerald-500"
                  id="add-prod-name-input"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1 font-semibold">SKU Code *</label>
                  <input
                    type="text"
                    required
                    placeholder="DAI-EGGS-10P"
                    value={sku}
                    onChange={e => setSku(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono focus:outline-none"
                    id="add-prod-sku-input"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1 font-semibold">EAN Barcode *</label>
                  <input
                    type="text"
                    required
                    placeholder="6291009988123"
                    value={barcode}
                    onChange={e => setBarcode(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono focus:outline-none"
                    id="add-prod-barcode-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1 font-semibold">Category</label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none"
                    id="add-prod-category-select"
                  >
                    {categories.filter(c => c !== 'All').map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 mb-1 font-semibold">Selling Price (AED) *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    placeholder="18.50"
                    value={price}
                    onChange={e => setPrice(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono focus:outline-none"
                    id="add-prod-price-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1 font-semibold">Batch No.</label>
                  <input
                    type="text"
                    value={batchNo}
                    onChange={e => setBatchNo(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono focus:outline-none"
                    id="add-prod-batch-input"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1 font-semibold">Expiry Date</label>
                  <input
                    type="date"
                    value={expiryDate}
                    onChange={e => setExpiryDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono focus:outline-none"
                    id="add-prod-expiry-input"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1 font-semibold">Initial Stock</label>
                  <input
                    type="number"
                    value={initialStock}
                    onChange={e => setInitialStock(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono focus:outline-none"
                    id="add-prod-stock-input"
                  />
                </div>
              </div>

              <div className="pt-3 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-xl"
                  id="cancel-add-prod-btn"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-lg"
                  id="save-add-prod-btn"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
