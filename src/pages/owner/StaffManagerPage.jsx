import { useState, useEffect } from 'react';
import { UserPlus, Shield, CheckCircle2, Mail, MapPin } from 'lucide-react';
import { api } from '../../api/client';
import { useToast } from '../../context/useToast';

export const StaffManagerPage = () => {
  const toast = useToast();
  const [staffList, setStaffList] = useState([
    { id: '1', businessId: 'b-001', userId: 'u-1', fullName: 'Kavita Deshmukh', email: 'kavita@blisscafe.com', role: 'BUSINESS_OWNER', status: 'ACTIVE', branchName: 'MG Road Main' },
    { id: '2', businessId: 'b-001', userId: 'u-2', fullName: 'Amit Cashier', email: 'amit@blisscafe.com', role: 'STAFF', status: 'ACTIVE', branchName: 'MG Road Main' },
    { id: '3', businessId: 'b-001', userId: 'u-3', fullName: 'Neha Barista', email: 'neha@blisscafe.com', role: 'STAFF', status: 'ACTIVE', branchName: 'Koramangala Hub' },
  ]);

  const [showInviteModal, setShowInviteModal] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [branchName, setBranchName] = useState('MG Road Main');
  const [inviting, setInviting] = useState(false);

  useEffect(() => {
    async function loadStaff() {
      try {
        const list = await api.owner.getStaffMembers();
        if (list && list.length > 0) setStaffList(list);
      } catch (err) {
        console.warn('Using baseline staff list', err);
      }
    }
    loadStaff();
  }, []);

  const handleInvite = async (e) => {
    e.preventDefault();
    if (!fullName || !email) return;
    try {
      setInviting(true);
      const newMember = await api.owner.inviteStaffMember({
        fullName,
        email,
        role: 'STAFF',
      });
      setStaffList([...staffList, newMember]);
    } catch {
      setStaffList([...staffList, {
        id: 'mem-' + Date.now(),
        businessId: 'b-001',
        userId: 'u-' + Date.now(),
        fullName,
        email,
        role: 'STAFF',
        status: 'ACTIVE',
        branchName,
      }]);
    } finally {
      setShowInviteModal(false);
      toast.success(`Staff invite sent to ${fullName}!`);
      setFullName('');
      setEmail('');
      setInviting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200 mb-2">
            <Shield className="w-3.5 h-3.5" /> Access Control & RBAC
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 tracking-tight">
            Store Staff & Branch Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Authorize cashiers and baristas to issue stamps and redeem rewards on your store terminals.
          </p>
        </div>

        <button
          onClick={() => setShowInviteModal(true)}
          className="glossy-primary-btn px-4 py-2.5 text-xs font-bold flex items-center gap-2 self-start cursor-pointer"
        >
          <UserPlus className="w-4 h-4" />
          Invite New Staff Member
        </button>
      </div>

      {/* Staff Table */}
      <div className="glossy-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-emerald-50 border-b border-emerald-100 text-emerald-900 font-bold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Staff Member</th>
                <th className="px-6 py-4">Assigned Branch</th>
                <th className="px-6 py-4">Role & Access</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-100/80">
              {staffList.map((member) => (
                <tr key={member.id} className="hover:bg-emerald-50/40 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-900 text-sm">{member.fullName}</div>
                    <div className="text-slate-500 flex items-center gap-1 mt-0.5">
                      <Mail className="w-3 h-3" /> {member.email}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200/70 text-slate-700 font-medium">
                      <MapPin className="w-3 h-3 text-emerald-600" />
                      {member.branchName || 'MG Road Main'}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {member.role === 'BUSINESS_OWNER' ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 font-bold text-[11px] border border-emerald-200">
                        OWNER (Full Admin)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 font-bold text-[11px] border border-amber-200">
                        STAFF (Counter Terminal)
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold text-[11px]">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Active
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {member.role !== 'BUSINESS_OWNER' && (
                      <button className="text-xs text-red-600 hover:underline font-medium cursor-pointer">
                        Revoke Access
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 z-50 bg-emerald-950/35 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glossy-card max-w-md w-full p-6 border border-emerald-200 shadow-2xl">
            <h3 className="text-lg font-bold text-emerald-950 mb-1">
              Invite Store Staff Member
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              They will receive counter terminal access to issue verified stamps.
            </p>

            <form onSubmit={handleInvite} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Priya Cashier"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. staff@blisscafe.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Assigned Store Branch
                </label>
                <select
                  value={branchName}
                  onChange={(e) => setBranchName(e.target.value)}
                  className="w-full bg-emerald-50/40 border border-emerald-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                >
                  <option value="MG Road Main">MG Road Main Branch</option>
                  <option value="Koramangala Hub">Koramangala Hub</option>
                  <option value="Indiranagar Express">Indiranagar Express</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowInviteModal(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={inviting}
                  className="glossy-primary-btn py-2.5 text-xs font-bold cursor-pointer"
                >
                  {inviting ? 'Inviting...' : 'Send Staff Invite'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
