'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { PublicProperty } from '@/types';
import { MapPin, ArrowUpRight, ShieldCheck } from 'lucide-react';

interface PropertyCardProps {
  property: PublicProperty;
  onInterestedClick?: (property: PublicProperty) => void;
}

export default function PropertyCard({ property, onInterestedClick }: PropertyCardProps) {
  const router = useRouter();

  const hasImages = property.visibility?.images && property.images && property.images.length > 0;
  const imageSrc = hasImages
    ? property.images![0]
    : 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop&q=80';

  const displayName = property.visibility?.projectName && property.projectName
    ? property.projectName
    : property.projectCode;

  const handleCardClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('a')) {
      return;
    }
    router.push(`/property/${property._id}`);
  };

  return (
    <div
      onClick={handleCardClick}
      className="group relative bg-[#ffffff] border border-[#e8e4db] hover:border-[#B89A5A]/60 rounded-2xl sm:rounded-3xl overflow-hidden transition-all duration-500 flex flex-col h-full shadow-sm hover:shadow-xl font-sans cursor-pointer min-w-0"
    >
      {/* Image Container */}
      <div className="relative h-36 sm:h-64 w-full overflow-hidden bg-[#f4f0ea]">
        <img
          src={imageSrc}
          alt={displayName}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#ffffff]/40 via-transparent to-transparent opacity-60" />

        {/* Project Code Badge */}
        <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-[#ffffff]/95 backdrop-blur-md px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded-full border border-[#B89A5A]/40 text-[7px] sm:text-[10px] font-sans font-medium text-[#B89A5A] flex items-center gap-0.5 sm:gap-1 shadow-sm max-w-[85%] truncate">
          <ShieldCheck className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 shrink-0" />
          <span className="truncate">{property.projectCode}</span>
        </div>

        {/* Region Badge (Hidden on small mobile to avoid header clutter) */}
        <div className="hidden sm:block absolute top-3 right-3 bg-[#1a1a24]/85 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-sans font-medium text-[#ffffff] uppercase tracking-wider border border-white/10">
          {property.region}
        </div>

        {/* Category Badge */}
        {property.visibility?.category && property.category && (
          <div className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 bg-[#1a1a24] text-[#ffffff] font-sans font-medium text-[7px] sm:text-[9px] uppercase tracking-wider px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded-full shadow">
            {property.category}
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-2.5 sm:p-5 flex-1 flex flex-col justify-between space-y-2 sm:space-y-3 min-w-0 overflow-hidden">
        <div className="min-w-0">
          {/* Property Title */}
          <h3 className="font-display text-xs sm:text-lg font-normal text-[#1a1a24] group-hover:text-[#B89A5A] transition-colors line-clamp-1 leading-snug">
            {displayName}
          </h3>

          {/* Location */}
          {property.visibility?.location && (
            <p className="mt-0.5 text-[9px] sm:text-xs text-[#66667a] flex items-center gap-1 line-clamp-1 font-sans font-normal">
              <MapPin className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-[#B89A5A] shrink-0" />
              <span className="truncate">{property.area ? `${property.area}, ${property.location}` : property.location}</span>
            </p>
          )}

          {/* Key Specs Pills */}
          <div className="mt-1.5 sm:mt-3 flex flex-wrap gap-1 text-[8px] sm:text-[10px] text-[#4a4a5a] font-sans">
            {property.visibility?.size && property.size && (
              <span className="bg-[#f5f2eb] px-1 py-0.5 sm:px-2.5 sm:py-1 rounded border border-[#e8e4db] font-normal truncate max-w-full">
                {property.size}
              </span>
            )}
            {property.visibility?.size && property.bhk && (
              <span className="bg-[#f5f2eb] px-1 py-0.5 sm:px-2.5 sm:py-1 rounded border border-[#B89A5A]/40 font-medium text-[#B89A5A]">
                {property.bhk}
              </span>
            )}
          </div>
        </div>

        {/* Pricing & Actions Row — 100% Overflow Safe */}
        <div className="pt-2 sm:pt-3 border-t border-[#e8e4db] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 min-w-0">
          <div className="min-w-0">
            <span className="block text-[7px] sm:text-[9px] font-sans uppercase tracking-wider text-[#888899] font-medium leading-none">
              Quoted Price
            </span>
            {property.visibility?.quotedPrice && property.quotedPrice ? (
              <span className="text-[11px] sm:text-base font-sans font-semibold text-[#B89A5A] leading-tight block truncate">
                {typeof property.quotedPrice === 'number'
                  ? `₹ ${property.quotedPrice.toLocaleString('en-IN')}`
                  : property.quotedPrice}
              </span>
            ) : (
              <span className="text-[9px] sm:text-xs italic text-slate-500 font-sans block truncate">Price on Request</span>
            )}
          </div>

          <div className="flex items-center gap-1 font-sans w-full sm:w-auto shrink-0">
            {onInterestedClick && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onInterestedClick(property);
                }}
                className="flex-1 sm:flex-initial py-1 sm:py-2 px-2 sm:px-3 text-[8px] sm:text-[10px] font-semibold uppercase tracking-wider text-[#ffffff] bg-[#1a1a24] hover:bg-[#B89A5A] rounded-md sm:rounded-full transition-all shadow-sm shrink-0 text-center flex items-center justify-center"
              >
                Interested
              </button>
            )}

            <Link
              href={`/property/${property._id}`}
              onClick={(e) => e.stopPropagation()}
              className="p-1 sm:p-2 text-[#1a1a24] hover:text-[#B89A5A] bg-[#f5f2eb] hover:bg-[#e8e4db] rounded-md sm:rounded-full transition-colors border border-[#e8e4db] shrink-0 flex items-center justify-center"
              title="View Property"
            >
              <ArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
