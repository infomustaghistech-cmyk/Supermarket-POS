import React from 'react';
import { useApp } from '../context/AppContext';
import { X, Printer, CheckCircle2, Building2 } from 'lucide-react';

export const ReceiptModal: React.FC = () => {
  const { activeReceipt, setActiveReceipt, currentTenant, showToast } = useApp();

  if (!activeReceipt) return null;

  const handlePrint = () => {
    showToast('Printing Receipt', 'Sending tax invoice to thermal receipt printer...');
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white text-slate-900 rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header Bar */}
        <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span className="font-semibold text-sm tracking-wide">UAE VAT TAX INVOICE</span>
          </div>
          <button
            onClick={() => setActiveReceipt(null)}
            className="text-slate-400 hover:text-white p-1 rounded-lg transition"
            id="receipt-close-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Invoice Container (Thermal Paper Look) */}
        <div className="p-6 font-mono text-xs text-slate-800 bg-slate-50 space-y-4 max-h-[75vh] overflow-y-auto">
          
          {/* Store Logo & Header */}
          <div className="text-center space-y-1 pb-3 border-b border-dashed border-slate-300">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 font-bold mb-1">
              <Building2 className="w-5 h-5" />
            </div>
            <h2 className="font-extrabold text-base tracking-tight text-slate-900 uppercase">
              {currentTenant.name}
            </h2>
            <p className="text-[11px] text-slate-600 leading-tight">{currentTenant.address}</p>
            <p className="text-[11px] text-slate-600">Tel: {currentTenant.phone}</p>
            <div className="mt-2 pt-2 border-t border-slate-200">
              <p className="font-bold text-slate-900 text-xs">TRN: {currentTenant.trn}</p>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest">TAX INVOICE / فاتورة ضريبية</p>
            </div>
          </div>

          {/* Meta Details */}
          <div className="grid grid-cols-2 gap-2 text-[11px] py-1 border-b border-dashed border-slate-300">
            <div>
              <span className="text-slate-500 block">Invoice No:</span>
              <span className="font-bold text-slate-900">{activeReceipt.invoiceNo}</span>
            </div>
            <div className="text-right">
              <span className="text-slate-500 block">Date & Time:</span>
              <span className="font-medium text-slate-800">{activeReceipt.timestamp.replace('T', ' ')}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Branch:</span>
              <span className="font-medium text-slate-800">{activeReceipt.branchName}</span>
            </div>
            <div className="text-right">
              <span className="text-slate-500 block">Cashier:</span>
              <span className="font-medium text-slate-800">{activeReceipt.cashierName}</span>
            </div>
            {activeReceipt.customerName && activeReceipt.customerName !== 'Walk-in Customer' && (
              <div className="col-span-2 pt-1">
                <span className="text-slate-500">Customer: </span>
                <span className="font-semibold text-slate-900">{activeReceipt.customerName}</span>
              </div>
            )}
          </div>

          {/* Line Items Table */}
          <div>
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-300 text-[10px] text-slate-500 uppercase">
                  <th className="py-1">Item</th>
                  <th className="py-1 text-center">Qty</th>
                  <th className="py-1 text-right">Price</th>
                  <th className="py-1 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-[11px]">
                {activeReceipt.items.map((item, idx) => {
                  const lineTotal = item.product.price * item.quantity;
                  return (
                    <tr key={idx} className="align-top">
                      <td className="py-1.5 pr-2">
                        <div className="font-semibold text-slate-900">{item.product.name}</div>
                        <div className="text-[9px] text-slate-500">BAR: {item.product.barcode}</div>
                      </td>
                      <td className="py-1.5 text-center font-bold text-slate-800">{item.quantity}</td>
                      <td className="py-1.5 text-right text-slate-700">{item.product.price.toFixed(2)}</td>
                      <td className="py-1.5 text-right font-bold text-slate-900">{lineTotal.toFixed(2)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Totals & VAT Breakdown */}
          <div className="pt-2 border-t-2 border-slate-900 space-y-1 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal (Excl. VAT):</span>
              <span>AED {activeReceipt.subtotal.toFixed(2)}</span>
            </div>
            
            {activeReceipt.discountAmount > 0 && (
              <div className="flex justify-between text-emerald-700 font-medium">
                <span>Discount Applied:</span>
                <span>- AED {activeReceipt.discountAmount.toFixed(2)}</span>
              </div>
            )}

            <div className="flex justify-between text-slate-700 font-semibold pt-1 border-t border-slate-200">
              <span>UAE VAT (5%):</span>
              <span>AED {activeReceipt.vatAmount.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-slate-900 font-extrabold text-sm pt-2 border-t-2 border-dashed border-slate-400">
              <span>NET TOTAL (Incl. VAT):</span>
              <span>AED {activeReceipt.total.toFixed(2)}</span>
            </div>
          </div>

          {/* Payment Details */}
          <div className="bg-slate-200/60 p-2.5 rounded-lg space-y-1 text-[11px]">
            <div className="flex justify-between font-semibold">
              <span className="text-slate-600">Payment Method:</span>
              <span className="text-slate-900 uppercase">{activeReceipt.payment.method}</span>
            </div>
            {activeReceipt.payment.method === 'Cash' && (
              <>
                <div className="flex justify-between text-slate-600">
                  <span>Cash Tendered:</span>
                  <span>AED {(activeReceipt.payment.tendered || activeReceipt.total).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-900 font-bold">
                  <span>Change Returned:</span>
                  <span>AED {(activeReceipt.payment.change || 0).toFixed(2)}</span>
                </div>
              </>
            )}
            {activeReceipt.payment.transactionRef && (
              <div className="flex justify-between text-slate-600">
                <span>Auth Ref:</span>
                <span className="font-mono text-[10px]">{activeReceipt.payment.transactionRef}</span>
              </div>
            )}
          </div>

          {/* Barcode Mock */}
          <div className="pt-3 text-center space-y-1 border-t border-dashed border-slate-300">
            <div className="inline-block bg-slate-900 text-white font-mono text-[9px] px-8 py-2 tracking-widest rounded-sm">
              ||||||| | ||||| || |||||||| |||||
            </div>
            <p className="text-[10px] text-slate-500 font-sans">Thank you for shopping at {currentTenant.name}!</p>
            <p className="text-[9px] text-slate-400 font-sans">Returns accepted within 14 days with original tax receipt.</p>
          </div>

        </div>

        {/* Modal Actions */}
        <div className="p-4 bg-slate-100 border-t border-slate-200 flex gap-3">
          <button
            onClick={() => setActiveReceipt(null)}
            className="flex-1 px-4 py-2.5 bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 font-medium rounded-xl text-sm transition"
            id="receipt-done-btn"
          >
            Close
          </button>
          <button
            onClick={handlePrint}
            className="flex-1 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-sm shadow-md flex items-center justify-center gap-2 transition"
            id="receipt-print-btn"
          >
            <Printer className="w-4 h-4" />
            Print Receipt
          </button>
        </div>

      </div>
    </div>
  );
};
