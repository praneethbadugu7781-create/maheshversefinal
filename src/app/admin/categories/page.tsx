'use client';

import React, { useState, useEffect } from 'react';
import { Category } from '@/types';
import { Tag, Plus, Trash2, AlertCircle, ShieldCheck } from 'lucide-react';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState('');
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState('');

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/categories');
      const data = await res.json();
      if (data.success) {
        setCategories(data.categories || []);
      }
    } catch (err) {
      console.error('Error fetching categories', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setAdding(true);
    setError('');

    try {
      const res = await fetch('/api/admin/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim() }),
      });

      const data = await res.json();
      if (data.success) {
        setName('');
        fetchCategories();
      } else {
        setError(data.error || 'Failed to add category');
      }
    } catch (err: any) {
      setError(err.message || 'Error adding category');
    } finally {
      setAdding(false);
    }
  };

  const handleToggleActive = async (id: string, currentActive: boolean) => {
    try {
      const res = await fetch(`/api/admin/categories/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !currentActive }),
      });
      const data = await res.json();
      if (data.success) {
        setCategories(categories.map((c) => (c._id === id ? { ...c, isActive: !currentActive } : c)));
      }
    } catch (err) {
      console.error('Error toggling category status', err);
    }
  };

  const handleDelete = async (id: string, catName: string) => {
    if (!confirm(`Delete category "${catName}"?`)) return;
    try {
      const res = await fetch(`/api/admin/categories/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setCategories(categories.filter((c) => c._id !== id));
      }
    } catch (err) {
      console.error('Error deleting category', err);
    }
  };

  return (
    <div className="space-y-8 font-sans max-w-4xl mx-auto">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f4f0ea] border border-[#B89B5E]/30 text-[#B89B5E] text-[10px] uppercase font-mono tracking-widest mb-2">
          <ShieldCheck className="w-3.5 h-3.5" /> Category Taxonomy
        </div>
        <h1 className="text-2xl sm:text-4xl font-serif font-bold text-[#1a1a24]">Category Management</h1>
        <p className="text-xs sm:text-sm text-[#66667a] mt-1 font-light">
          Manage property type categories (Villa, Apartment, Plot, Commercial Space, etc.).
        </p>
      </div>

      {/* Add Form */}
      <div className="bg-[#ffffff] border border-[#e8e4db] p-6 rounded-3xl shadow-sm space-y-4">
        <h3 className="text-sm font-serif font-bold text-[#1a1a24] uppercase tracking-wider">Add New Category</h3>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-xs rounded-xl flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={handleAddCategory} className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-xs font-semibold text-[#1a1a24] mb-1">Category Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Penthouse or Studio Apartment"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl px-3.5 py-2.5 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
            />
          </div>

          <button
            type="submit"
            disabled={adding}
            className="px-6 py-2.5 bg-[#1a1a24] hover:bg-[#B89B5E] text-[#ffffff] font-bold rounded-xl text-xs transition-all shrink-0 flex items-center justify-center gap-1.5 uppercase tracking-wider"
          >
            <Plus className="w-4 h-4" />
            {adding ? 'Adding...' : 'Add Category'}
          </button>
        </form>
      </div>

      {/* Categories Table */}
      <div className="bg-[#ffffff] border border-[#e8e4db] rounded-3xl overflow-hidden shadow-sm">
        {loading ? (
          <div className="p-12 text-center text-xs text-[#66667a] animate-pulse">Loading categories...</div>
        ) : categories.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#faf8f5] text-[#66667a] uppercase tracking-wider text-[10px] border-b border-[#e8e4db] font-mono font-bold">
                <tr>
                  <th className="p-4">Category Name</th>
                  <th className="p-4">Slug Identifier</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e8e4db]">
                {categories.map((c) => (
                  <tr key={c._id} className="hover:bg-[#faf8f5] transition-colors">
                    <td className="p-4 font-bold text-[#1a1a24]">{c.name}</td>
                    <td className="p-4 font-mono text-[#B89B5E] text-[11px]">{c.slug}</td>
                    <td className="p-4">
                      <button
                        onClick={() => handleToggleActive(c._id, c.isActive)}
                        className={`px-3 py-1 rounded-full text-[10px] font-bold border ${
                          c.isActive
                            ? 'bg-[#f4f0ea] text-[#B89B5E] border-[#B89B5E]/30'
                            : 'bg-[#faf8f5] text-[#888899] border-[#e8e4db]'
                        }`}
                      >
                        {c.isActive ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleDelete(c._id, c.name)}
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
          <div className="p-12 text-center text-[#888899] text-xs">No categories added yet.</div>
        )}
      </div>
    </div>
  );
}
