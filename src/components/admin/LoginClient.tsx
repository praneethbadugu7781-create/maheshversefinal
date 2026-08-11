'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Lock, User as UserIcon, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function LoginClient() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (data.success) {
        if (data.user.role === 'ADMIN' || data.user.role === 'TELECALLER') {
          router.push('/admin');
        } else {
          setError('Unauthorized user role.');
        }
      } else {
        setError(data.error || 'Invalid credentials');
      }
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] flex items-center justify-center p-4 font-sans selection:bg-[#B89A5A] selection:text-white">
      <div className="w-full max-w-md bg-[#ffffff] border border-[#e8e4db] rounded-3xl p-8 shadow-2xl space-y-8 font-sans">
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2 mb-2">
            <img src="/mrv-logo-clean.png" alt="MRV Logo" className="h-12 w-auto mx-auto object-contain" />
          </Link>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#faf8f5] border border-[#B89A5A]/30 text-[#B89A5A] text-[9px] uppercase font-mono tracking-widest mx-auto">
            <ShieldCheck className="w-3.5 h-3.5" /> INTERNAL PORTAL
          </div>
          <h1 className="font-display text-2xl font-normal text-[#1a1a24]">Authorized Login</h1>
          <p className="text-xs text-[#66667a] font-sans">Sign in to access Mahesh Realty Verse administration desk.</p>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-xs rounded-2xl flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-[#1a1a24] mb-1.5">Username *</label>
            <div className="relative">
              <UserIcon className="absolute left-3.5 top-3.5 w-4 h-4 text-[#888899]" />
              <input
                type="text"
                required
                placeholder="Enter staff username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl pl-10 pr-4 py-3 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89A5A]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1a1a24] mb-1.5">Password *</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-[#888899]" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl pl-10 pr-4 py-3 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89A5A]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-[#1a1a24] hover:bg-[#B89A5A] text-[#ffffff] font-bold text-xs uppercase tracking-wider rounded-xl shadow-xl transition-colors font-sans"
          >
            {loading ? 'Authenticating...' : 'Sign In to Desk'}
          </button>
        </form>
      </div>
    </div>
  );
}
