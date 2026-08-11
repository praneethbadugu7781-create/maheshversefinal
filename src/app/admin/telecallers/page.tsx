'use client';

import React, { useState, useEffect } from 'react';
import { User } from '@/types';
import { Users, Plus, UserCheck, UserX, Trash2, AlertCircle, ShieldCheck } from 'lucide-react';

export default function AdminTelecallersPage() {
  const [telecallers, setTelecallers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  // Form State for creating new Telecaller
  const [showModal, setShowModal] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [creating, setCreating] = useState(false);

  const fetchTelecallers = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/telecallers');
      const data = await res.json();
      if (data.success) {
        setTelecallers(data.telecallers || []);
      }
    } catch (err) {
      console.error('Error fetching telecallers', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTelecallers();
  }, []);

  const handleCreateTelecaller = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password || !name) {
      setError('Username, password, and name are required.');
      return;
    }

    setCreating(true);
    setError('');

    try {
      const res = await fetch('/api/admin/telecallers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, name, email }),
      });

      const data = await res.json();
      if (data.success) {
        setShowModal(false);
        setUsername('');
        setPassword('');
        setName('');
        setEmail('');
        fetchTelecallers();
      } else {
        setError(data.error || 'Failed to create telecaller');
      }
    } catch (err: any) {
      setError(err.message || 'Creation error');
    } finally {
      setCreating(false);
    }
  };

  const handleToggleActive = async (id: string, currentActive: boolean) => {
    try {
      const res = await fetch(`/api/admin/telecallers/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !currentActive }),
      });
      const data = await res.json();
      if (data.success) {
        setTelecallers(telecallers.map((t) => (t._id === id ? { ...t, isActive: !currentActive } : t)));
      }
    } catch (err) {
      console.error('Error toggling telecaller status', err);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete telecaller account "${name}"?`)) return;

    try {
      const res = await fetch(`/api/admin/telecallers/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setTelecallers(telecallers.filter((t) => t._id !== id));
      }
    } catch (err) {
      console.error('Error deleting telecaller', err);
    }
  };

  return (
    <div className="space-y-8 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f4f0ea] border border-[#B89B5E]/30 text-[#B89B5E] text-[10px] uppercase font-mono tracking-widest mb-2">
            <ShieldCheck className="w-3.5 h-3.5" /> Staff Management
          </div>
          <h1 className="text-2xl sm:text-4xl font-serif font-bold text-[#1a1a24]">Telecaller User Accounts</h1>
          <p className="text-xs sm:text-sm text-[#66667a] mt-1 font-light">
            Create and manage telecaller credentials. Telecallers have restricted access solely to Enquiries &amp; Leads.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-6 py-3.5 bg-[#1a1a24] hover:bg-[#B89B5E] text-[#ffffff] font-bold rounded-full text-xs flex items-center justify-center gap-2 shadow-md transition-all shrink-0 uppercase tracking-wider"
        >
          <Plus className="w-4 h-4" /> Create Telecaller Login
        </button>
      </div>

      {/* Telecallers Table */}
      <div className="bg-[#ffffff] border border-[#e8e4db] rounded-3xl overflow-hidden shadow-sm">
        {loading ? (
          <div className="p-12 text-center text-xs text-[#66667a] animate-pulse">Loading telecallers...</div>
        ) : telecallers.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#faf8f5] text-[#66667a] uppercase tracking-wider text-[10px] border-b border-[#e8e4db] font-mono font-bold">
                <tr>
                  <th className="p-4">Staff Name</th>
                  <th className="p-4">Username / Login</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Role Permission</th>
                  <th className="p-4">Account Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e8e4db]">
                {telecallers.map((t) => (
                  <tr key={t._id} className="hover:bg-[#faf8f5] transition-colors">
                    <td className="p-4 font-bold text-[#1a1a24]">{t.name}</td>
                    <td className="p-4 font-mono font-bold text-[#B89B5E]">@{t.username}</td>
                    <td className="p-4 text-[#1a1a24]">{t.email || '—'}</td>
                    <td className="p-4">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#faf8f5] border border-[#e8e4db] text-[#B89B5E] text-[10px] font-mono font-bold uppercase">
                        TELECALLER (Restricted)
                      </span>
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => handleToggleActive(t._id, t.isActive)}
                        className={`px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1.5 transition-colors border ${
                          t.isActive
                            ? 'bg-[#f4f0ea] text-[#B89B5E] border-[#B89B5E]/30'
                            : 'bg-red-50 text-red-600 border-red-200'
                        }`}
                      >
                        {t.isActive ? <UserCheck className="w-3 h-3" /> : <UserX className="w-3 h-3" />}
                        {t.isActive ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleDelete(t._id, t.name)}
                        className="p-2 rounded-xl bg-[#faf8f5] hover:bg-red-50 text-[#66667a] hover:text-red-600 border border-[#e8e4db] transition-colors"
                        title="Delete Telecaller Account"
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
          <div className="p-12 text-center text-[#888899] text-xs">No telecaller user accounts found.</div>
        )}
      </div>

      {/* Create Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1a1a24]/60 backdrop-blur-md">
          <div className="w-full max-w-md bg-[#ffffff] border border-[#e8e4db] rounded-3xl p-6 shadow-2xl space-y-6">
            <h3 className="text-xl font-serif font-bold text-[#1a1a24]">Create Telecaller Account</h3>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-xs rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}

            <form onSubmit={handleCreateTelecaller} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#1a1a24] mb-1">Full Staff Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Suresh Kumar"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl px-3.5 py-2.5 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1a1a24] mb-1">Login Username *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. suresh_tele"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl px-3.5 py-2.5 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1a1a24] mb-1">Login Password *</label>
                <input
                  type="password"
                  required
                  placeholder="Enter secure password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl px-3.5 py-2.5 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1a1a24] mb-1">Email Address (Optional)</label>
                <input
                  type="email"
                  placeholder="suresh@maheshrealtyverse.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl px-3.5 py-2.5 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-[#faf8f5] border border-[#e8e4db] text-[#1a1a24] font-bold rounded-xl text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="px-5 py-2 bg-[#1a1a24] hover:bg-[#B89B5E] text-[#ffffff] font-bold rounded-xl text-xs uppercase tracking-wider"
                >
                  {creating ? 'Creating Account...' : 'Create Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
