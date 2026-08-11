'use client';

import React, { useState, useEffect } from 'react';
import { Enquiry, User } from '@/types';
import { Search, Trash2, ShieldCheck } from 'lucide-react';

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [telecallers, setTelecallers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const fetchEnquiries = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams();
      if (search) query.set('search', search);
      if (statusFilter) query.set('status', statusFilter);

      const res = await fetch(`/api/leads/enquiries?${query.toString()}`);
      const data = await res.json();
      if (data.success) {
        setEnquiries(data.enquiries || []);
      }

      // Fetch telecallers list for assignment dropdown
      const teleRes = await fetch('/api/admin/telecallers');
      const teleData = await teleRes.json();
      if (teleData.success) {
        setTelecallers(teleData.telecallers || []);
      }
    } catch (err) {
      console.error('Error fetching enquiries', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, [statusFilter]);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/leads/enquiries/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setEnquiries(enquiries.map((e) => (e._id === id ? { ...e, status: newStatus } : e)));
      }
    } catch (err) {
      console.error('Failed to update status', err);
    }
  };

  const handleAssignTelecaller = async (id: string, telecallerId: string) => {
    try {
      const res = await fetch(`/api/leads/enquiries/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ assignedTelecallerId: telecallerId }),
      });
      const data = await res.json();
      if (data.success) {
        const assignedName = telecallers.find((t) => t._id === telecallerId)?.name || '';
        setEnquiries(enquiries.map((e) => (e._id === id ? { ...e, assignedTelecallerId: telecallerId, assignedTelecallerName: assignedName } : e)));
      }
    } catch (err) {
      console.error('Failed to assign telecaller', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this enquiry?')) return;
    try {
      const res = await fetch(`/api/leads/enquiries/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setEnquiries(enquiries.filter((e) => e._id !== id));
      }
    } catch (err) {
      console.error('Failed deleting enquiry', err);
    }
  };

  const statusOptions = ['Pending', 'Outbound', 'Not Reached', 'Call Not Lifted', 'Interested', 'Not Interested', 'Converted'];

  return (
    <div className="space-y-8 font-sans">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f4f0ea] border border-[#B89B5E]/30 text-[#B89B5E] text-[10px] uppercase font-mono tracking-widest mb-2">
          <ShieldCheck className="w-3.5 h-3.5" /> Enquiries Board
        </div>
        <h1 className="text-2xl sm:text-4xl font-serif font-bold text-[#1a1a24]">General Enquiries Board</h1>
        <p className="text-xs sm:text-sm text-[#66667a] mt-1 font-light">
          Review visitor property requests, assign telecallers, and update follow-up statuses.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-[#ffffff] border border-[#e8e4db] p-5 rounded-3xl shadow-sm flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-[#888899]" />
          <input
            type="text"
            placeholder="Search by customer name, mobile, location, or project interest..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && fetchEnquiries()}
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
            onClick={fetchEnquiries}
            className="px-4 py-2.5 bg-[#1a1a24] hover:bg-[#B89B5E] text-[#ffffff] text-xs font-bold rounded-xl transition-colors shrink-0 uppercase tracking-wider"
          >
            Search
          </button>
        </div>
      </div>

      {/* Enquiries Table */}
      <div className="bg-[#ffffff] border border-[#e8e4db] rounded-3xl overflow-hidden shadow-sm">
        {loading ? (
          <div className="p-12 text-center text-xs text-[#66667a] animate-pulse">Loading enquiries...</div>
        ) : enquiries.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#faf8f5] text-[#66667a] uppercase tracking-wider text-[10px] border-b border-[#e8e4db] font-mono font-bold">
                <tr>
                  <th className="p-4">Customer Details</th>
                  <th className="p-4">Project Interest &amp; Category</th>
                  <th className="p-4">Preferred Location</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Assigned Telecaller</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e8e4db]">
                {enquiries.map((enq) => (
                  <tr key={enq._id} className="hover:bg-[#faf8f5] transition-colors">
                    <td className="p-4 font-bold text-[#1a1a24]">
                      <span className="block">{enq.customerName}</span>
                      <span className="text-[#B89B5E] text-[11px] font-mono block">{enq.mobile1}</span>
                      {enq.mobile2 && <span className="text-[#66667a] text-[10px] block">Alt: {enq.mobile2}</span>}
                      {enq.email && <span className="text-[#66667a] text-[10px] block">{enq.email}</span>}
                    </td>

                    <td className="p-4 text-[#1a1a24]">
                      <span className="font-semibold block">{enq.projectInterest}</span>
                      <span className="inline-block px-2.5 py-0.5 mt-1 bg-[#f4f0ea] border border-[#e8e4db] text-[#B89B5E] rounded-full text-[10px] font-mono font-bold">
                        {enq.category}
                      </span>
                    </td>

                    <td className="p-4 text-[#1a1a24] font-medium">
                      {enq.location}
                    </td>

                    <td className="p-4">
                      <select
                        value={enq.status || 'Pending'}
                        onChange={(e) => handleUpdateStatus(enq._id, e.target.value)}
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
                        value={enq.assignedTelecallerId || ''}
                        onChange={(e) => handleAssignTelecaller(enq._id, e.target.value)}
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
                        onClick={() => handleDelete(enq._id)}
                        className="p-2 rounded-xl bg-[#faf8f5] hover:bg-red-50 text-[#66667a] hover:text-red-600 border border-[#e8e4db] transition-colors"
                        title="Delete Enquiry"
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
          <div className="p-12 text-center text-[#888899] text-xs">No general enquiries found.</div>
        )}
      </div>
    </div>
  );
}
