'use client';

import React, { useState } from 'react';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import { Phone, Mail, User, MapPin, Tag, CheckCircle2, AlertCircle } from 'lucide-react';

export default function EnquiryClient() {
  const [formData, setFormData] = useState({
    customerName: '',
    projectInterest: '',
    category: 'Apartment',
    location: 'Vijayawada',
    mobile1: '',
    mobile2: '',
    email: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/public/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (data.success) {
        setSuccess(true);
      } else {
        setError(data.error || 'Failed to submit enquiry');
      }
    } catch (err: any) {
      setError(err.message || 'Submission error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#1a1a24] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="text-center mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B89A5A] font-mono">
            DIRECT ADVISORY REQUEST
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#1a1a24]">Share Your Property Requirements</h1>
          <p className="text-xs text-[#66667a] max-w-lg mx-auto font-light leading-relaxed">
            Looking for a specific villa, commercial space, or plot in Vijayawada, Amaravathi, or Chirala? Share your preferences.
          </p>
        </div>

        <div className="bg-[#ffffff] border border-[#e8e4db] rounded-3xl p-6 sm:p-12 shadow-xl">
          {success ? (
            <div className="text-center py-12 space-y-5">
              <div className="w-16 h-16 bg-[#B89A5A]/20 text-[#B89A5A] border border-[#B89A5A]/40 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="font-serif text-3xl font-normal text-[#1a1a24]">Enquiry Submitted</h3>
              <p className="text-xs text-[#66667a] max-w-md mx-auto leading-relaxed">
                Thank you, <span className="text-[#B89A5A] font-bold">{formData.customerName}</span>. Our MRV property advisory team has received your enquiry and will contact you via mobile (+91 97005 76061 / +91 85209 44923) shortly.
              </p>
              <button
                onClick={() => {
                  setSuccess(false);
                  setFormData({
                    customerName: '',
                    projectInterest: '',
                    category: 'Apartment',
                    location: 'Vijayawada',
                    mobile1: '',
                    mobile2: '',
                    email: '',
                  });
                }}
                className="mt-6 px-8 py-3.5 bg-[#1a1a24] hover:bg-[#B89A5A] text-[#ffffff] font-bold text-xs uppercase tracking-wider rounded-full transition-colors"
              >
                Submit Another Enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-xs rounded-2xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-[#1a1a24] mb-1.5">Your Full Name *</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-3.5 w-4 h-4 text-[#888899]" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Mahesh Kumar"
                      value={formData.customerName}
                      onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                      className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl pl-10 pr-4 py-3 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89A5A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1a1a24] mb-1.5">Property Type *</label>
                  <div className="relative">
                    <Tag className="absolute left-3.5 top-3.5 w-4 h-4 text-[#888899]" />
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl pl-10 pr-4 py-3 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89A5A]"
                    >
                      <option value="Apartment">Apartment</option>
                      <option value="Villa">Villa</option>
                      <option value="Plot">Plot</option>
                      <option value="Commercial Space">Commercial Space</option>
                      <option value="Gated Community Plot">Gated Community Plot</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1a1a24] mb-1.5">Mobile Number 1 *</label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-[#888899]" />
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 97005 76061"
                      value={formData.mobile1}
                      onChange={(e) => setFormData({ ...formData, mobile1: e.target.value })}
                      className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl pl-10 pr-4 py-3 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89A5A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1a1a24] mb-1.5">Mobile Number 2 (Optional)</label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-[#888899]" />
                    <input
                      type="tel"
                      placeholder="e.g. +91 85209 44923"
                      value={formData.mobile2}
                      onChange={(e) => setFormData({ ...formData, mobile2: e.target.value })}
                      className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl pl-10 pr-4 py-3 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89A5A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1a1a24] mb-1.5">Email Address (Optional)</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-[#888899]" />
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl pl-10 pr-4 py-3 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89A5A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1a1a24] mb-1.5">Preferred Location *</label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-3.5 w-4 h-4 text-[#888899]" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Gollapudi, Kanuru, Secretariat Road"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl pl-10 pr-4 py-3 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89A5A]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1a1a24] mb-1.5">Specific Requirements / Notes *</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe your desired sqft, BHK configuration, budget range, or specific project code if any..."
                  value={formData.projectInterest}
                  onChange={(e) => setFormData({ ...formData, projectInterest: e.target.value })}
                  className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl p-4 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89A5A] leading-relaxed"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-[#1a1a24] hover:bg-[#B89A5A] text-[#ffffff] font-bold text-xs uppercase tracking-wider rounded-full shadow-xl transition-colors"
              >
                {loading ? 'Submitting Enquiry...' : 'Submit Property Enquiry'}
              </button>
            </form>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
