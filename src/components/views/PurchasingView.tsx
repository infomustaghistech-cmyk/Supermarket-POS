import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { POStatus, POLineItem } from '../../types';
import {
  Truck,
  Plus,
  CheckCircle2,
  FileText,
  PackageCheck,
  Receipt,
  Building,
  DollarSign,
  X,
  ChevronRight,
  ArrowRight
} from 'lucide-react';

export const PurchasingView: React.FC = () => {
  const {
    vendors,
    purchaseOrders,
    createPurchaseOrder,
    updatePOStatus,
    branches,
    products,
    showToast
  } = useApp();

  const [activeTab, setActiveTab] = useState<'POs' | 'Vendors'>('POs');
  const [showCreatePOModal, setShowCreatePOModal] = useState(false);

  // New PO State
  const [selectedVendorId, setSelectedVendorId] = useState(vendors[0]?.id || '');
  const [selectedBranchId, setSelectedBranchId] = useState(branches[0]?.id || '');
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || '');
  const [poQty, setPoQty] = useState('100');

  const steps: POStatus[] = ['PO Issued', 'GRN Received', 'Vendor Invoiced'];

  const handleCreatePO = (e: React.FormEvent) => {
    e.preventDefault();
    const vendor = vendors.find(v => v.id === selectedVendorId);
    const branch = branches.find(b => b.id === selectedBranchId);
    const prod = products.find(p => p.id === selectedProductId);

    if (!vendor || !branch || !prod) {
      showToast('Form Error', 'Please select a vendor, branch, and product', 'error');
      return;
    }

    const qtyNum = parseInt(poQty) || 50;
    const unitPrice = prod.costPrice;
    const lineTotal = unitPrice * qtyNum;

    const lineItem: POLineItem = {
      productId: prod.id,
      productName: prod.name,
      quantity: qtyNum,
      unitPrice,
      totalPrice: lineTotal
    };

    createPurchaseOrder({
      vendorId: vendor.id,
      vendorName: vendor.name,
      branchId: branch.id,
      branchName: branch.name,
      items: [lineItem],
      totalAmount: lineTotal,
      orderDate: new Date().toISOString().substring(0, 10),
      expectedDelivery: '2026-08-18'
    });

    setShowCreatePOModal(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl text-white">
        <div>
          <h1 className="text-xl font-bold">Purchasing & Vendors</h1>
          <p className="text-xs text-slate-400 mt-1">
            Create purchase orders and track GRN and vendor invoices.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowCreatePOModal(true)}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs flex items-center gap-2 transition"
            id="create-po-modal-btn"
          >
            <Plus className="w-4 h-4" />
            <span>New Purchase Order</span>
          </button>
        </div>
      </div>

      {/* Mode Sub-tabs */}
      <div className="flex gap-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('POs')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'POs'
              ? 'bg-emerald-600 text-white shadow'
              : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
          id="po-tab-btn"
        >
          Purchase Orders ({purchaseOrders.length})
        </button>

        <button
          onClick={() => setActiveTab('Vendors')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'Vendors'
              ? 'bg-emerald-600 text-white shadow'
              : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
          id="vendor-tab-btn"
        >
          Approved Vendors ({vendors.length})
        </button>
      </div>

      {/* TAB 1: PURCHASE ORDERS PIPELINE */}
      {activeTab === 'POs' && (
        <div className="space-y-4">
          {purchaseOrders.map(po => {
            const currentStepIndex = steps.indexOf(po.status as POStatus);

            return (
              <div
                key={po.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-white space-y-4 shadow-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-base font-extrabold text-emerald-400">
                        {po.poNumber}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-800 text-slate-300">
                        {po.branchName}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Vendor: <span className="text-slate-200 font-semibold">{po.vendorName}</span> | Issued: {po.orderDate}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-sm font-extrabold text-white font-mono">
                      AED {po.totalAmount.toFixed(2)}
                    </span>

                    {/* Step Advancement Buttons */}
                    {po.status === 'PO Issued' && (
                      <button
                        onClick={() => updatePOStatus(po.id, 'GRN Received')}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow transition flex items-center gap-1.5"
                        id={`mark-grn-${po.id}`}
                      >
                        <PackageCheck className="w-3.5 h-3.5" />
                        <span>Confirm GRN Received</span>
                      </button>
                    )}

                    {po.status === 'GRN Received' && (
                      <button
                        onClick={() => updatePOStatus(po.id, 'Vendor Invoiced')}
                        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow transition flex items-center gap-1.5"
                        id={`mark-invoiced-${po.id}`}
                      >
                        <Receipt className="w-3.5 h-3.5" />
                        <span>Match Vendor Invoice</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* VISUAL STATUS PIPELINE STEPPER */}
                <div className="grid grid-cols-3 gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800/80">
                  {steps.map((step, idx) => {
                    const isPassed = currentStepIndex >= idx;
                    const isCurrent = currentStepIndex === idx;

                    return (
                      <div key={step} className="flex items-center gap-2">
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                            isPassed
                              ? 'bg-emerald-500 text-slate-950 font-extrabold'
                              : 'bg-slate-800 text-slate-500'
                          }`}
                        >
                          {isPassed ? '✓' : idx + 1}
                        </div>
                        <div className="min-w-0">
                          <p
                            className={`text-xs font-bold leading-tight ${
                              isCurrent
                                ? 'text-emerald-400'
                                : isPassed
                                ? 'text-slate-200'
                                : 'text-slate-500'
                            }`}
                          >
                            {step}
                          </p>
                          <p className="text-[10px] text-slate-500">
                            {idx === 0 ? 'Issued to Vendor' : idx === 1 ? 'Items Stocked' : 'Payment Cleared'}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Line Items Detail */}
                <div className="text-xs bg-slate-950/40 p-3 rounded-xl border border-slate-800/50">
                  <p className="font-bold text-slate-400 mb-2 uppercase text-[10px] tracking-wider">
                    Procured Line Items:
                  </p>
                  <div className="space-y-1">
                    {po.items.map((item, i) => (
                      <div key={i} className="flex justify-between text-slate-300">
                        <span>
                          {item.productName} ({item.quantity} units)
                        </span>
                        <span className="font-mono text-slate-200">
                          AED {item.totalPrice.toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: VENDORS LIST */}
      {activeTab === 'Vendors' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {vendors.map(v => (
            <div
              key={v.id}
              className="bg-slate-900 border border-slate-800 p-5 rounded-2xl text-white space-y-3 shadow-sm hover:border-slate-700 transition"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-extrabold text-base text-white">{v.name}</h3>
                  <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800/40 mt-1 inline-block">
                    {v.category}
                  </span>
                </div>
                <div className="text-right font-mono">
                  <p className="text-[10px] text-slate-400">Outstanding Balance:</p>
                  <p className="text-sm font-bold text-amber-400">
                    AED {v.outstandingBalance.toFixed(2)}
                  </p>
                </div>
              </div>

              <div className="text-xs text-slate-300 space-y-1 pt-2 border-t border-slate-800">
                <p>Contact: <span className="text-slate-100 font-medium">{v.contactPerson}</span></p>
                <p>Email: <span className="text-slate-400">{v.email}</span></p>
                <p>Phone: <span className="text-slate-400">{v.phone}</span></p>
                <p className="font-mono text-[11px] text-slate-400">Vendor TRN: {v.trn}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create PO Modal */}
      {showCreatePOModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-md w-full text-white space-y-4 shadow-2xl animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-bold text-base flex items-center gap-2">
                <Plus className="w-5 h-5 text-emerald-400" />
                <span>Issue New Purchase Order</span>
              </h3>
              <button
                onClick={() => setShowCreatePOModal(false)}
                className="p-1 text-slate-400 hover:text-white rounded-lg"
                id="close-po-modal-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePO} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 mb-1 font-semibold">Select Vendor *</label>
                <select
                  value={selectedVendorId}
                  onChange={e => setSelectedVendorId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none"
                  id="po-vendor-select"
                >
                  {vendors.map(v => (
                    <option key={v.id} value={v.id}>{v.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-300 mb-1 font-semibold">Receiving Outlet Branch *</label>
                <select
                  value={selectedBranchId}
                  onChange={e => setSelectedBranchId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none"
                  id="po-branch-select"
                >
                  {branches.map(b => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-300 mb-1 font-semibold">Select Product Item *</label>
                <select
                  value={selectedProductId}
                  onChange={e => setSelectedProductId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none"
                  id="po-product-select"
                >
                  {products.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name} (Cost: AED {p.costPrice.toFixed(2)})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-300 mb-1 font-semibold">Procurement Quantity *</label>
                <input
                  type="number"
                  required
                  value={poQty}
                  onChange={e => setPoQty(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono focus:outline-none"
                  id="po-qty-input"
                />
              </div>

              <div className="pt-3 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowCreatePOModal(false)}
                  className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-xl"
                  id="cancel-create-po-btn"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-lg"
                  id="save-create-po-btn"
                >
                  Issue Purchase Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
