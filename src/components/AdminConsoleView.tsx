import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TOWNS } from '../data/towns';
import { CATEGORIES } from '../data/categories';
import { 
  ShieldCheck, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Building2, 
  MapPin, 
  Users, 
  Layers, 
  Eye, 
  BadgeCheck, 
  AlertTriangle 
} from 'lucide-react';
import { ApprovalStatus } from '../types';

export const AdminConsoleView: React.FC = () => {
  const { 
    businesses, 
    approveBusiness, 
    rejectBusiness, 
    selectBusiness, 
    userRole, 
    setUserRole, 
    language, 
    t 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'pending' | 'approved' | 'rejected' | 'data' | 'users'>('pending');

  const pendingList = businesses.filter(b => b.approvalStatus === 'pending');
  const approvedList = businesses.filter(b => b.approvalStatus === 'approved');
  const rejectedList = businesses.filter(b => b.approvalStatus === 'rejected');

  // Realistic sample MV users list for user management preview
  const demoUsers = [
    { name: 'Richard Coelho', role: 'Local Business Owner / Admin', town: 'Vineyard Haven', email: 'richard@mvlocals.demo', status: 'Active' },
    { name: 'Sarah Jenkins', role: 'Year-round Local', town: 'Edgartown', email: 'sarah.j@gmail.com', status: 'Active' },
    { name: 'Mateus Oliveira', role: 'Local Business Owner', town: 'Oak Bluffs', email: 'mateus@sabordailha.demo', status: 'Active' },
    { name: 'David & Emily Vance', role: 'Seasonal Resident (Summer)', town: 'Chilmark', email: 'vance.family@nyc.com', status: 'Active' },
    { name: 'Liam O’Connor', role: 'Visitor / Tourist', town: 'Visiting Aquinnah', email: 'liam.travels@yahoo.com', status: 'Active' },
  ];

  return (
    <div className="pb-24 max-w-5xl mx-auto px-4 sm:px-6 space-y-6" id="admin-console-view">
      {/* Header */}
      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-xl bg-amber-100 text-amber-900">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {t.adminTitle}
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
            {t.adminSubtitle}
          </p>
        </div>

        {/* Persona / Role Testing Switcher */}
        <div className="flex items-center gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider pl-1">
            {t.roleSelector}:
          </span>
          <select
            id="admin-role-tester-select"
            value={userRole}
            onChange={(e) => setUserRole(e.target.value as any)}
            className="text-xs font-bold text-slate-900 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 focus:outline-none"
          >
            <option value="admin">{t.roleAdmin}</option>
            <option value="local">{t.roleLocal}</option>
            <option value="seasonal_resident">{t.roleSeasonal}</option>
            <option value="tourist">{t.roleTourist}</option>
            <option value="business_owner">{t.roleOwner}</option>
          </select>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-slate-200">
        <button
          type="button"
          onClick={() => setActiveTab('pending')}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === 'pending'
              ? 'bg-amber-100 text-amber-950 shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Clock className="w-3.5 h-3.5 text-amber-600" />
          <span>{t.tabPending}</span>
          <span className="bg-amber-600 text-white text-[10px] px-1.5 py-0.2 rounded-full font-extrabold">
            {pendingList.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('approved')}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === 'approved'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <BadgeCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>{t.tabApproved}</span>
          <span className="bg-slate-700 text-slate-200 text-[10px] px-1.5 py-0.2 rounded-full font-bold">
            {approvedList.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('rejected')}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === 'rejected'
              ? 'bg-rose-100 text-rose-950 shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <XCircle className="w-3.5 h-3.5 text-rose-600" />
          <span>{t.tabRejected}</span>
          <span className="bg-rose-200 text-rose-800 text-[10px] px-1.5 py-0.2 rounded-full font-bold">
            {rejectedList.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('data')}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === 'data'
              ? 'bg-sky-100 text-[#0284C7] shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Layers className="w-3.5 h-3.5 text-[#0284C7]" />
          <span>{t.tabTownsAndCats}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('users')}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === 'users'
              ? 'bg-emerald-100 text-emerald-950 shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Users className="w-3.5 h-3.5 text-emerald-600" />
          <span>Directory Users</span>
        </button>
      </div>

      {/* Tab 1: PENDING SUBMISSIONS */}
      {activeTab === 'pending' && (
        <div className="space-y-4">
          {pendingList.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-3 shadow-xs">
              <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-emerald-500" />
              </div>
              <h3 className="text-base font-bold text-slate-800">
                {t.noPending}
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                All business submissions have been reviewed. New submissions from “Add Your Business” appear here immediately.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {pendingList.map((biz) => (
                <div
                  key={biz.id}
                  className="bg-white rounded-2xl p-5 border-2 border-amber-200 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <img
                      src={biz.coverImage}
                      alt={biz.name}
                      className="w-20 h-20 rounded-xl object-cover shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-200">
                          {t.statusPendingBadge}
                        </span>
                        <span className="text-xs font-bold text-[#0284C7] capitalize">
                          {biz.town.replace('-', ' ')}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900">
                        {biz.name}
                      </h3>
                      <p className="text-xs text-slate-500 line-clamp-1">
                        {biz.description}
                      </p>
                      <div className="text-[11px] text-slate-400 flex items-center gap-3">
                        <span>Contact: {biz.ownerName || 'Owner'}</span>
                        <span>Phone: {biz.phone}</span>
                        <span>Categories: {biz.categories.join(', ')}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100">
                    <button
                      type="button"
                      onClick={() => selectBusiness(biz.id)}
                      className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors"
                      title="Preview"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => approveBusiness(biz.id)}
                      id={`approve-biz-${biz.id}`}
                      className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors shadow-xs"
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>{t.approve}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => rejectBusiness(biz.id)}
                      id={`reject-biz-${biz.id}`}
                      className="flex items-center gap-1.5 px-3.5 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold transition-colors"
                    >
                      <XCircle className="w-4 h-4" />
                      <span>{t.reject}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: APPROVED / ACTIVE LISTINGS */}
      {activeTab === 'approved' && (
        <div className="space-y-3">
          <div className="text-xs font-semibold text-slate-500">
            {approvedList.length} businesses published to MV LOCALS directory.
          </div>
          <div className="bg-white rounded-3xl border border-slate-200 divide-y divide-slate-100 overflow-hidden shadow-xs">
            {approvedList.map((biz) => (
              <div
                key={biz.id}
                className="p-4 flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={biz.coverImage}
                    alt={biz.name}
                    className="w-12 h-12 rounded-xl object-cover shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-900">{biz.name}</span>
                      {biz.isDemoData && (
                        <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.2 rounded-sm bg-slate-100 text-slate-600">
                          Demo
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-400 capitalize">
                      {biz.town.replace('-', ' ')} • {biz.categories[0]} • {biz.phone}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => selectBusiness(biz.id)}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-white text-slate-700 text-xs font-semibold"
                  >
                    View
                  </button>
                  <button
                    type="button"
                    onClick={() => rejectBusiness(biz.id)}
                    className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                    title="Revoke / Reject"
                  >
                    <XCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: REJECTED */}
      {activeTab === 'rejected' && (
        <div className="space-y-3">
          {rejectedList.length === 0 ? (
            <div className="bg-white rounded-3xl p-10 text-center border border-slate-200">
              <p className="text-xs text-slate-500">No listings have been rejected.</p>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200 divide-y divide-slate-100 overflow-hidden">
              {rejectedList.map(biz => (
                <div key={biz.id} className="p-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-bold text-sm text-slate-900">{biz.name}</div>
                    <div className="text-xs text-slate-500">{biz.phone} • {biz.town}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => approveBusiness(biz.id)}
                    className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold hover:bg-emerald-100"
                  >
                    Re-Approve
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 4: TOWNS & CATEGORIES METADATA */}
      {activeTab === 'data' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Towns */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
            <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#0284C7]" />
              <span>Island Towns ({TOWNS.length})</span>
            </h3>
            <div className="space-y-2 divide-y divide-slate-100 text-xs">
              {TOWNS.map(town => {
                const count = businesses.filter(b => b.town === town.id).length;
                return (
                  <div key={town.id} className="pt-2 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-slate-800">{town.name}</span>
                      {town.isSubRegion && <span className="text-[10px] text-amber-700 ml-1.5">(Chappy Island)</span>}
                    </div>
                    <span className="font-mono text-slate-500">{count} listings</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Categories */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
            <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#0284C7]" />
              <span>Core Categories ({CATEGORIES.length})</span>
            </h3>
            <div className="space-y-2 divide-y divide-slate-100 text-xs max-h-80 overflow-y-auto pr-1">
              {CATEGORIES.map(cat => (
                <div key={cat.id} className="pt-2 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-slate-800">{cat.name}</div>
                    <div className="text-[10px] text-slate-400">{cat.subcategories.length} subcategories</div>
                  </div>
                  <span className="font-mono text-slate-400">{cat.subcategories.slice(0, 2).join(', ')}...</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: DIRECTORY USERS */}
      {activeTab === 'users' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-slate-900">
              MV LOCALS Community User Accounts
            </h3>
            <span className="text-xs text-slate-400">
              Firebase Auth Ready
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {demoUsers.map(u => (
              <div key={u.email} className="py-3 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-slate-900">{u.name}</div>
                  <div className="text-slate-500">{u.email} • {u.town}</div>
                </div>
                <div className="text-right">
                  <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-50 text-sky-800 border border-sky-200">
                    {u.role}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
