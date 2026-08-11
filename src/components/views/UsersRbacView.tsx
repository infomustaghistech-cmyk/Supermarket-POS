import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, Users, CheckSquare, Square, History, Lock } from 'lucide-react';

export const UsersRbacView: React.FC = () => {
  const { users, permissionMatrix, updatePermission, auditLogs, showToast } = useApp();

  const [activeTab, setActiveTab] = useState<'Users' | 'Matrix' | 'Audit'>('Users');

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl text-white">
        <div>
          <h1 className="text-xl font-bold">Users & Roles</h1>
          <p className="text-xs text-slate-400 mt-1">
            Manage user accounts, role permissions, and audit logs.
          </p>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex gap-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('Users')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'Users'
              ? 'bg-emerald-600 text-white shadow'
              : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
          id="rbac-users-tab-btn"
        >
          User Accounts ({users.length})
        </button>

        <button
          onClick={() => setActiveTab('Matrix')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'Matrix'
              ? 'bg-emerald-600 text-white shadow'
              : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
          id="rbac-matrix-tab-btn"
        >
          RBAC Permission Matrix
        </button>

        <button
          onClick={() => setActiveTab('Audit')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'Audit'
              ? 'bg-emerald-600 text-white shadow'
              : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
          id="rbac-audit-tab-btn"
        >
          Security Audit Trail ({auditLogs.length})
        </button>
      </div>

      {/* TAB 1: USERS TABLE */}
      {activeTab === 'Users' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 font-bold uppercase tracking-wider border-b border-slate-800">
                <tr>
                  <th className="py-3.5 px-4">User Name & Email</th>
                  <th className="py-3.5 px-4">Assigned Role</th>
                  <th className="py-3.5 px-4">Outlet Branch</th>
                  <th className="py-3.5 px-4 text-center">Account Status</th>
                  <th className="py-3.5 px-4 text-right">Last Login</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 font-medium">
                {users.map(u => (
                  <tr key={u.id} className="hover:bg-slate-800/50 transition">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-100">{u.name}</div>
                      <div className="text-[10px] text-slate-400">{u.email}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                          u.role === 'Admin'
                            ? 'bg-purple-500/20 text-purple-300'
                            : u.role === 'Manager'
                            ? 'bg-blue-500/20 text-blue-300'
                            : 'bg-emerald-500/20 text-emerald-300'
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-slate-200">{u.branchName}</td>

                    <td className="py-3.5 px-4 text-center">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300">
                        ● {u.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right text-slate-400 font-mono">
                      {u.lastLogin}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: RBAC MATRIX CHECKBOX GRID */}
      {activeTab === 'Matrix' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white space-y-4 shadow-xl">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div>
              <h2 className="text-base font-bold">Module Permission Matrix</h2>
              <p className="text-xs text-slate-400">
                Interactive control matrix governing view, edit, and delete privileges per system module.
              </p>
            </div>
            <button
              onClick={() => showToast('Permissions Saved', 'Updated security role matrix enforced')}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 font-bold text-xs rounded-xl shadow"
              id="save-permissions-btn"
            >
              Save RBAC Policy
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 font-bold uppercase tracking-wider border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">System Module</th>
                  <th className="py-3 px-4 text-center">Can View</th>
                  <th className="py-3 px-4 text-center">Can Edit</th>
                  <th className="py-3 px-4 text-center">Can Delete</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {permissionMatrix.map((pm, idx) => (
                  <tr key={pm.module} className="hover:bg-slate-850">
                    <td className="py-3.5 px-4 font-bold text-slate-100">{pm.module}</td>

                    <td className="py-3.5 px-4 text-center">
                      <input
                        type="checkbox"
                        checked={pm.canView}
                        onChange={e => updatePermission(idx, 'canView', e.target.checked)}
                        className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
                        id={`perm-view-${idx}`}
                      />
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <input
                        type="checkbox"
                        checked={pm.canEdit}
                        onChange={e => updatePermission(idx, 'canEdit', e.target.checked)}
                        className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
                        id={`perm-edit-${idx}`}
                      />
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <input
                        type="checkbox"
                        checked={pm.canDelete}
                        onChange={e => updatePermission(idx, 'canDelete', e.target.checked)}
                        className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
                        id={`perm-delete-${idx}`}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: AUDIT TRAIL LOG */}
      {activeTab === 'Audit' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="p-4 border-b border-slate-800 font-bold text-sm text-white flex items-center justify-between">
            <span>System Audit & Security Activity Log</span>
            <span className="text-xs text-slate-400 font-mono">Immutable Log Entries</span>
          </div>

          <div className="divide-y divide-slate-800/80 p-2">
            {auditLogs.map(log => (
              <div key={log.id} className="p-3 text-xs flex items-center justify-between gap-3 hover:bg-slate-850 rounded-xl transition">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-200">{log.action}</span>
                    <span className="text-[10px] text-slate-400 font-mono">by {log.user}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5 font-mono">{log.details}</p>
                </div>
                <span className="text-[10px] text-slate-500 font-mono shrink-0">
                  {log.timestamp}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
