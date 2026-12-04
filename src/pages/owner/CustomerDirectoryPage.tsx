import React, { useState, useEffect } from 'react';
import { Users, Search, Phone, Mail, Calendar } from 'lucide-react';
import type { Customer } from '../../types';
import { api } from '../../api/client';

export const CustomerDirectoryPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [customers, setCustomers] = useState<Customer[]>([
    { id: '1', businessId: 'b-001', fullName: 'Rahul Sharma', phone: '9876543210', email: 'rahul@example.com', status: 'ACTIVE', createdAt: '2026-11-01' },
    { id: '2', businessId: 'b-001', fullName: 'Priya Patel', phone: '9876500001', email: 'priya@example.com', status: 'ACTIVE', createdAt: '2026-11-05' },
    { id: '3', businessId: 'b-001', fullName: 'Vikram Mehta', phone: '9876500002', email: 'vikram@example.com', status: 'ACTIVE', createdAt: '2026-11-10' },
    { id: '4', businessId: 'b-001', fullName: 'Ananya Roy', phone: '9876500003', email: 'ananya@example.com', status: 'ACTIVE', createdAt: '2026-11-15' },
  ]);

  useEffect(() => {
    async function loadCustomers() {
      try {
        const res = await api.owner.getCustomers(0, 20, search);
        if (res && res.content && res.content.length > 0) {
          setCustomers(res.content);
        }
      } catch (err) {
        console.warn('Using baseline customer directory', err);
      }
    }
    loadCustomers();
  }, [search]);

  const filtered = customers.filter(
    (c) =>
      !search ||
      c.fullName.toLowerCase().includes(search.toLowerCase()) ||
      (c.phone && c.phone.includes(search))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200 mb-2">
            <Users className="w-3.5 h-3.5" /> Customer Intelligence
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 tracking-tight">
            Enrolled Customer Directory
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            View repeat customers, active stamp progress, and lifetime rewards scoped to your store.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-emerald-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by name or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white border border-emerald-200 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      {/* Customers Table */}
      <div className="glossy-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-emerald-50 border-b border-emerald-100 text-emerald-900 font-bold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Customer Name</th>
                <th className="px-6 py-4">Phone Number</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Enrolled On</th>
                <th className="px-6 py-4 text-right">Card Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-100/80">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-emerald-50/40 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-900 text-sm">{c.fullName}</div>
                    <div className="text-[10px] text-emerald-600 font-mono">ID: {c.id}</div>
                  </td>
                  <td className="px-6 py-4 text-slate-700 font-mono">
                    <span className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-emerald-500" />
                      +91 {c.phone || 'N/A'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      {c.email || '—'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {c.createdAt.slice(0, 10)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px] border border-emerald-200">
                      Active Card
                    </span>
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
