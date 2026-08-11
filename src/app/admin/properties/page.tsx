'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Property } from '@/types';
import { PlusCircle, Search, Edit, Trash2, Eye, EyeOff, ShieldCheck } from 'lucide-react';

export default function AdminPropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [regionFilter, setRegionFilter] = useState('');
  const [publishedFilter, setPublishedFilter] = useState('');

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams();
      if (search) query.set('search', search);
      if (regionFilter) query.set('region', regionFilter);
      if (publishedFilter) query.set('published', publishedFilter);

      const res = await fetch(`/api/admin/properties?${query.toString()}`);
      const data = await res.json();
      if (data.success) {
        setProperties(data.properties || []);
      }
    } catch (err) {
      console.error('Error fetching admin properties', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, [regionFilter, publishedFilter]);

  const handleDelete = async (id: string, code: string) => {
    if (!confirm(`Are you sure you want to delete/delist property ${code}?`)) return;

    try {
      const res = await fetch(`/api/admin/properties/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setProperties(properties.filter((p) => p._id !== id));
      } else {
        alert(data.error || 'Failed to delete property');
      }
    } catch (err: any) {
      alert(err.message || 'Error deleting property');
    }
  };

  const handleTogglePublish = async (id: string, currentPublished: boolean) => {
    try {
      const res = await fetch(`/api/admin/properties/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ published: !currentPublished }),
      });
      const data = await res.json();
      if (data.success) {
        setProperties(properties.map((p) => (p._id === id ? { ...p, published: !currentPublished } : p)));
      }
    } catch (err) {
      console.error('Error toggling published state', err);
    }
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f4f0ea] border border-[#B89B5E]/30 text-[#B89B5E] text-[10px] uppercase font-mono tracking-widest mb-2">
            <ShieldCheck className="w-3.5 h-3.5" /> Property Directory
          </div>
          <h1 className="text-2xl sm:text-4xl font-serif font-bold text-[#1a1a24]">Property Management</h1>
          <p className="text-xs sm:text-sm text-[#66667a] mt-1 font-light">
            Create, edit, delist, and configure server-side field visibility for all MRV properties.
          </p>
        </div>
        <Link
          href="/admin/properties/new"
          className="px-6 py-3.5 bg-[#1a1a24] hover:bg-[#B89B5E] text-[#ffffff] font-bold rounded-full text-xs flex items-center justify-center gap-2 shadow-md transition-all shrink-0 uppercase tracking-wider"
        >
          <PlusCircle className="w-4 h-4" /> Add New Property
        </Link>
      </div>

      {/* Filters Bar */}
      <div className="bg-[#ffffff] border border-[#e8e4db] p-5 rounded-3xl shadow-sm flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-[#888899]" />
          <input
            type="text"
            placeholder="Search by Code, Internal Name, Customer Name, Area..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && fetchProperties()}
            className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <select
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value)}
            className="bg-[#faf8f5] border border-[#e8e4db] rounded-xl px-3 py-2.5 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
          >
            <option value="">All Regions</option>
            <option value="Vijayawada">Vijayawada</option>
            <option value="Amaravathi">Amaravathi</option>
            <option value="Chirala">Chirala</option>
          </select>

          <select
            value={publishedFilter}
            onChange={(e) => setPublishedFilter(e.target.value)}
            className="bg-[#faf8f5] border border-[#e8e4db] rounded-xl px-3 py-2.5 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
          >
            <option value="">All Statuses</option>
            <option value="true">Published</option>
            <option value="false">Unpublished</option>
          </select>

          <button
            onClick={fetchProperties}
            className="px-4 py-2.5 bg-[#1a1a24] hover:bg-[#B89B5E] text-[#ffffff] text-xs font-bold rounded-xl transition-colors shrink-0 uppercase tracking-wider"
          >
            Filter
          </button>
        </div>
      </div>

      {/* Property Table / List */}
      <div className="bg-[#ffffff] border border-[#e8e4db] rounded-3xl overflow-hidden shadow-sm">
        {loading ? (
          <div className="p-12 text-center text-xs text-[#66667a] animate-pulse">Loading properties...</div>
        ) : properties.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#faf8f5] text-[#66667a] uppercase tracking-wider text-[10px] border-b border-[#e8e4db] font-mono font-bold">
                <tr>
                  <th className="p-4">Project Code</th>
                  <th className="p-4">Internal Project Name</th>
                  <th className="p-4">Internal Owner (Customer)</th>
                  <th className="p-4">Region / Area</th>
                  <th className="p-4">Quoted / Final Price</th>
                  <th className="p-4">Visibility &amp; Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e8e4db]">
                {properties.map((p) => (
                  <tr key={p._id} className="hover:bg-[#faf8f5] transition-colors">
                    <td className="p-4 font-mono font-bold text-[#B89B5E]">
                      {p.projectCode}
                    </td>
                    <td className="p-4 font-bold text-[#1a1a24]">
                      {p.projectName}
                      {!p.visibility?.projectName && (
                        <span className="ml-2 text-[10px] text-amber-600 font-normal italic">(Name Hidden Publicly)</span>
                      )}
                    </td>
                    <td className="p-4 text-[#1a1a24] font-semibold">
                      {p.customerName}
                      <span className="block text-[9px] text-red-600 font-bold uppercase font-mono">Always Internal</span>
                    </td>
                    <td className="p-4 text-[#1a1a24]">
                      <span className="font-semibold block">{p.region}</span>
                      <span className="text-[11px] text-[#66667a] block">{p.area}</span>
                    </td>
                    <td className="p-4">
                      <span className="text-[#B89B5E] font-bold block">{p.quotedPrice}</span>
                      <span className="text-[#66667a] text-[10px] block">Final: {p.finalPrice}</span>
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => handleTogglePublish(p._id, p.published)}
                        className={`px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1.5 transition-colors border ${
                          p.published
                            ? 'bg-[#f4f0ea] text-[#B89B5E] border-[#B89B5E]/40'
                            : 'bg-[#faf8f5] text-[#888899] border-[#e8e4db]'
                        }`}
                      >
                        {p.published ? <Eye className="w-3 h-3 text-[#B89B5E]" /> : <EyeOff className="w-3 h-3 text-[#888899]" />}
                        {p.published ? 'Published' : 'Unpublished'}
                      </button>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/properties/${p._id}/edit`}
                          className="p-2 rounded-xl bg-[#faf8f5] hover:bg-[#1a1a24] hover:text-[#ffffff] text-[#1a1a24] border border-[#e8e4db] transition-colors"
                          title="Edit Property & Field Visibility"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(p._id, p.projectCode)}
                          className="p-2 rounded-xl bg-[#faf8f5] hover:bg-red-50 text-[#66667a] hover:text-red-600 border border-[#e8e4db] transition-colors"
                          title="Delete Property"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center text-[#888899] text-xs">No properties match your filter criteria.</div>
        )}
      </div>
    </div>
  );
}
