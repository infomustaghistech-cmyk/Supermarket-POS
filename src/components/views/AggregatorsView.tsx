import React from 'react';
import { useApp } from '../../context/AppContext';
import { AggregatorPlatform, AggregatorStatus } from '../../types';
import { Bike, Clock, ArrowRight, ToggleLeft, ToggleRight, CheckCircle2 } from 'lucide-react';

export const AggregatorsView: React.FC = () => {
  const {
    aggregatorOrders,
    updateAggregatorStatus,
    aggregatorSync,
    toggleAggregatorSync
  } = useApp();

  const columns: AggregatorStatus[] = ['New', 'Preparing', 'Ready', 'Dispatched'];

  const platforms: { name: AggregatorPlatform; color: string; badgeBg: string }[] = [
    { name: 'Talabat', color: 'text-orange-400', badgeBg: 'bg-orange-500/20 text-orange-300 border-orange-500/40' },
    { name: 'Careem', color: 'text-emerald-400', badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' },
    { name: 'InstaShop', color: 'text-purple-400', badgeBg: 'bg-purple-500/20 text-purple-300 border-purple-500/40' },
    { name: 'Deliveroo', color: 'text-teal-400', badgeBg: 'bg-teal-500/20 text-teal-300 border-teal-500/40' },
  ];

  const getPlatformStyle = (pName: AggregatorPlatform) => {
    return platforms.find(p => p.name === pName) || platforms[0];
  };


  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl text-white">
        <div>
          <h1 className="text-xl font-bold">Aggregator Orders</h1>
          <p className="text-xs text-slate-400 mt-1">
            Orders from Talabat, Careem, InstaShop, and Deliveroo.
          </p>
        </div>
      </div>


      {/* Platform Live Sync Toggle Bar */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
          Delivery Channel API Live Toggles:
        </span>

        <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
          {platforms.map(p => {
            const isSyncOn = aggregatorSync[p.name];
            return (
              <button
                key={p.name}
                onClick={() => toggleAggregatorSync(p.name)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border transition ${
                  isSyncOn
                    ? 'bg-slate-850 border-slate-700 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-500 line-through'
                }`}
                id={`toggle-sync-${p.name.toLowerCase()}`}
              >
                <span className={`font-bold ${p.color}`}>{p.name}</span>
                {isSyncOn ? (
                  <ToggleRight className="w-5 h-5 text-emerald-400" />
                ) : (
                  <ToggleLeft className="w-5 h-5 text-slate-600" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Kanban Board Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {columns.map(col => {
          const colOrders = aggregatorOrders.filter(o => o.status === col);

          return (
            <div
              key={col}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col min-h-[500px]"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
                <span className="font-extrabold text-xs uppercase tracking-wider text-slate-200">
                  {col}
                </span>
                <span className="w-6 h-6 rounded-full bg-slate-800 text-emerald-400 font-mono font-bold text-xs flex items-center justify-center">
                  {colOrders.length}
                </span>
              </div>

              {/* Cards Container */}
              <div className="space-y-3 flex-1 overflow-y-auto">
                {colOrders.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-600 italic">
                    No orders in {col} stage
                  </div>
                ) : (
                  colOrders.map(ord => {
                    const pStyle = getPlatformStyle(ord.platform);
                    const nextStatus: Record<AggregatorStatus, AggregatorStatus | null> = {
                      New: 'Preparing',
                      Preparing: 'Ready',
                      Ready: 'Dispatched',
                      Dispatched: null
                    };
                    const next = nextStatus[ord.status];

                    return (
                      <div
                        key={ord.id}
                        className="bg-slate-950 border border-slate-800 hover:border-slate-700 p-4 rounded-xl text-white space-y-3 shadow-md"
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase border ${pStyle.badgeBg}`}
                          >
                            {ord.platform}
                          </span>
                          <span className="font-mono text-xs font-bold text-slate-300">
                            {ord.orderNumber}
                          </span>
                        </div>

                        <div>
                          <h4 className="font-bold text-xs text-slate-100">{ord.customerName}</h4>
                          <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">
                            {ord.customerAddress}
                          </p>
                        </div>

                        {/* Line Items List */}
                        <div className="bg-slate-900 p-2.5 rounded-lg text-[11px] space-y-1 font-sans">
                          {ord.items.map((item, idx) => (
                            <div key={idx} className="flex justify-between text-slate-300">
                              <span>
                                {item.qty}x {item.name}
                              </span>
                              <span className="font-mono text-slate-400">
                                AED {(item.price * item.qty).toFixed(2)}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                          <div>
                            <span className="text-[10px] text-slate-500 block">Total Payable:</span>
                            <span className="font-mono font-black text-emerald-400 text-xs">
                              AED {ord.total.toFixed(2)}
                            </span>
                          </div>

                          {next && (
                            <button
                              onClick={() => updateAggregatorStatus(ord.id, next)}
                              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow transition flex items-center gap-1"
                              id={`advance-order-${ord.id}`}
                            >
                              <span>Move {next}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
