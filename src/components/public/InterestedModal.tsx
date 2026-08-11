'use client';

import React, { useState } from 'react';
import { PublicProperty } from '@/types';
import { X, CheckCircle2, ShieldCheck, Sparkles, User, Phone, Calendar, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface InterestedModalProps {
  property: PublicProperty | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function InterestedModal({ property, isOpen, onClose }: InterestedModalProps) {
  const [googleAuthenticated, setGoogleAuthenticated] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    age: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen || !property) return null;

  const handleSimulateGoogleLogin = () => {
    setFormData((prev) => ({
      ...prev,
      name: 'Ramesh Kumar',
      email: 'ramesh.kumar@gmail.com',
    }));
    setGoogleAuthenticated(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.mobile || !formData.age) {
      setError('Mobile number and Age are required.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/public/interested-leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name || 'Verified Customer',
          email: formData.email,
          mobile: formData.mobile,
          age: formData.age,
          propertyId: property._id,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setSuccess(true);
      } else {
        setError(data.error || 'Failed to submit lead.');
      }
    } catch (err: any) {
      setError(err.message || 'Submission error');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setGoogleAuthenticated(false);
    setSuccess(false);
    setError('');
    setFormData({ name: '', email: '', mobile: '', age: '' });
    onClose();
  };

  const displayTitle = property.visibility?.projectName && property.projectName
    ? property.projectName
    : property.projectCode;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1a1a24]/70 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-lg bg-[#ffffff] border border-[#e8e4db] rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden font-sans text-[#1a1a24]"
        >
          {/* Close button */}
          <button
            onClick={handleClose}
            className="absolute top-5 right-5 p-2 text-slate-400 hover:text-[#1a1a24] rounded-full bg-[#faf8f5] hover:bg-[#e8e4db] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-full border border-[#b89047]/40 flex items-center justify-center bg-[#faf8f5] text-[#b89047]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-[#1a1a24]">Express Interest</h3>
              <p className="text-xs text-[#b89047] font-mono font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Code: {property.projectCode}
              </p>
            </div>
          </div>

          {success ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-[#b89047]/20 text-[#b89047] rounded-full flex items-center justify-center mx-auto border border-[#b89047]/40">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="font-serif text-2xl font-bold text-[#1a1a24]">Interest Registered</h4>
              <p className="text-xs text-[#66667a] max-w-sm mx-auto leading-relaxed">
                Thank you! Our property specialist assigned to <span className="text-[#b89047] font-mono font-bold">{property.projectCode}</span> will contact you shortly with full inspection details.
              </p>
              <button
                onClick={handleClose}
                className="mt-4 w-full py-3 bg-[#1a1a24] text-[#ffffff] font-bold uppercase tracking-wider rounded-xl hover:bg-[#b89047] transition-colors text-xs"
              >
                Done
              </button>
            </div>
          ) : !googleAuthenticated ? (
            /* Step 1: Google Authentication Prompt */
            <div className="space-y-6">
              <div className="bg-[#faf8f5] border border-[#e8e4db] p-4 rounded-2xl">
                <p className="text-[10px] font-bold text-[#888899] uppercase tracking-widest mb-1">Selected Listing</p>
                <h4 className="font-serif text-base font-bold text-[#1a1a24]">{displayTitle}</h4>
                <p className="text-xs text-[#66667a] mt-1">{property.area ? `${property.area}, ${property.region}` : property.region}</p>
              </div>

              <p className="text-xs text-[#66667a] leading-relaxed text-center font-light">
                Authenticate with Google to register your direct interest for this property with our consultancy team.
              </p>

              <button
                onClick={handleSimulateGoogleLogin}
                className="w-full py-3.5 px-4 bg-[#1a1a24] hover:bg-[#b89047] text-white font-bold rounded-2xl shadow-md transition-all flex items-center justify-center gap-3 text-xs uppercase tracking-wider"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                Continue with Google
              </button>
            </div>
          ) : (
            /* Step 2: Customer Contact & Age Details */
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              )}

              <div className="bg-[#faf8f5] p-3 rounded-xl border border-[#e8e4db] text-xs flex justify-between items-center">
                <span className="text-[#66667a]">Google Account:</span>
                <span className="text-[#b89047] font-semibold">{formData.email}</span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1a1a24] mb-1">Your Full Name *</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3 w-4 h-4 text-[#888899]" />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#1a1a24] focus:outline-none focus:border-[#b89047]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1a1a24] mb-1">Mobile Number *</label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-3 w-4 h-4 text-[#888899]" />
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                    className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#1a1a24] focus:outline-none focus:border-[#b89047]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1a1a24] mb-1">Your Age *</label>
                <div className="relative">
                  <Calendar className="absolute left-3.5 top-3 w-4 h-4 text-[#888899]" />
                  <input
                    type="number"
                    required
                    min="18"
                    max="99"
                    placeholder="e.g. 35"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#1a1a24] focus:outline-none focus:border-[#b89047]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-3 py-3.5 bg-[#1a1a24] hover:bg-[#b89047] text-[#ffffff] font-bold uppercase tracking-wider rounded-xl transition-all text-xs flex items-center justify-center gap-2"
              >
                {loading ? 'Submitting Interest...' : 'Confirm & Register Interest'}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
