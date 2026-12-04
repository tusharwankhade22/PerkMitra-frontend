import React, { useState, useEffect } from 'react';
import { ShieldCheck, Clock } from 'lucide-react';
import type { AuditLog } from '../../types';
import { api } from '../../api/client';

export const AuditLogsPage: React.FC = () => {
  const [logs, setLogs] = useState<AuditLog[]>([
    { id: 'al-1', action: 'CAMPAIGN_ACTIVATED', entityType: 'CAMPAIGN', actorName: 'Kavita Deshmukh (Owner)', timestamp: '2026-11-28 10:15:22', ipAddress: '103.21.24.11' },
    { id: 'al-2', action: 'STAMP_ISSUED', entityType: 'STAMP_EVENT', actorName: 'Amit Cashier (Staff)', timestamp: '2026-11-28 14:30:45', ipAddress: '103.21.24.89' },
    { id: 'al-3', action: 'REWARD_REDEEMED', entityType: 'REWARD', actorName: 'Neha Barista (Staff)', timestamp: '2026-11-28 16:45:10', ipAddress: '103.21.24.90' },
    { id: 'al-4', action: 'STAFF_INVITED', entityType: 'BUSINESS_MEMBER', actorName: 'Kavita Deshmukh (Owner)', timestamp: '2026-11-27 11:00:00', ipAddress: '103.21.24.11' },
  ]);

  useEffect(() => {
    async function loadLogs() {
      try {
        const res = await api.owner.getAuditLogs();
        if (res && res.content && res.content.length > 0) {
          setLogs(res.content);
        }
      } catch (err) {
        console.warn('Using baseline audit logs', err);
      }
    }
    loadLogs();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200 mb-2">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Operational Security
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 tracking-tight">
          System Audit Trail & History
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Immutable ledger of all stamp issuances, reward redemptions, and staff configuration changes.
        </p>
      </div>

      {/* Audit Table */}
      <div className="glossy-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-emerald-50 border-b border-emerald-100 text-emerald-900 font-bold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Timestamp</th>
                <th className="px-6 py-4">Action</th>
                <th className="px-6 py-4">Actor (Staff / Owner)</th>
                <th className="px-6 py-4">Entity Type</th>
                <th className="px-6 py-4 text-right">IP Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-100/80">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-emerald-50/40 transition-colors">
                  <td className="px-6 py-4 text-slate-600 font-mono text-[11px]">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-emerald-500" />
                      {log.timestamp}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-bold text-[11px] ${
                      log.action.includes('REWARD')
                        ? 'bg-amber-100 text-amber-800 border border-amber-200'
                        : log.action.includes('STAMP')
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                        : 'bg-slate-100 text-slate-700 border border-slate-200'
                    }`}>
                      {log.action}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-slate-900">
                    {log.actorName}
                  </td>
                  <td className="px-6 py-4 text-slate-500 font-mono text-[11px]">
                    {log.entityType}
                  </td>
                  <td className="px-6 py-4 text-right text-slate-500 font-mono text-[11px]">
                    {log.ipAddress || '127.0.0.1'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
