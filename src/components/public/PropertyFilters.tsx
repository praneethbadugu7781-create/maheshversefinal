'use client';

import React, { useState, useEffect } from 'react';
import { Search, Filter, X, SlidersHorizontal } from 'lucide-react';

interface PropertyFiltersProps {
  region?: string;
  onFilterChange: (filters: {
    search: string;
    area: string;
    category: string;
    minPrice: string;
    maxPrice: string;
  }) => void;
}

export default function PropertyFilters({ region, onFilterChange }: PropertyFiltersProps) {
  const [search, setSearch] = useState('');
  const [area, setArea] = useState('');
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const [availableAreas, setAvailableAreas] = useState<any[]>([]);
  const [availableCategories, setAvailableCategories] = useState<any[]>([]);

  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const areaUrl = region ? `/api/public/areas?region=${region}` : `/api/public/areas`;
        const resArea = await fetch(areaUrl);
        const dataArea = await resArea.json();
        if (dataArea.success) {
          setAvailableAreas(dataArea.areas || []);
        }

        const resCat = await fetch('/api/public/categories');
        const dataCat = await resCat.json();
        if (dataCat.success) {
          setAvailableCategories(dataCat.categories || []);
        }
      } catch (err) {
        console.error('Failed loading filter metadata', err);
      }
    };

    fetchMetadata();
  }, [region]);

  const handleApply = () => {
    onFilterChange({ search, area, category, minPrice, maxPrice });
  };

  const handleReset = () => {
    setSearch('');
    setArea('');
    setCategory('');
    setMinPrice('');
    setMaxPrice('');
    onFilterChange({ search: '', area: '', category: '', minPrice: '', maxPrice: '' });
  };

  return (
    <div className="bg-[#ffffff] border border-[#e8e4db] rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-xl mb-8 sm:mb-12 font-sans">
      <div className="text-xs uppercase font-sans font-semibold tracking-wider text-[#B89A5A] mb-3 sm:mb-4 flex items-center gap-2">
        <SlidersHorizontal className="w-4 h-4" /> Filter Properties
      </div>

      {/* 2-COLUMN GRID ON MOBILE */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 font-sans">
        {/* Search Input — Full Width on Mobile (col-span-2) */}
        <div className="col-span-2 lg:col-span-2 relative">
          <label className="block text-[9px] sm:text-[10px] uppercase font-semibold tracking-wider text-[#66667a] mb-1">
            Search Keyword / Project Code
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 sm:top-3 w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#888899]" />
            <input
              type="text"
              placeholder="Area, Category, Amenities or Code..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl pl-9 pr-3 py-2 sm:py-2.5 text-xs text-[#1a1a24] placeholder-[#888899] focus:outline-none focus:border-[#B89A5A] transition-colors"
            />
          </div>
        </div>

        {/* Dynamic Area Selector — Column 1 on Mobile */}
        <div className="col-span-1">
          <label className="block text-[9px] sm:text-[10px] uppercase font-semibold tracking-wider text-[#66667a] mb-1">
            Area / Locality
          </label>
          <select
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl px-2.5 py-2 sm:py-2.5 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89A5A] transition-colors"
          >
            <option value="">All Localities</option>
            {availableAreas.map((a) => (
              <option key={a._id} value={a.name}>
                {a.name}
              </option>
            ))}
          </select>
        </div>

        {/* Category Selector — Column 2 on Mobile */}
        <div className="col-span-1">
          <label className="block text-[9px] sm:text-[10px] uppercase font-semibold tracking-wider text-[#66667a] mb-1">
            Property Type
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl px-2.5 py-2 sm:py-2.5 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89A5A] transition-colors"
          >
            <option value="">All Categories</option>
            {availableCategories.map((c) => (
              <option key={c._id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {/* Action Buttons — Full Width on Mobile (col-span-2) */}
        <div className="col-span-2 lg:col-span-1 flex items-end gap-2">
          <button
            onClick={handleApply}
            className="flex-1 py-2 sm:py-2.5 bg-[#1a1a24] hover:bg-[#B89A5A] text-[#ffffff] font-semibold rounded-xl text-xs uppercase tracking-wider transition-all shadow-sm flex items-center justify-center gap-1.5"
          >
            <Filter className="w-3.5 h-3.5 text-[#B89A5A]" />
            Apply Filter
          </button>
          <button
            onClick={handleReset}
            className="p-2 sm:p-2.5 bg-[#faf8f5] hover:bg-[#e8e4db] text-[#1a1a24] rounded-xl transition-colors border border-[#e8e4db]"
            title="Reset Filters"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
