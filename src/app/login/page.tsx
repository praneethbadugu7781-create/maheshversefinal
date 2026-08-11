'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Lock, User as UserIcon, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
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
        }
      } else {
        setError(data.error || 'Invalid credentials');
      }
    } catch (err: any) {
      setError(err.message || 'Login error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#1a1a24] flex flex-col justify-center items-center px-4 font-sans relative overflow-hidden">
      <div className="w-full max-w-md bg-[#ffffff] border border-[#e8e4db] rounded-3xl p-8 sm:p-10 shadow-xl relative z-10">
        <div className="text-center mb-8">
          <Link href="/" className="inline-block group mb-3">
            <img src="/mrv-logo-clean.png" alt="MRV Logo" className="h-16 w-auto object-contain mx-auto transition-transform group-hover:scale-105" />
          </Link>
          <h1 className="font-serif text-2xl font-bold text-[#1a1a24] mt-2">Staff Portal Login</h1>
          <p className="text-xs text-[#66667a] mt-1 font-light">Admin &amp; Telecaller Workspace Authentication</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-xs rounded-2xl flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-[#1a1a24] mb-1.5">Username</label>
            <div className="relative">
              <UserIcon className="absolute left-3.5 top-3.5 w-4 h-4 text-[#888899]" />
              <input
                type="text"
                required
                placeholder="e.g. admin or telecaller"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl pl-10 pr-4 py-3 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1a1a24] mb-1.5">Password</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-[#888899]" />
              <input
                type="password"
                required
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl pl-10 pr-4 py-3 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-[#1a1a24] hover:bg-[#B89B5E] text-[#ffffff] font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4" />
            {loading ? 'Authenticating...' : 'Sign In to Portal'}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-[#e8e4db] text-center">
          <p className="text-[11px] text-[#888899] font-mono">
            Admin: <code className="text-[#B89B5E]">admin</code> / <code className="text-[#B89B5E]">admin123</code><br />
            Telecaller: <code className="text-[#B89B5E]">telecaller</code> / <code className="text-[#B89B5E]">tele123</code>
          </p>
        </div>
      </div>
    </div>
  );
}
