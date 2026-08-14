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

  const hasImages = property.visibility?.images !== false && property.images && property.images.length > 0;
  const imageSrc = hasImages
    ? property.images![0]
    : 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop&q=80';

  const displayName = property.projectName || property.projectCode;

  const imageAlt = `${displayName} - ${property.category || 'Real estate listing'} in ${property.area ? property.area + ', ' : ''}${property.region}`;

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
          alt={imageAlt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#ffffff]/40 via-transparent to-transparent opacity-60" />

        {/* Project Code Badge */}
        <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-[#ffffff]/95 backdrop-blur-md px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded-full border border-[#B89A5A]/40 text-[7px] sm:text-[10px] font-sans font-medium text-[#B89A5A] flex items-center gap-0.5 sm:gap-1 shadow-sm max-w-[85%] truncate">
          <ShieldCheck className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 shrink-0" />
          <span className="truncate">{property.projectCode}</span>
        </div>

        {/* Region Badge */}
        <div className="hidden sm:block absolute top-3 right-3 bg-[#1a1a24]/85 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-sans font-medium text-[#ffffff] uppercase tracking-wider border border-white/10">
          {property.region}
        </div>

        {/* Category Badge */}
        {property.visibility?.category !== false && property.category && (
          <div className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 bg-[#f4f0ea]/90 backdrop-blur-md px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[7px] sm:text-[10px] font-sans font-medium text-[#B89A5A] uppercase tracking-wider border border-[#e8e4db] max-w-[85%] truncate">
            {property.category}
          </div>
        )}
      </div>

      {/* Content Container */}
      <div className="p-3 sm:p-6 flex-1 flex flex-col justify-between space-y-2 sm:space-y-4 min-w-0">
        <div className="space-y-1 sm:space-y-2 min-w-0">
          {/* Location Line */}
          {property.visibility?.location !== false && (
            <p className="text-[8px] sm:text-[11px] font-sans text-[#888899] font-medium flex items-center gap-1 leading-tight truncate">
              <MapPin className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-[#B89A5A] shrink-0" />
              <span className="truncate">{property.area ? `${property.area}, ${property.region}` : property.region}</span>
            </p>
          )}

          {/* Title */}
          <h3 className="font-sans text-xs sm:text-xl font-semibold text-[#1a1a24] group-hover:text-[#B89A5A] transition-colors leading-snug line-clamp-2">
            {displayName}
          </h3>

          {/* Key Attributes Pills */}
          <div className="pt-0.5 sm:pt-1 flex flex-wrap items-center gap-1 sm:gap-1.5 text-[7px] sm:text-[10px] text-[#66667a] font-sans font-medium">
            {property.visibility?.size !== false && property.size && (
              <span className="bg-[#faf8f5] px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-md border border-[#e8e4db] shrink-0">
                {property.size}
              </span>
            )}
            {property.visibility?.size !== false && property.bhk && (
              <span className="bg-[#faf8f5] px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-md border border-[#e8e4db] shrink-0 text-[#B89A5A]">
                {property.bhk}
              </span>
            )}
            {property.visibility?.reraNumber !== false && property.reraNumber && (
              <span className="bg-[#faf8f5] px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-md border border-[#e8e4db] shrink-0 text-[#B89A5A] hidden sm:inline">
                RERA
              </span>
            )}
          </div>
        </div>

        {/* Footer Row: Price & Action */}
        <div className="pt-2 sm:pt-3 border-t border-[#e8e4db] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 min-w-0 font-sans">
          <div className="min-w-0">
            <span className="block text-[7px] sm:text-[9px] uppercase tracking-wider text-[#888899] font-medium">
              Quoted Price
            </span>
            {property.visibility?.quotedPrice !== false && property.quotedPrice ? (
              <span className="font-sans text-xs sm:text-lg font-semibold text-[#B89A5A] leading-tight block truncate">
                {typeof property.quotedPrice === 'number'
                  ? `₹ ${property.quotedPrice.toLocaleString('en-IN')}`
                  : property.quotedPrice}
              </span>
            ) : (
              <span className="font-sans text-[9px] sm:text-xs italic text-slate-400 block truncate">
                Price on Request
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0 pt-0.5 sm:pt-0">
            {onInterestedClick && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onInterestedClick(property);
                }}
                className="w-full sm:w-auto px-2 py-1 sm:px-3 sm:py-1.5 bg-[#1a1a24] hover:bg-[#B89A5A] text-[#ffffff] rounded-lg sm:rounded-xl text-[8px] sm:text-[10px] font-sans font-medium uppercase tracking-wider transition-colors shadow-sm text-center"
              >
                Interested
              </button>
            )}

            <Link
              href={`/property/${property._id}`}
              onClick={(e) => e.stopPropagation()}
              className="p-1 sm:p-2 rounded-lg sm:rounded-xl bg-[#faf8f5] text-[#1a1a24] hover:bg-[#1a1a24] hover:text-[#ffffff] transition-all border border-[#e8e4db] shrink-0 hidden sm:flex items-center justify-center"
              title="View Property Details"
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
