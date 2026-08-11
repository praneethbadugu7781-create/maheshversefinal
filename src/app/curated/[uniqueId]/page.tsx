'use client';

import React, { useState, useEffect, use } from 'react';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import PropertyCard from '@/components/public/PropertyCard';
import InterestedModal from '@/components/public/InterestedModal';
import { PublicProperty } from '@/types';
import { Sparkles, Building2, Share2, ShieldCheck } from 'lucide-react';

export default function CuratedLinkPage({ params }: { params: Promise<{ uniqueId: string }> }) {
  const { uniqueId } = use(params);
  const [properties, setProperties] = useState<PublicProperty[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedProperty, setSelectedProperty] = useState<PublicProperty | null>(null);
  const [isInterestedOpen, setIsInterestedOpen] = useState(false);

  useEffect(() => {
    const fetchCurated = async () => {
      try {
        const res = await fetch(`/api/public/curated/${uniqueId}`);
        const data = await res.json();
        if (data.success) {
          setProperties(data.properties || []);
        } else {
          setError(data.error || 'Curated property portfolio not found or expired.');
        }
      } catch (err: any) {
        setError(err.message || 'Failed to load curated portfolio.');
      } finally {
        setLoading(false);
      }
    };
    fetchCurated();
  }, [uniqueId]);

  const handleInterestedClick = (property: PublicProperty) => {
    setSelectedProperty(property);
    setIsInterestedOpen(true);
  };

  const handleShareWhatsApp = () => {
    const url = window.location.href;
    const text = encodeURIComponent(
      `Hello! Check out these handpicked curated properties from Mahesh Realty Verse:\n\n${url}`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#faf8f5] text-[#1a1a24] flex flex-col font-sans">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-12 pt-28">
          <div className="animate-pulse space-y-4 text-center">
            <div className="w-16 h-16 bg-[#ffffff] border border-[#e8e4db] rounded-full mx-auto" />
            <p className="text-xs text-[#66667a] font-mono">Loading Curated Property Portfolio...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || properties.length === 0) {
    return (
      <div className="min-h-screen bg-[#faf8f5] text-[#1a1a24] flex flex-col font-sans">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center p-12 text-center pt-28">
          <Building2 className="w-16 h-16 text-slate-400 mb-4" />
          <h2 className="font-serif text-3xl font-bold text-[#1a1a24] mb-2">Portfolio Unavailable</h2>
          <p className="text-xs text-[#66667a] max-w-md mb-6">{error || 'This curated link has expired or contains no active properties.'}</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#1a1a24] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        {/* Curated Header */}
        <div className="bg-[#ffffff] border border-[#e8e4db] rounded-3xl p-8 sm:p-12 mb-14 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#faf8f5] border border-[#b89047]/40 text-[#b89047] text-[10px] font-mono font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Shortlisted Specifically For You
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-normal text-[#1a1a24]">
              Curated Property Shortlist
            </h1>
            <p className="text-xs text-[#66667a] font-light flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#b89047]" />
              Showing {properties.length} handpicked properties shortlisted by your MRV property specialist.
            </p>
          </div>

          <button
            onClick={handleShareWhatsApp}
            className="px-6 py-3.5 bg-[#1a1a24] hover:bg-[#b89047] text-[#ffffff] font-bold text-xs uppercase tracking-wider rounded-full shadow-lg transition-all flex items-center gap-2 shrink-0"
          >
            <Share2 className="w-4 h-4" />
            Share Selection on WhatsApp
          </button>
        </div>

        {/* Property Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {properties.map((property) => (
            <PropertyCard
              key={property._id}
              property={property}
              onInterestedClick={handleInterestedClick}
            />
          ))}
        </div>
      </main>

      <Footer />

      {/* Interested Modal */}
      <InterestedModal
        property={selectedProperty}
        isOpen={isInterestedOpen}
        onClose={() => setIsInterestedOpen(false)}
      />
    </div>
  );
}
