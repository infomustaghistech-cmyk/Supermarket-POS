import React from 'react';
import { useApp } from '../../context/AppContext';
import { Receipt, FileSpreadsheet, Building, ShieldCheck, Download, Printer } from 'lucide-react';

export const VatReportView: React.FC = () => {
  const { currentTenant, salesHistory, setActiveReceipt, showToast } = useApp();

  const handleExport = () => {
    showToast('Export Tax Return', 'FTA VAT Return Report exported as CSV/Excel file');
  };

  // Mock quarterly VAT figures
  const vatPeriods = [
    { period: '2026 Q3 (Current Jul - Sep)', taxableSales: 284500.00, outputVat: 14225.00, inputVat: 6850.00, netPayable: 7375.00, status: 'Filing In Progress' },
    { period: '2026 Q2 (Apr - Jun)', taxableSales: 890200.00, outputVat: 44510.00, inputVat: 21200.00, netPayable: 23310.00, status: 'Filed & Paid' },
    { period: '2026 Q1 (Jan - Mar)', taxableSales: 820150.00, outputVat: 41007.50, inputVat: 19800.00, netPayable: 21207.50, status: 'Filed & Paid' },
  ];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl text-white">
        <div>
          <h1 className="text-xl font-bold">VAT Reports</h1>
          <p className="text-xs text-slate-400 mt-1">
            TRN: <span className="font-mono text-emerald-400">{currentTenant.trn}</span> — 5% UAE VAT output & input ledger.
          </p>
        </div>

        <button
          onClick={handleExport}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs flex items-center gap-2 transition"
          id="export-vat-report-btn"
        >
          <Download className="w-4 h-4" />
          <span>Export Report</span>
        </button>
      </div>

      {/* Tax Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl text-white space-y-1">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Current Quarter Taxable Revenue
          </span>
          <p className="text-2xl font-black text-white font-mono">AED 284,500.00</p>
          <p className="text-[11px] text-slate-400">Total Standard 5% Rated Supplies</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl text-white space-y-1">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Output VAT Due (5%)
          </span>
          <p className="text-2xl font-black text-emerald-400 font-mono">AED 14,225.00</p>
          <p className="text-[11px] text-slate-400">Collected at POS Cashier Tills</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl text-white space-y-1">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Net VAT Payable to FTA
          </span>
          <p className="text-2xl font-black text-amber-400 font-mono">AED 7,375.00</p>
          <p className="text-[11px] text-slate-400">After Input Tax Recoveries (AED 6,850)</p>
        </div>
      </div>

      {/* VAT Periodic Return Ledger Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-4 border-b border-slate-800 font-bold text-sm text-white flex items-center justify-between">
          <span>FTA VAT Return Filing Periods (Form VAT201)</span>
          <span className="text-xs text-emerald-400 font-mono">UAE FTA Compliant</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 font-bold uppercase tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-3.5 px-4">Tax Return Period</th>
                <th className="py-3.5 px-4 text-right">Taxable Supplies (Sales)</th>
                <th className="py-3.5 px-4 text-right">Output VAT (5%)</th>
                <th className="py-3.5 px-4 text-right">Input Tax Recoverable</th>
                <th className="py-3.5 px-4 text-right">Net Tax Payable</th>
                <th className="py-3.5 px-4 text-center">Filing Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 font-mono font-medium">
              {vatPeriods.map((vp, idx) => (
                <tr key={idx} className="hover:bg-slate-800/50 transition">
                  <td className="py-3.5 px-4 font-sans font-bold text-slate-100">
                    {vp.period}
                  </td>
                  <td className="py-3.5 px-4 text-right text-slate-200">
                    AED {vp.taxableSales.toFixed(2)}
                  </td>
                  <td className="py-3.5 px-4 text-right text-emerald-400 font-bold">
                    AED {vp.outputVat.toFixed(2)}
                  </td>
                  <td className="py-3.5 px-4 text-right text-slate-300">
                    - AED {vp.inputVat.toFixed(2)}
                  </td>
                  <td className="py-3.5 px-4 text-right text-amber-400 font-black">
                    AED {vp.netPayable.toFixed(2)}
                  </td>
                  <td className="py-3.5 px-4 text-center font-sans">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        vp.status.includes('Paid')
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      {vp.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Sample UAE Tax Invoice Viewer */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl text-white space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold">Audit Tax Invoice Sample Preview</h2>
          <button
            onClick={() => {
              if (salesHistory.length > 0) setActiveReceipt(salesHistory[0]);
            }}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition flex items-center gap-1.5"
            id="open-tax-receipt-preview-btn"
          >
            <Printer className="w-3.5 h-3.5 text-emerald-400" />
            <span>Open Thermal Tax Receipt Modal</span>
          </button>
        </div>

        <p className="text-xs text-slate-400">
          All point-of-sale receipts printed in cashier tills strictly observe UAE FTA format rules including sequential invoice numbering, clear 5% VAT rate separation, store TRN, and customer copy layout.
        </p>
      </div>

    </div>
  );
};
