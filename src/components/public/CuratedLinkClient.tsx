'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import PropertyCard from '@/components/public/PropertyCard';
import InterestedModal from '@/components/public/InterestedModal';
import { PublicProperty } from '@/types';
import { Sparkles, Building2, Share2, ShieldCheck } from 'lucide-react';

interface CuratedLinkClientProps {
  uniqueId: string;
}

export default function CuratedLinkClient({ uniqueId }: CuratedLinkClientProps) {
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

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#1a1a24] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 font-sans">
        {/* Header */}
        <div className="bg-[#ffffff] border border-[#e8e4db] rounded-3xl p-6 sm:p-10 shadow-xl mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#faf8f5] border border-[#B89A5A]/40 text-[#B89A5A] text-[10px] font-sans font-semibold uppercase tracking-[0.18em]">
            <Sparkles className="w-3.5 h-3.5" /> PRIVATE CURATED PORTFOLIO
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl sm:text-5xl font-normal text-[#1a1a24] tracking-tight">
                Handpicked Property Selection
              </h1>
              <p className="text-xs sm:text-sm text-[#66667a] mt-2 font-normal max-w-xl font-sans">
                Specially curated real estate options prepared by your Mahesh Realty Verse property consultant.
              </p>
            </div>

            <div className="px-4 py-2 bg-[#faf8f5] border border-[#e8e4db] rounded-2xl text-xs text-[#B89A5A] font-semibold flex items-center gap-2 shrink-0 font-sans">
              <ShieldCheck className="w-4 h-4" /> Vetted Portfolio
            </div>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-96 rounded-3xl bg-[#ffffff] border border-[#e8e4db] animate-pulse" />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-20 bg-[#ffffff] border border-[#e8e4db] rounded-3xl p-8 space-y-4">
            <Building2 className="w-12 h-12 text-red-400 mx-auto" />
            <h3 className="font-display text-2xl font-normal text-[#1a1a24]">Portfolio Unavailable</h3>
            <p className="text-xs text-[#66667a] font-sans max-w-md mx-auto">{error}</p>
          </div>
        ) : properties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 font-sans">
            {properties.map((property) => (
              <PropertyCard
                key={property._id}
                property={property}
                onInterestedClick={handleInterestedClick}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-[#ffffff] border border-[#e8e4db] rounded-3xl p-8 space-y-4 font-sans">
            <Building2 className="w-12 h-12 text-[#B89A5A] mx-auto opacity-50" />
            <h3 className="font-display text-2xl font-normal text-[#1a1a24]">No Listings Attached</h3>
            <p className="text-xs text-[#66667a] font-sans">This custom portfolio link does not currently contain active listings.</p>
          </div>
        )}
      </main>

      <Footer />

      <InterestedModal
        property={selectedProperty}
        isOpen={isInterestedOpen}
        onClose={() => setIsInterestedOpen(false)}
      />
    </div>
  );
}
