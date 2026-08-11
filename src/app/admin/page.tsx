'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Building, Inbox, Sparkles, Users, ArrowUpRight, Share2, PlusCircle, ShieldCheck } from 'lucide-react';
import { Enquiry, InterestedLead } from '@/types';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    properties: 0,
    enquiries: 0,
    interested: 0,
    telecallers: 0,
  });
  const [recentEnquiries, setRecentEnquiries] = useState<Enquiry[]>([]);
  const [recentLeads, setRecentLeads] = useState<InterestedLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState<string>('ADMIN');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const meRes = await fetch('/api/auth/me');
        const meData = await meRes.json();
        if (meData.success) {
          setUserRole(meData.user.role);
        }

        const enqRes = await fetch('/api/leads/enquiries');
        const enqData = await enqRes.json();

        const leadRes = await fetch('/api/leads/interested');
        const leadData = await leadRes.json();

        let propCount = 0;
        let teleCount = 0;

        if (meData.user.role === 'ADMIN') {
          const propRes = await fetch('/api/admin/properties');
          const propData = await propRes.json();
          if (propData.success) propCount = propData.count || 0;

          const teleRes = await fetch('/api/admin/telecallers');
          const teleData = await teleRes.json();
          if (teleData.success) teleCount = (teleData.telecallers || []).length;
        }

        setStats({
          properties: propCount,
          enquiries: enqData.count || 0,
          interested: leadData.count || 0,
          telecallers: teleCount,
        });

        setRecentEnquiries((enqData.enquiries || []).slice(0, 5));
        setRecentLeads((leadData.leads || []).slice(0, 5));
      } catch (err) {
        console.error('Error fetching dashboard stats', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="space-y-8 font-sans">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f4f0ea] border border-[#B89B5E]/30 text-[#B89B5E] text-[10px] uppercase font-mono tracking-widest mb-2">
          <ShieldCheck className="w-3.5 h-3.5" /> Management Dashboard
        </div>
        <h1 className="text-2xl sm:text-4xl font-serif font-bold text-[#1a1a24]">Dashboard Overview</h1>
        <p className="text-xs sm:text-sm text-[#66667a] mt-1 font-light">
          Welcome to Mahesh Realty Verse management portal. Monitor leads, property listings, and telecaller activities.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {userRole === 'ADMIN' && (
          <div className="bg-[#ffffff] border border-[#e8e4db] p-6 rounded-3xl shadow-sm flex items-center gap-4 hover:border-[#B89B5E]/50 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-[#faf8f5] border border-[#e8e4db] text-[#B89B5E] flex items-center justify-center shrink-0">
              <Building className="w-6 h-6" />
            </div>
            <div>
              <span className="block text-[10px] font-mono font-bold uppercase tracking-widest text-[#66667a]">Total Properties</span>
              <span className="text-3xl font-serif font-bold text-[#1a1a24] mt-0.5 block">{stats.properties}</span>
            </div>
          </div>
        )}

        <div className="bg-[#ffffff] border border-[#e8e4db] p-6 rounded-3xl shadow-sm flex items-center gap-4 hover:border-[#B89B5E]/50 transition-colors">
          <div className="w-12 h-12 rounded-2xl bg-[#faf8f5] border border-[#e8e4db] text-[#B89B5E] flex items-center justify-center shrink-0">
            <Inbox className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-[10px] font-mono font-bold uppercase tracking-widest text-[#66667a]">General Enquiries</span>
            <span className="text-3xl font-serif font-bold text-[#1a1a24] mt-0.5 block">{stats.enquiries}</span>
          </div>
        </div>

        <div className="bg-[#ffffff] border border-[#e8e4db] p-6 rounded-3xl shadow-sm flex items-center gap-4 hover:border-[#B89B5E]/50 transition-colors">
          <div className="w-12 h-12 rounded-2xl bg-[#faf8f5] border border-[#e8e4db] text-[#B89B5E] flex items-center justify-center shrink-0">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <span className="block text-[10px] font-mono font-bold uppercase tracking-widest text-[#66667a]">Interested Leads</span>
            <span className="text-3xl font-serif font-bold text-[#1a1a24] mt-0.5 block">{stats.interested}</span>
          </div>
        </div>

        {userRole === 'ADMIN' && (
          <div className="bg-[#ffffff] border border-[#e8e4db] p-6 rounded-3xl shadow-sm flex items-center gap-4 hover:border-[#B89B5E]/50 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-[#faf8f5] border border-[#e8e4db] text-[#B89B5E] flex items-center justify-center shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <span className="block text-[10px] font-mono font-bold uppercase tracking-widest text-[#66667a]">Active Telecallers</span>
              <span className="text-3xl font-serif font-bold text-[#1a1a24] mt-0.5 block">{stats.telecallers}</span>
            </div>
          </div>
        )}
      </div>

      {/* Quick Action Shortcuts */}
      <div className="bg-[#ffffff] border border-[#e8e4db] p-6 rounded-3xl shadow-sm space-y-4">
        <h3 className="text-sm font-serif font-bold text-[#1a1a24] uppercase tracking-wider">Quick Actions</h3>
        <div className="flex flex-wrap items-center gap-3">
          {userRole === 'ADMIN' && (
            <Link
              href="/admin/properties/new"
              className="px-5 py-3 bg-[#1a1a24] hover:bg-[#B89B5E] text-[#ffffff] font-bold rounded-full text-xs flex items-center gap-2 shadow-md transition-all uppercase tracking-wider"
            >
              <PlusCircle className="w-4 h-4" /> Add New Property
            </Link>
          )}
          <Link
            href="/admin/curated-links"
            className="px-5 py-3 bg-[#faf8f5] hover:bg-[#1a1a24] hover:text-[#ffffff] text-[#1a1a24] font-semibold rounded-full text-xs flex items-center gap-2 border border-[#e8e4db] transition-all"
          >
            <Share2 className="w-4 h-4 text-[#B89B5E]" /> Generate WhatsApp Curated Link
          </Link>
          <Link
            href="/admin/enquiries"
            className="px-5 py-3 bg-[#faf8f5] hover:bg-[#1a1a24] hover:text-[#ffffff] text-[#1a1a24] font-semibold rounded-full text-xs flex items-center gap-2 border border-[#e8e4db] transition-all"
          >
            <Inbox className="w-4 h-4 text-[#B89B5E]" /> Manage General Enquiries
          </Link>
          <Link
            href="/admin/interested-leads"
            className="px-5 py-3 bg-[#faf8f5] hover:bg-[#1a1a24] hover:text-[#ffffff] text-[#1a1a24] font-semibold rounded-full text-xs flex items-center gap-2 border border-[#e8e4db] transition-all"
          >
            <Sparkles className="w-4 h-4 text-[#B89B5E]" /> Manage Interested Leads
          </Link>
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Interested Leads */}
        <div className="bg-[#ffffff] border border-[#e8e4db] rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-base font-serif font-bold text-[#1a1a24] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#B89B5E]" /> Recent Interested Leads
              </h3>
              <Link href="/admin/interested-leads" className="text-xs text-[#B89B5E] font-bold hover:underline flex items-center gap-1">
                View All <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="h-16 bg-[#faf8f5] rounded-2xl animate-pulse" />
                ))}
              </div>
            ) : recentLeads.length > 0 ? (
              <div className="space-y-3">
                {recentLeads.map((lead) => (
                  <div key={lead._id} className="p-4 bg-[#faf8f5] border border-[#e8e4db] rounded-2xl flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-[#1a1a24] block">{lead.name} ({lead.mobile})</span>
                      <span className="text-[#66667a] block text-[11px] mt-0.5">
                        Interested in <strong className="text-[#B89B5E]">{lead.projectCode}</strong> ({lead.propertyName || 'Property'})
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#ffffff] border border-[#e8e4db] text-[#1a1a24] font-semibold text-[10px]">
                      {lead.status || 'Pending'}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#888899] py-6 text-center">No interested leads recorded yet.</p>
            )}
          </div>
        </div>

        {/* Recent General Enquiries */}
        <div className="bg-[#ffffff] border border-[#e8e4db] rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-base font-serif font-bold text-[#1a1a24] flex items-center gap-2">
                <Inbox className="w-4 h-4 text-[#B89B5E]" /> Recent General Enquiries
              </h3>
              <Link href="/admin/enquiries" className="text-xs text-[#B89B5E] font-bold hover:underline flex items-center gap-1">
                View All <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="h-16 bg-[#faf8f5] rounded-2xl animate-pulse" />
                ))}
              </div>
            ) : recentEnquiries.length > 0 ? (
              <div className="space-y-3">
                {recentEnquiries.map((enq) => (
                  <div key={enq._id} className="p-4 bg-[#faf8f5] border border-[#e8e4db] rounded-2xl flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-[#1a1a24] block">{enq.customerName} ({enq.mobile1})</span>
                      <span className="text-[#66667a] block text-[11px] mt-0.5">
                        {enq.category} in {enq.location}
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#ffffff] border border-[#e8e4db] text-[#1a1a24] font-semibold text-[10px]">
                      {enq.status || 'Pending'}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#888899] py-6 text-center">No general enquiries recorded yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
