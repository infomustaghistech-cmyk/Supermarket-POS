import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Product, CartItem, PaymentDetails } from '../../types';
import {
  Search,
  Barcode,
  Plus,
  Minus,
  Trash2,
  DollarSign,
  CreditCard,
  Layers,
  PauseCircle,
  Tag,
  Printer,
  CheckCircle2,
  AlertCircle,
  Wifi,
  HardDrive,
  Scale,
  RefreshCw,
  X,
  User,
  ShoppingBag
} from 'lucide-react';

export const PosTillView: React.FC = () => {
  const {
    currentTenant,
    currentBranch,
    products,
    cart,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    appliedDiscountPercent,
    setAppliedDiscountPercent,
    discountCode,
    setDiscountCode,
    heldOrders,
    holdCurrentOrder,
    restoreHeldOrder,
    completeSale,
    hardwareDevices,
    showToast
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');

  // Payment Modal State
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'Cash' | 'Card' | 'Split'>('Card');
  const [cashTendered, setCashTendered] = useState<string>('');
  
  // Held Orders Drawer
  const [showHeldModal, setShowHeldModal] = useState(false);

  const categories = [
    'All',
    'Dairy & Eggs',
    'Beverages',
    'Grains & Staples',
    'Fresh Produce',
    'Snacks',
    'Household',
  ];

  // Filter products by search & category
  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.barcode.includes(searchQuery) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Calculate totals
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discountAmount = (subtotal * appliedDiscountPercent) / 100;
  const taxableSubtotal = subtotal - discountAmount;
  const vatAmount = taxableSubtotal * currentTenant.vatRate; // 5% UAE VAT
  const netTotal = taxableSubtotal + vatAmount;

  const handleApplyDiscountCode = () => {
    if (discountCode.toUpperCase() === 'SAVE10' || discountCode.toUpperCase() === 'DAIRY15') {
      setAppliedDiscountPercent(15);
      showToast('Discount Applied', '15% Promotional Discount Applied to Cart!');
    } else if (discountCode.trim() !== '') {
      setAppliedDiscountPercent(5);
      showToast('Discount Applied', '5% Customer Privilege Discount Applied');
    } else {
      setAppliedDiscountPercent(0);
    }
  };

  const handleBarcodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const exactBarcodeMatch = products.find(p => p.barcode === searchQuery.trim());
    if (exactBarcodeMatch) {
      addToCart(exactBarcodeMatch, 1);
      showToast('Barcode Scanned', `Added 1x ${exactBarcodeMatch.name}`);
      setSearchQuery('');
    } else if (filteredProducts.length === 1) {
      addToCart(filteredProducts[0], 1);
      setSearchQuery('');
    }
  };

  const handleExecutePayment = () => {
    const tenderedNum = parseFloat(cashTendered) || netTotal;
    const changeVal = paymentMethod === 'Cash' ? Math.max(0, tenderedNum - netTotal) : 0;

    const paymentInfo: PaymentDetails = {
      method: paymentMethod,
      cashAmount: paymentMethod === 'Cash' || paymentMethod === 'Split' ? tenderedNum : 0,
      cardAmount: paymentMethod === 'Card' || paymentMethod === 'Split' ? netTotal : 0,
      tendered: tenderedNum,
      change: changeVal,
      transactionRef: paymentMethod !== 'Cash' ? `AUTH-UAE-${Math.floor(100000 + Math.random() * 900000)}` : undefined
    };

    completeSale(paymentInfo, customerName || 'Walk-in Customer', customerPhone);
    setShowPaymentModal(false);
    setCashTendered('');
    setCustomerName('');
    setCustomerPhone('');
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4.5rem)] bg-slate-950 text-slate-100 -m-6 p-4 font-sans select-none overflow-hidden">
      
      {/* POS Header Strip */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 px-4 mb-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold text-xs flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            Online
          </div>
          <div>
            <h2 className="text-sm font-bold text-white">
              <span>{currentBranch.name}</span>
              <span className="text-slate-500 mx-1">|</span>
              <span className="text-xs text-slate-400">Till #01 — Hamdan</span>
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {heldOrders.length > 0 && (
            <button
              onClick={() => setShowHeldModal(true)}
              className="bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 border border-amber-500/40 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
              id="view-held-orders-btn"
            >
              <PauseCircle className="w-4 h-4 text-amber-400" />
              <span>{heldOrders.length} Held Basket(s)</span>
            </button>
          )}

          <button
            onClick={() => {
              if (cart.length > 0) holdCurrentOrder('Quick hold from header');
            }}
            disabled={cart.length === 0}
            className="bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border border-slate-700 transition"
            id="hold-basket-btn"
          >
            <PauseCircle className="w-3.5 h-3.5 text-amber-400" />
            <span>Hold Basket</span>
          </button>

          <button
            onClick={clearCart}
            disabled={cart.length === 0}
            className="bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-red-400 px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border border-slate-700 transition"
            id="clear-basket-btn"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Main Kiosk Content Area */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 overflow-hidden min-h-0">
        
        {/* LEFT / CENTER PANEL: Product Catalog & Touch Grid (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col gap-3 h-full overflow-hidden">
          
          {/* Search & Barcode Lookup Bar */}
          <form onSubmit={handleBarcodeSubmit} className="flex gap-2 shrink-0">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Scan barcode or type item name / SKU..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 font-medium focus:outline-none shadow-inner"
                id="pos-search-input"
              />
            </div>
            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 shadow-md transition shrink-0"
              id="barcode-scan-submit-btn"
            >
              <Barcode className="w-4 h-4" />
              <span>Scan Barcode</span>
            </button>
          </form>

          {/* Category Pill Tabs */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 shrink-0 scrollbar-none">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition border ${
                  selectedCategory === cat
                    ? 'bg-emerald-600 border-emerald-500 text-white shadow-md'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-850'
                }`}
                id={`pos-category-${cat.replace(/\s+/g, '-').toLowerCase()}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product Cards Touch Grid */}
          <div className="flex-1 overflow-y-auto pr-1 grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-2.5 min-h-0">
            {filteredProducts.map(product => {
              const stockInBranch =
                product.stockPerBranch.find(sb => sb.branchId === currentBranch.id)?.quantity || 0;
              const isLowStock = stockInBranch <= product.reorderLevel;

              return (
                <button
                  key={product.id}
                  onClick={() => addToCart(product, 1)}
                  className="bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/60 p-3 rounded-2xl flex flex-col justify-between text-left transition group shadow-sm active:scale-98"
                  id={`pos-product-${product.id}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-1 mb-1">
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                        {product.category}
                      </span>
                      <span
                        className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                          isLowStock ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {stockInBranch} in stock
                      </span>
                    </div>

                    <h4 className="text-xs font-bold text-slate-100 group-hover:text-emerald-300 line-clamp-2 leading-tight">
                      {product.name}
                    </h4>
                  </div>

                  <div className="mt-2 pt-2 border-t border-slate-800/80 flex items-center justify-between">
                    <span className="text-xs font-extrabold text-emerald-400 font-mono">
                      AED {product.price.toFixed(2)}
                    </span>
                    <span className="w-6 h-6 rounded-lg bg-emerald-600/20 text-emerald-400 flex items-center justify-center font-bold text-xs group-hover:bg-emerald-600 group-hover:text-white transition">
                      +
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

        </div>

        {/* RIGHT PANEL: Live Cart / Basket & Checkout (5 Cols) */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col h-full overflow-hidden shadow-2xl">
          
          {/* Customer Info Header */}
          <div className="pb-3 border-b border-slate-800 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-emerald-400" />
              <span className="font-bold text-xs uppercase tracking-wider text-slate-200">
                Active Order Basket
              </span>
            </div>
            <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/50">
              {cart.reduce((sum, i) => sum + i.quantity, 0)} Items
            </span>
          </div>

          {/* Customer Loyalty Link Bar */}
          <div className="py-2.5 border-b border-slate-800 flex items-center gap-2 text-xs shrink-0">
            <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <input
              type="text"
              placeholder="Customer Name / Loyalty Phone..."
              value={customerName}
              onChange={e => setCustomerName(e.target.value)}
              className="bg-transparent border-none text-xs text-white placeholder-slate-500 focus:outline-none w-full font-medium"
              id="pos-customer-input"
            />
          </div>

          {/* Cart Items Scroll Area */}
          <div className="flex-1 overflow-y-auto py-2 space-y-2 divide-y divide-slate-800/60 min-h-0">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-500 space-y-2">
                <ShoppingBag className="w-12 h-12 text-slate-700 stroke-[1.5]" />
                <p className="text-xs font-semibold text-slate-400">Basket is empty</p>
                <p className="text-[11px] text-slate-600 max-w-xs">
                  Scan product barcodes or tap items on the product grid to build order.
                </p>
              </div>
            ) : (
              cart.map(item => (
                <div key={item.product.id} className="pt-2 text-xs flex items-center justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <h5 className="font-bold text-slate-200 truncate">{item.product.name}</h5>
                    <p className="text-[10px] text-slate-400 font-mono">
                      AED {item.product.price.toFixed(2)} / {item.product.unit}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-1.5 bg-slate-950 px-2 py-1 rounded-xl border border-slate-800">
                    <button
                      onClick={() => updateCartQty(item.product.id, -1)}
                      className="p-1 text-slate-400 hover:text-white transition"
                      id={`cart-minus-${item.product.id}`}
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="font-mono font-bold text-xs text-white px-1.5">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateCartQty(item.product.id, 1)}
                      className="p-1 text-slate-400 hover:text-white transition"
                      id={`cart-plus-${item.product.id}`}
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="text-right w-16 font-mono font-bold text-slate-100">
                    AED {(item.product.price * item.quantity).toFixed(2)}
                  </div>

                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="text-slate-500 hover:text-red-400 p-1 transition"
                    id={`cart-remove-${item.product.id}`}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Discount & Promo Code Entry */}
          <div className="pt-3 border-t border-slate-800 shrink-0 space-y-2">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Promo code (e.g. DAIRY15)..."
                  value={discountCode}
                  onChange={e => setDiscountCode(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none uppercase font-mono"
                  id="promo-code-input"
                />
              </div>
              <button
                onClick={handleApplyDiscountCode}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition"
                id="apply-promo-btn"
              >
                Apply
              </button>
            </div>

            {/* Calculations Summary */}
            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 space-y-1.5 text-xs font-mono">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal (Excl. Tax):</span>
                <span>AED {subtotal.toFixed(2)}</span>
              </div>

              {appliedDiscountPercent > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Discount ({appliedDiscountPercent}%):</span>
                  <span>- AED {discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-300">
                <span>5% UAE VAT (FTA Tax):</span>
                <span>AED {vatAmount.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-white font-extrabold text-sm pt-2 border-t border-slate-800 font-mono">
                <span>NET PAYABLE:</span>
                <span className="text-emerald-400">AED {netTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Main Action Payment Buttons */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                onClick={() => {
                  setPaymentMethod('Cash');
                  setShowPaymentModal(true);
                }}
                disabled={cart.length === 0}
                className="py-3 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white font-extrabold text-xs rounded-xl shadow-lg transition flex items-center justify-center gap-2"
                id="pay-cash-btn"
              >
                <DollarSign className="w-4 h-4" />
                <span>PAY CASH</span>
              </button>

              <button
                onClick={() => {
                  setPaymentMethod('Card');
                  setShowPaymentModal(true);
                }}
                disabled={cart.length === 0}
                className="py-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white font-extrabold text-xs rounded-xl shadow-lg transition flex items-center justify-center gap-2"
                id="pay-card-btn"
              >
                <CreditCard className="w-4 h-4" />
                <span>PAY CARD</span>
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* Hardware Status Footer */}
      <div className="mt-3 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 flex items-center justify-between shrink-0 text-xs">
        <div className="flex items-center gap-2 text-slate-400 font-medium">
          <HardDrive className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-[11px] text-slate-400">Hardware:</span>
        </div>

        <div className="flex items-center gap-4 text-[11px]">
          {hardwareDevices.map(dev => (
            <div key={dev.id} className="flex items-center gap-1.5">
              <span
                className={`w-2 h-2 rounded-full ${
                  dev.status === 'Connected' ? 'bg-emerald-400' : 'bg-red-500'
                }`}
              />
              <span className="text-slate-300 font-semibold">{dev.type}:</span>
              <span
                className={dev.status === 'Connected' ? 'text-emerald-400 font-mono' : 'text-red-400 font-mono'}
              >
                {dev.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Processing Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl text-white space-y-5 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-bold text-base flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-emerald-400" />
                <span>Process Customer Checkout</span>
              </h3>
              <button
                onClick={() => setShowPaymentModal(false)}
                className="p-1 text-slate-400 hover:text-white rounded-lg"
                id="payment-modal-close-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Payment Method Selector */}
            <div className="grid grid-cols-3 gap-2">
              {(['Cash', 'Card', 'Split'] as const).map(method => (
                <button
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  className={`py-2.5 rounded-xl text-xs font-bold transition border ${
                    paymentMethod === method
                      ? 'bg-emerald-600 border-emerald-500 text-white shadow-md'
                      : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-750'
                  }`}
                  id={`payment-method-${method.toLowerCase()}`}
                >
                  {method}
                </button>
              ))}
            </div>

            {/* Payable Summary */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center space-y-1">
              <p className="text-xs text-slate-400">Total Net Amount Payable (5% VAT Incl)</p>
              <p className="text-3xl font-black text-emerald-400 font-mono">
                AED {netTotal.toFixed(2)}
              </p>
            </div>

            {/* Tendered Input for Cash */}
            {paymentMethod === 'Cash' && (
              <div className="space-y-2">
                <label className="text-xs font-medium text-slate-300 block">
                  Cash Tendered (AED):
                </label>
                <input
                  type="number"
                  step="0.01"
                  placeholder={`e.g. ${Math.ceil(netTotal)}`}
                  value={cashTendered}
                  onChange={e => setCashTendered(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-4 py-2.5 text-lg font-mono font-bold text-white focus:outline-none"
                  id="cash-tendered-input"
                />

                {parseFloat(cashTendered) > netTotal && (
                  <div className="flex justify-between text-xs font-mono font-bold text-emerald-400 bg-emerald-950/40 p-2 rounded-lg border border-emerald-800/50">
                    <span>Change to return:</span>
                    <span>AED {(parseFloat(cashTendered) - netTotal).toFixed(2)}</span>
                  </div>
                )}
              </div>
            )}

            {/* Quick Actions */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowPaymentModal(false)}
                className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl text-xs transition"
                id="cancel-payment-btn"
              >
                Cancel
              </button>
              <button
                onClick={handleExecutePayment}
                className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-xl text-xs shadow-lg transition flex items-center justify-center gap-2"
                id="confirm-payment-btn"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>COMPLETE & PRINT</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Held Orders Modal Drawer */}
      {showHeldModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-lg w-full text-white space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-bold text-base flex items-center gap-2">
                <PauseCircle className="w-5 h-5 text-amber-400" />
                <span>Held Baskets ({heldOrders.length})</span>
              </h3>
              <button
                onClick={() => setShowHeldModal(false)}
                className="p-1 text-slate-400 hover:text-white rounded-lg"
                id="held-orders-modal-close-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {heldOrders.map(hold => {
                const totalVal = hold.items.reduce(
                  (sum, i) => sum + i.product.price * i.quantity,
                  0
                );
                return (
                  <div
                    key={hold.id}
                    className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-amber-300">{hold.customerName}</span>
                        <span className="text-[10px] text-slate-500 font-mono">Held at {hold.heldAt}</span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {hold.items.length} items • AED {totalVal.toFixed(2)}
                      </p>
                      {hold.note && <p className="text-[10px] text-slate-500 italic mt-0.5">{hold.note}</p>}
                    </div>

                    <button
                      onClick={() => {
                        restoreHeldOrder(hold.id);
                        setShowHeldModal(false);
                      }}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition"
                      id={`restore-hold-${hold.id}`}
                    >
                      Restore Basket
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
