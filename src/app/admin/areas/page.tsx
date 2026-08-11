'use client';

import React, { useState, useEffect } from 'react';
import { Area } from '@/types';
import { MapPin, Plus, Trash2, AlertCircle, ShieldCheck } from 'lucide-react';

export default function AdminAreasPage() {
  const [areas, setAreas] = useState<Area[]>([]);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState('');
  const [region, setRegion] = useState<'Vijayawada' | 'Amaravathi' | 'Chirala'>('Vijayawada');
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState('');

  const fetchAreas = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/areas');
      const data = await res.json();
      if (data.success) {
        setAreas(data.areas || []);
      }
    } catch (err) {
      console.error('Error fetching areas', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAreas();
  }, []);

  const handleAddArea = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setAdding(true);
    setError('');

    try {
      const res = await fetch('/api/admin/areas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), region }),
      });

      const data = await res.json();
      if (data.success) {
        setName('');
        fetchAreas();
      } else {
        setError(data.error || 'Failed to add area');
      }
    } catch (err: any) {
      setError(err.message || 'Error adding area');
    } finally {
      setAdding(false);
    }
  };

  const handleToggleActive = async (id: string, currentActive: boolean) => {
    try {
      const res = await fetch(`/api/admin/areas/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !currentActive }),
      });
      const data = await res.json();
      if (data.success) {
        setAreas(areas.map((a) => (a._id === id ? { ...a, isActive: !currentActive } : a)));
      }
    } catch (err) {
      console.error('Error toggling area status', err);
    }
  };

  const handleDelete = async (id: string, areaName: string) => {
    if (!confirm(`Delete area "${areaName}"?`)) return;
    try {
      const res = await fetch(`/api/admin/areas/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setAreas(areas.filter((a) => a._id !== id));
      }
    } catch (err) {
      console.error('Error deleting area', err);
    }
  };

  return (
    <div className="space-y-8 font-sans max-w-5xl mx-auto">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f4f0ea] border border-[#B89B5E]/30 text-[#B89B5E] text-[10px] uppercase font-mono tracking-widest mb-2">
          <ShieldCheck className="w-3.5 h-3.5" /> Regional Locations
        </div>
        <h1 className="text-2xl sm:text-4xl font-serif font-bold text-[#1a1a24]">Area &amp; Location Management</h1>
        <p className="text-xs sm:text-sm text-[#66667a] mt-1 font-light">
          Add and manage regions and specific localities (e.g. Gollapudi, Kanuru, Tadepalli, Kuchanapalli, Mangalagiri, West Bypass, etc.) dynamically.
        </p>
      </div>

      {/* Add Area Form */}
      <div className="bg-[#ffffff] border border-[#e8e4db] p-6 rounded-3xl shadow-sm space-y-4">
        <h3 className="text-sm font-serif font-bold text-[#1a1a24] uppercase tracking-wider">Add New Area</h3>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-xs rounded-xl flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={handleAddArea} className="flex flex-col sm:flex-row gap-4 items-end">
          <div className="flex-1 w-full">
            <label className="block text-xs font-semibold text-[#1a1a24] mb-1">Area / Locality Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Gollapudi or Tadepalli"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl px-3.5 py-2.5 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
            />
          </div>

          <div className="w-full sm:w-48">
            <label className="block text-xs font-semibold text-[#1a1a24] mb-1">Assigned Region *</label>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value as any)}
              className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl px-3.5 py-2.5 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
            >
              <option value="Vijayawada">Vijayawada</option>
              <option value="Amaravathi">Amaravathi</option>
              <option value="Chirala">Chirala</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={adding}
            className="w-full sm:w-auto px-6 py-2.5 bg-[#1a1a24] hover:bg-[#B89B5E] text-[#ffffff] font-bold rounded-xl text-xs transition-all shrink-0 flex items-center justify-center gap-1.5 uppercase tracking-wider"
          >
            <Plus className="w-4 h-4" />
            {adding ? 'Adding...' : 'Add Area'}
          </button>
        </form>
      </div>

      {/* Areas List */}
      <div className="bg-[#ffffff] border border-[#e8e4db] rounded-3xl overflow-hidden shadow-sm">
        {loading ? (
          <div className="p-12 text-center text-xs text-[#66667a] animate-pulse">Loading areas...</div>
        ) : areas.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#faf8f5] text-[#66667a] uppercase tracking-wider text-[10px] border-b border-[#e8e4db] font-mono font-bold">
                <tr>
                  <th className="p-4">Area / Locality Name</th>
                  <th className="p-4">Assigned Region</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e8e4db]">
                {areas.map((a) => (
                  <tr key={a._id} className="hover:bg-[#faf8f5] transition-colors">
                    <td className="p-4 font-bold text-[#1a1a24]">{a.name}</td>
                    <td className="p-4 text-[#B89B5E] font-semibold">{a.region}</td>
                    <td className="p-4">
                      <button
                        onClick={() => handleToggleActive(a._id, a.isActive)}
                        className={`px-3 py-1 rounded-full text-[10px] font-bold border ${
                          a.isActive
                            ? 'bg-[#f4f0ea] text-[#B89B5E] border-[#B89B5E]/30'
                            : 'bg-[#faf8f5] text-[#888899] border-[#e8e4db]'
                        }`}
                      >
                        {a.isActive ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleDelete(a._id, a.name)}
                        className="p-2 rounded-xl bg-[#faf8f5] hover:bg-red-50 text-[#66667a] hover:text-red-600 border border-[#e8e4db] transition-colors"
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
          <div className="p-12 text-center text-[#888899] text-xs">No areas added yet.</div>
        )}
      </div>
    </div>
  );
}
