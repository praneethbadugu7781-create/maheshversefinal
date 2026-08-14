'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import PropertyCard from '@/components/public/PropertyCard';
import PropertyFilters from '@/components/public/PropertyFilters';
import InterestedModal from '@/components/public/InterestedModal';
import { PublicProperty } from '@/types';
import { Building2, ShieldCheck } from 'lucide-react';

function VijayawadaContent() {
  const [properties, setProperties] = useState<PublicProperty[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProperty, setSelectedProperty] = useState<PublicProperty | null>(null);
  const [isInterestedOpen, setIsInterestedOpen] = useState(false);

  const fetchProperties = async (filters: { category?: string; area?: string; search?: string }) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ region: 'Vijayawada' });
      if (filters.category) params.set('category', filters.category);
      if (filters.area) params.set('area', filters.area);
      if (filters.search) params.set('search', filters.search);

      const res = await fetch(`/api/public/properties?${params.toString()}`, {
        cache: 'no-store',
        headers: { 'Cache-Control': 'no-cache' },
      });
      const data = await res.json();
      if (data.success) {
        setProperties(data.properties || []);
      }
    } catch (err) {
      console.error('Failed fetching Vijayawada properties', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties({});
  }, []);

  const handleInterestedClick = (property: PublicProperty) => {
    setSelectedProperty(property);
    setIsInterestedOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 sm:space-y-12">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f4f0ea] border border-[#B89B5E]/30 text-[#B89B5E] text-[10px] uppercase font-mono tracking-widest">
          <ShieldCheck className="w-3.5 h-3.5" /> Primary Urban Region
        </div>
        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#1a1a24]">
          Properties in Vijayawada
        </h1>
        <p className="text-xs sm:text-sm text-[#66667a] mt-2 font-light max-w-xl">
          Gollapudi, Kanuru, Tadepalli, Kuchanapalli, Mangalagiri, West Bypass, Ramavarapadu, and Gannavaram verified listings.
        </p>
      </div>

      {/* Filters */}
      <PropertyFilters region="Vijayawada" onFilterChange={fetchProperties} />

      {/* Property Grid — 2 COLUMNS ON MOBILE */}
      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="h-64 sm:h-96 rounded-2xl sm:rounded-3xl bg-[#f4f0ea] animate-pulse" />
          ))}
        </div>
      ) : properties.length > 0 ? (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
          {properties.map((property) => (
            <PropertyCard
              key={property._id}
              property={property}
              onInterestedClick={handleInterestedClick}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-[#ffffff] rounded-3xl border border-[#e8e4db] shadow-sm">
          <Building2 className="w-12 h-12 text-[#B89A5A]/50 mx-auto mb-3" />
          <h3 className="font-serif text-xl font-bold text-[#1a1a24]">No Vijayawada Properties Found</h3>
          <p className="text-xs text-[#66667a] mt-1 font-light">Try adjusting your filters or search terms.</p>
        </div>
      )}

      {/* Interested Modal */}
      <InterestedModal
        property={selectedProperty}
        isOpen={isInterestedOpen}
        onClose={() => setIsInterestedOpen(false)}
      />
    </div>
  );
}

export default function VijayawadaClient() {
  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#1a1a24] flex flex-col font-sans">
      <Navbar />
      <main className="flex-1 pt-20">
        <Suspense fallback={<div className="p-8 text-center text-[#66667a] text-xs">Loading Vijayawada market...</div>}>
          <VijayawadaContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
