'use client';

import React, { useState, useEffect, use } from 'react';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import InterestedModal from '@/components/public/InterestedModal';
import { PublicProperty } from '@/types';
import {
  ShieldCheck,
  MapPin,
  Sparkles,
  Building,
  CheckCircle2,
  FileCheck,
  Landmark,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  PhoneCall,
  Maximize2,
  X
} from 'lucide-react';
import Link from 'next/link';

export default function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [property, setProperty] = useState<PublicProperty | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isInterestedOpen, setIsInterestedOpen] = useState(false);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const res = await fetch(`/api/public/properties/${id}`);
        const data = await res.json();
        if (data.success) {
          setProperty(data.property);
        } else {
          setError(data.error || 'Property listing unavailable');
        }
      } catch (err: any) {
        setError(err.message || 'Error fetching property');
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#faf8f5] text-[#1a1a24] flex flex-col font-sans">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-12 pt-28">
          <div className="animate-pulse space-y-4 text-center">
            <div className="w-16 h-16 bg-[#ffffff] border border-[#e8e4db] rounded-full mx-auto" />
            <p className="text-xs text-[#66667a] font-sans">Loading Listing Details...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="min-h-screen bg-[#faf8f5] text-[#1a1a24] flex flex-col font-sans">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center p-12 text-center pt-28">
          <h2 className="font-display text-3xl font-normal text-[#1a1a24] mb-2">Listing Unavailable</h2>
          <p className="text-xs text-[#66667a] mb-6 font-sans">{error || 'This listing has been unlisted or removed.'}</p>
          <Link
            href="/vijayawada"
            className="px-6 py-3 bg-[#1a1a24] hover:bg-[#B89A5A] text-[#ffffff] font-medium rounded-full text-xs flex items-center gap-2 font-sans"
          >
            <ArrowLeft className="w-4 h-4" /> Return to Listings
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const displayName = property.visibility?.projectName && property.projectName
    ? property.projectName
    : property.projectCode;

  const images = property.visibility?.images && property.images && property.images.length > 0
    ? property.images
    : ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&auto=format&fit=crop&q=80'];

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#1a1a24] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 font-sans">
        {/* Breadcrumb — Geist Font */}
        <div className="flex items-center gap-2 text-xs text-[#66667a] mb-8 font-medium font-sans">
          <Link href="/" className="hover:text-[#B89A5A] transition-colors">Home</Link>
          <span>/</span>
          <Link href={`/${property.region.toLowerCase()}`} className="hover:text-[#B89A5A] transition-colors">{property.region}</Link>
          <span>/</span>
          <span className="text-[#1a1a24] font-medium">{property.projectCode}</span>
        </div>

        {/* Title & Price Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-8 border-b border-[#e8e4db]">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-3 font-sans">
              <span className="px-3 py-1 rounded-full bg-[#ffffff] border border-[#B89A5A]/40 text-[#B89A5A] text-[11px] font-medium flex items-center gap-1.5 shadow-sm">
                <ShieldCheck className="w-3.5 h-3.5" /> Project Code: {property.projectCode}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#1a1a24] text-[#ffffff] text-[10px] font-medium uppercase tracking-wider">
                {property.region}
              </span>
              {property.visibility?.category && property.category && (
                <span className="px-3 py-1 rounded-full bg-[#f4f0ea] border border-[#e8e4db] text-[#B89A5A] text-[10px] font-medium uppercase tracking-wider">
                  {property.category}
                </span>
              )}
            </div>

            {/* Property Title — Premium Display Serif */}
            <h1 className="font-display text-3xl sm:text-5xl font-normal text-[#1a1a24] tracking-tight">{displayName}</h1>

            {/* Location — Geist Regular */}
            {property.visibility?.location && (
              <p className="mt-3 text-xs sm:text-sm text-[#66667a] flex items-center gap-2 font-normal font-sans">
                <MapPin className="w-4 h-4 text-[#B89A5A] shrink-0" />
                {property.area ? `${property.area}, ${property.location}` : property.location}
              </p>
            )}
          </div>

          <div className="flex flex-col sm:items-end gap-3 shrink-0 font-sans">
            <div>
              <span className="block text-[9px] uppercase tracking-wider text-[#888899] font-medium">
                Quoted Price
              </span>
              {/* Price — Geist Medium */}
              {property.visibility?.quotedPrice && property.quotedPrice ? (
                <span className="text-2xl sm:text-3xl font-sans font-medium text-[#B89A5A]">
                  {typeof property.quotedPrice === 'number'
                    ? `₹ ${property.quotedPrice.toLocaleString('en-IN')}`
                    : property.quotedPrice}
                </span>
              ) : (
                <span className="text-sm italic text-slate-500 font-sans">Price on Request</span>
              )}
            </div>

            <button
              onClick={() => setIsInterestedOpen(true)}
              className="px-7 py-3 bg-[#1a1a24] hover:bg-[#B89A5A] text-[#ffffff] font-medium uppercase tracking-wider rounded-full shadow-xl transition-all text-xs flex items-center gap-2 font-sans"
            >
              <Sparkles className="w-4 h-4 text-[#B89A5A]" />
              I&apos;m Interested
            </button>
          </div>
        </div>

        {/* GALLERY SECTION */}
        <div className="space-y-4 mb-14">
          <div className="relative h-[380px] sm:h-[550px] w-full rounded-3xl overflow-hidden bg-[#ffffff] border border-[#e8e4db] shadow-2xl group">
            <img
              src={images[activeImageIndex]}
              alt={displayName}
              className="w-full h-full object-cover"
            />

            <button
              onClick={() => setLightboxOpen(true)}
              className="absolute top-4 right-4 p-3 rounded-full bg-[#ffffff]/90 backdrop-blur-md text-[#1a1a24] hover:text-[#B89A5A] transition-colors border border-[#e8e4db] shadow-md"
              title="Expand Fullscreen Lightbox"
            >
              <Maximize2 className="w-5 h-5" />
            </button>

            {images.length > 1 && (
              <>
                <button
                  onClick={() => setActiveImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-[#ffffff]/90 backdrop-blur-md text-[#1a1a24] hover:text-[#B89A5A] transition-colors border border-[#e8e4db] shadow-md"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={() => setActiveImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-[#ffffff]/90 backdrop-blur-md text-[#1a1a24] hover:text-[#B89A5A] transition-colors border border-[#e8e4db] shadow-md"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImageIndex(index)}
                  className={`relative w-28 h-20 rounded-2xl overflow-hidden shrink-0 border-2 transition-all ${
                    activeImageIndex === index ? 'border-[#B89A5A] scale-105 shadow-md' : 'border-[#e8e4db] opacity-60'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* DETAILS GRID — GEIST FONT FOR ALL SPECS & CLEARANCES */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 font-sans">
          {/* Main Specifications */}
          <div className="lg:col-span-2 space-y-10">
            {/* Overview */}
            <div className="bg-[#ffffff] border border-[#e8e4db] rounded-3xl p-8 shadow-xl space-y-6">
              <h2 className="font-display text-2xl font-normal text-[#1a1a24] flex items-center gap-3">
                <Building className="w-5 h-5 text-[#B89A5A]" /> Property Overview
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 font-sans">
                {property.visibility?.size && property.size && (
                  <div className="p-5 bg-[#faf8f5] border border-[#e8e4db] rounded-2xl">
                    <span className="block text-[10px] font-medium uppercase tracking-wider text-[#888899]">Total Size / Sq.Ft</span>
                    <span className="text-base font-medium text-[#1a1a24] mt-1 block">{property.size}</span>
                  </div>
                )}
                {property.visibility?.size && property.bhk && (
                  <div className="p-5 bg-[#faf8f5] border border-[#e8e4db] rounded-2xl">
                    <span className="block text-[10px] font-medium uppercase tracking-wider text-[#888899]">Configuration</span>
                    <span className="text-base font-medium text-[#B89A5A] mt-1 block">{property.bhk}</span>
                  </div>
                )}
                {property.visibility?.size && property.units && (
                  <div className="p-5 bg-[#faf8f5] border border-[#e8e4db] rounded-2xl">
                    <span className="block text-[10px] font-medium uppercase tracking-wider text-[#888899]">Units Layout</span>
                    <span className="text-base font-medium text-[#1a1a24] mt-1 block">{property.units}</span>
                  </div>
                )}
                {property.visibility?.size && property.floors && (
                  <div className="p-5 bg-[#faf8f5] border border-[#e8e4db] rounded-2xl">
                    <span className="block text-[10px] font-medium uppercase tracking-wider text-[#888899]">Floor Level</span>
                    <span className="text-base font-medium text-[#1a1a24] mt-1 block">{property.floors}</span>
                  </div>
                )}
                {property.visibility?.expectedDeliveryDate && property.expectedDeliveryDate && (
                  <div className="p-5 bg-[#faf8f5] border border-[#e8e4db] rounded-2xl">
                    <span className="block text-[10px] font-medium uppercase tracking-wider text-[#888899]">Possession / Delivery</span>
                    <span className="text-base font-medium text-[#B89A5A] mt-1 block">{property.expectedDeliveryDate}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Clearances */}
            <div className="bg-[#ffffff] border border-[#e8e4db] rounded-3xl p-8 shadow-xl space-y-6">
              <h2 className="font-display text-2xl font-normal text-[#1a1a24] flex items-center gap-3">
                <FileCheck className="w-5 h-5 text-[#B89A5A]" /> Regulatory Clearances
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                {property.visibility?.reraNumber && property.reraNumber && (
                  <div className="p-4 bg-[#faf8f5] border border-[#e8e4db] rounded-xl">
                    <span className="text-[#888899] block font-normal">RERA Registration</span>
                    <span className="text-[#1a1a24] font-medium mt-1 block">{property.reraNumber}</span>
                  </div>
                )}
                {property.visibility?.lpNumber && property.lpNumber && (
                  <div className="p-4 bg-[#faf8f5] border border-[#e8e4db] rounded-xl">
                    <span className="text-[#888899] block font-normal">LP Status</span>
                    <span className="text-[#1a1a24] font-medium mt-1 block">
                      {property.lpNumber} ({property.lpStatus || 'Approved'})
                    </span>
                  </div>
                )}
                {property.visibility?.cardRate && property.cardRate && (
                  <div className="p-4 bg-[#faf8f5] border border-[#e8e4db] rounded-xl">
                    <span className="text-[#888899] block font-normal">Government Card Rate</span>
                    <span className="text-[#1a1a24] font-medium mt-1 block">{property.cardRate}</span>
                  </div>
                )}
                {property.visibility?.landShare && property.landShare && (
                  <div className="p-4 bg-[#faf8f5] border border-[#e8e4db] rounded-xl">
                    <span className="text-[#888899] block font-normal">Undivided Land Share (UDS)</span>
                    <span className="text-[#1a1a24] font-medium mt-1 block">{property.landShare}</span>
                  </div>
                )}
                {property.visibility?.loanDetails && property.loanDetails && (
                  <div className="sm:col-span-2 p-4 bg-[#faf8f5] border border-[#e8e4db] rounded-xl">
                    <span className="text-[#888899] block font-normal">Bank Loan Approvals</span>
                    <span className="text-[#B89A5A] font-medium mt-1 block">{property.loanDetails}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Amenities & Landmarks */}
            {(property.visibility?.amenities && property.amenities && property.amenities.length > 0) ||
            (property.visibility?.nearbyLandmarks && property.nearbyLandmarks && property.nearbyLandmarks.length > 0) ? (
              <div className="bg-[#ffffff] border border-[#e8e4db] rounded-3xl p-8 shadow-xl space-y-8">
                {property.visibility?.amenities && property.amenities && property.amenities.length > 0 && (
                  <div>
                    <h3 className="font-display text-xl font-normal text-[#1a1a24] mb-4">Property Amenities</h3>
                    <div className="flex flex-wrap gap-2.5 font-sans">
                      {property.amenities.map((item, idx) => (
                        <span key={idx} className="px-4 py-2 bg-[#faf8f5] border border-[#e8e4db] text-[#B89A5A] font-medium text-xs rounded-xl flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#B89A5A]" /> {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {property.visibility?.nearbyLandmarks && property.nearbyLandmarks && property.nearbyLandmarks.length > 0 && (
                  <div>
                    <h3 className="font-display text-xl font-normal text-[#1a1a24] mb-4">Nearby Connectivity & Landmarks</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans">
                      {property.nearbyLandmarks.map((lm, idx) => (
                        <div key={idx} className="p-3 bg-[#faf8f5] border border-[#e8e4db] rounded-xl text-[#4a4a5a] flex items-center gap-2.5">
                          <Landmark className="w-4 h-4 text-[#B89A5A] shrink-0" />
                          {lm}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : null}
          </div>

          {/* Sticky Action Sidebar */}
          <div className="font-sans">
            <div className="bg-[#ffffff] border border-[#e8e4db] rounded-3xl p-8 shadow-xl sticky top-32 space-y-6">
              <div className="w-12 h-12 rounded-full border border-[#B89A5A]/40 bg-[#faf8f5] text-[#B89A5A] flex items-center justify-center">
                <PhoneCall className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-normal text-[#1a1a24]">Direct Advisory Support</h3>
                <p className="text-xs text-[#66667a] mt-2 font-normal leading-relaxed">
                  Connect directly with our specialized MRV consultant for full property site inspection, legal verification, and negotiation support.
                </p>
              </div>

              <button
                onClick={() => setIsInterestedOpen(true)}
                className="w-full py-4 bg-[#1a1a24] hover:bg-[#B89A5A] text-[#ffffff] font-medium uppercase tracking-wider rounded-2xl shadow-xl transition-all text-xs flex items-center justify-center gap-2 font-sans"
              >
                <Sparkles className="w-4 h-4 text-[#B89A5A]" />
                I&apos;m Interested in This Property
              </button>

              <Link
                href="/enquiry"
                className="w-full py-3.5 bg-[#faf8f5] hover:bg-[#e8e4db] text-[#1a1a24] font-medium text-xs uppercase tracking-wider rounded-2xl transition-all border border-[#e8e4db] block text-center font-sans"
              >
                Submit Requirement Form
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* LIGHTBOX MODAL */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-[#1a1a24]/90 backdrop-blur-2xl flex items-center justify-center p-4">
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 right-6 p-3 rounded-full bg-[#ffffff] text-[#1a1a24] hover:text-[#B89A5A] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={images[activeImageIndex]}
            alt={displayName}
            className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl"
          />
        </div>
      )}

      <Footer />

      {/* Interested Modal */}
      <InterestedModal
        property={property}
        isOpen={isInterestedOpen}
        onClose={() => setIsInterestedOpen(false)}
      />
    </div>
  );
}
