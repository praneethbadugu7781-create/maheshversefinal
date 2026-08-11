'use client';

import React, { useState, useEffect } from 'react';
import { InterestedLead, User } from '@/types';
import { Sparkles, Search, ShieldCheck, Trash2 } from 'lucide-react';

export default function AdminInterestedLeadsPage() {
  const [leads, setLeads] = useState<InterestedLead[]>([]);
  const [telecallers, setTelecallers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams();
      if (search) query.set('search', search);
      if (statusFilter) query.set('status', statusFilter);

      const res = await fetch(`/api/leads/interested?${query.toString()}`);
      const data = await res.json();
      if (data.success) {
        setLeads(data.leads || []);
      }

      const teleRes = await fetch('/api/admin/telecallers');
      const teleData = await teleRes.json();
      if (teleData.success) {
        setTelecallers(teleData.telecallers || []);
      }
    } catch (err) {
      console.error('Error fetching interested leads', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, [statusFilter]);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/leads/interested/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setLeads(leads.map((l) => (l._id === id ? { ...l, status: newStatus } : l)));
      }
    } catch (err) {
      console.error('Failed to update lead status', err);
    }
  };

  const handleAssignTelecaller = async (id: string, telecallerId: string) => {
    try {
      const res = await fetch(`/api/leads/interested/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ assignedTelecallerId: telecallerId }),
      });
      const data = await res.json();
      if (data.success) {
        const assignedName = telecallers.find((t) => t._id === telecallerId)?.name || '';
        setLeads(leads.map((l) => (l._id === id ? { ...l, assignedTelecallerId: telecallerId, assignedTelecallerName: assignedName } : l)));
      }
    } catch (err) {
      console.error('Failed to assign telecaller', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this lead?')) return;
    try {
      const res = await fetch(`/api/leads/interested/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setLeads(leads.filter((l) => l._id !== id));
      }
    } catch (err) {
      console.error('Failed deleting lead', err);
    }
  };

  const statusOptions = ['Pending', 'Outbound', 'Not Reached', 'Call Not Lifted', 'Interested', 'Not Interested', 'Converted'];

  return (
    <div className="space-y-8 font-sans">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f4f0ea] border border-[#B89B5E]/30 text-[#B89B5E] text-[10px] uppercase font-mono tracking-widest mb-2">
          <Sparkles className="w-3.5 h-3.5" /> High-Intent Leads
        </div>
        <h1 className="text-2xl sm:text-4xl font-serif font-bold text-[#1a1a24]">Property-Interested Leads</h1>
        <p className="text-xs sm:text-sm text-[#66667a] mt-1 font-light">
          High-intent leads captured when visitors clicked &quot;I&apos;m Interested&quot; on specific properties.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-[#ffffff] border border-[#e8e4db] p-5 rounded-3xl shadow-sm flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-[#888899]" />
          <input
            type="text"
            placeholder="Search lead name, mobile, project code..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && fetchLeads()}
            className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#faf8f5] border border-[#e8e4db] rounded-xl px-3 py-2.5 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
          >
            <option value="">All Statuses</option>
            {statusOptions.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>

          <button
            onClick={fetchLeads}
            className="px-4 py-2.5 bg-[#1a1a24] hover:bg-[#B89B5E] text-[#ffffff] text-xs font-bold rounded-xl transition-colors shrink-0 uppercase tracking-wider"
          >
            Search
          </button>
        </div>
      </div>

      {/* Leads Table */}
      <div className="bg-[#ffffff] border border-[#e8e4db] rounded-3xl overflow-hidden shadow-sm">
        {loading ? (
          <div className="p-12 text-center text-xs text-[#66667a] animate-pulse">Loading interested leads...</div>
        ) : leads.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#faf8f5] text-[#66667a] uppercase tracking-wider text-[10px] border-b border-[#e8e4db] font-mono font-bold">
                <tr>
                  <th className="p-4">Lead Name &amp; Age</th>
                  <th className="p-4">Contact Details</th>
                  <th className="p-4">Target Property / Code</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Assigned Telecaller</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e8e4db]">
                {leads.map((l) => (
                  <tr key={l._id} className="hover:bg-[#faf8f5] transition-colors">
                    <td className="p-4 font-bold text-[#1a1a24]">
                      <span className="block">{l.name}</span>
                      <span className="text-[11px] text-[#66667a] block">Age: {l.age} yrs</span>
                    </td>

                    <td className="p-4 text-[#1a1a24] font-mono font-bold">
                      <span className="text-[#B89B5E] block">{l.mobile}</span>
                      {l.email && <span className="text-[#66667a] font-sans text-[10px] block">{l.email}</span>}
                    </td>

                    <td className="p-4">
                      <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#f4f0ea] text-[#B89B5E] font-mono font-bold text-[11px] border border-[#B89B5E]/30 mb-1">
                        <ShieldCheck className="w-3 h-3" /> {l.projectCode}
                      </div>
                      {l.propertyName && <span className="block text-[#1a1a24] text-[11px]">{l.propertyName}</span>}
                    </td>

                    <td className="p-4">
                      <select
                        value={l.status || 'Pending'}
                        onChange={(e) => handleUpdateStatus(l._id, e.target.value)}
                        className="bg-[#faf8f5] border border-[#e8e4db] text-[#B89B5E] rounded-xl px-2.5 py-1.5 text-xs font-bold focus:outline-none"
                      >
                        {statusOptions.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="p-4">
                      <select
                        value={l.assignedTelecallerId || ''}
                        onChange={(e) => handleAssignTelecaller(l._id, e.target.value)}
                        className="bg-[#faf8f5] border border-[#e8e4db] text-[#1a1a24] rounded-xl px-2.5 py-1.5 text-xs focus:outline-none"
                      >
                        <option value="">Unassigned</option>
                        {telecallers.map((t) => (
                          <option key={t._id} value={t._id}>
                            {t.name}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleDelete(l._id)}
                        className="p-2 rounded-xl bg-[#faf8f5] hover:bg-red-50 text-[#66667a] hover:text-red-600 border border-[#e8e4db] transition-colors"
                        title="Delete Lead"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center text-[#888899] text-xs">No property-interested leads recorded yet.</div>
        )}
      </div>
    </div>
  );
}
