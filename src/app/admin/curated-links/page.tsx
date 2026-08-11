'use client';

import React, { useState, useEffect } from 'react';
import { Property } from '@/types';
import { Share2, Search, Copy, CheckCircle2, ExternalLink, Sparkles, ShieldCheck } from 'lucide-react';

export default function AdminCuratedLinksPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const [region, setRegion] = useState('');
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');

  const [generatedResult, setGeneratedResult] = useState<{
    uniqueId: string;
    curatedUrl: string;
    whatsappShareUrl: string;
  } | null>(null);

  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams({ published: 'true' });
      if (region) query.set('region', region);
      if (category) query.set('category', category);
      if (search) query.set('search', search);

      const res = await fetch(`/api/admin/properties?${query.toString()}`);
      const data = await res.json();
      if (data.success) {
        setProperties(data.properties || []);
      }
    } catch (err) {
      console.error('Failed fetching properties', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, [region, category]);

  const handleToggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((item) => item !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleGenerateLink = async () => {
    if (selectedIds.length === 0) {
      alert('Please select at least one property to recommend.');
      return;
    }

    setGenerating(true);
    setGeneratedResult(null);

    try {
      const res = await fetch('/api/admin/curated', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ propertyIds: selectedIds }),
      });

      const data = await res.json();
      if (data.success) {
        setGeneratedResult({
          uniqueId: data.uniqueId,
          curatedUrl: data.curatedUrl,
          whatsappShareUrl: data.whatsappShareUrl,
        });
      } else {
        alert(data.error || 'Failed to generate curated link');
      }
    } catch (err: any) {
      alert(err.message || 'Generation error');
    } finally {
      setGenerating(false);
    }
  };

  const handleCopy = () => {
    if (!generatedResult) return;
    navigator.clipboard.writeText(generatedResult.curatedUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 font-sans max-w-6xl mx-auto pb-16">
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f4f0ea] border border-[#B89B5E]/30 text-[#B89B5E] text-[10px] font-bold font-mono uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5" /> Agent Curated Feature
        </div>
        <h1 className="text-2xl sm:text-4xl font-serif font-bold text-[#1a1a24] flex items-center gap-2">
          <Share2 className="w-6 h-6 text-[#B89B5E]" /> Curated WhatsApp Link Generator
        </h1>
        <p className="text-xs sm:text-sm text-[#66667a] mt-1 font-light">
          Select specific properties requested by a customer on phone call, generate a unique link, and send directly via WhatsApp.
        </p>
      </div>

      {/* Generated Result Banner */}
      {generatedResult && (
        <div className="bg-[#ffffff] border-2 border-[#B89B5E] rounded-3xl p-6 shadow-xl space-y-4 animate-fade-in">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[#B89B5E] font-bold text-sm">
              <CheckCircle2 className="w-5 h-5 text-[#B89B5E]" /> Curated WhatsApp Link Generated Successfully!
            </div>
            <span className="font-mono text-xs text-[#66667a]">ID: {generatedResult.uniqueId}</span>
          </div>

          <div className="p-3 bg-[#faf8f5] border border-[#e8e4db] rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="font-mono text-xs text-[#1a1a24] truncate w-full sm:w-auto font-bold">
              {generatedResult.curatedUrl}
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleCopy}
                className="px-3.5 py-2 bg-[#ffffff] hover:bg-[#1a1a24] hover:text-[#ffffff] text-[#1a1a24] text-xs font-bold rounded-xl border border-[#e8e4db] flex items-center gap-1.5 transition-colors"
              >
                <Copy className="w-3.5 h-3.5" />
                {copied ? 'Copied!' : 'Copy Link'}
              </button>
              <a
                href={generatedResult.curatedUrl}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-2 bg-[#ffffff] hover:bg-[#1a1a24] hover:text-[#ffffff] text-[#1a1a24] text-xs font-bold rounded-xl border border-[#e8e4db] flex items-center gap-1.5 transition-colors"
              >
                Preview Page <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <a
              href={generatedResult.whatsappShareUrl}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 bg-[#1a1a24] hover:bg-[#B89B5E] text-[#ffffff] font-bold rounded-2xl shadow-lg transition-all text-xs flex items-center gap-2 uppercase tracking-wider"
            >
              <Share2 className="w-4 h-4" /> Share Directly on WhatsApp
            </a>
          </div>
        </div>
      )}

      {/* Property Selection Filters */}
      <div className="bg-[#ffffff] border border-[#e8e4db] p-5 rounded-3xl shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-[#888899]" />
            <input
              type="text"
              placeholder="Filter by keyword, area, or project code..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && fetchProperties()}
              className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
            />
          </div>

          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="bg-[#faf8f5] border border-[#e8e4db] rounded-xl px-3 py-2.5 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
          >
            <option value="">All Regions</option>
            <option value="Vijayawada">Vijayawada</option>
            <option value="Amaravathi">Amaravathi</option>
            <option value="Chirala">Chirala</option>
          </select>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-[#faf8f5] border border-[#e8e4db] rounded-xl px-3 py-2.5 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
          >
            <option value="">All Categories</option>
            <option value="Apartment">Apartment</option>
            <option value="Villa">Villa</option>
            <option value="Plot">Plot</option>
            <option value="Commercial Space">Commercial Space</option>
          </select>
        </div>

        <div className="flex items-center justify-between border-t border-[#e8e4db] pt-3 text-xs">
          <span className="text-[#66667a] font-semibold">
            Selected <strong className="text-[#B89B5E] font-mono">{selectedIds.length}</strong> properties
          </span>
          <button
            onClick={handleGenerateLink}
            disabled={generating || selectedIds.length === 0}
            className="px-6 py-2.5 bg-[#1a1a24] hover:bg-[#B89B5E] text-[#ffffff] font-bold rounded-xl text-xs shadow-md transition-all flex items-center gap-2 disabled:opacity-50 uppercase tracking-wider"
          >
            <Share2 className="w-4 h-4" />
            {generating ? 'Generating Link...' : 'Generate Curated Link'}
          </button>
        </div>
      </div>

      {/* Property Selection Table */}
      <div className="bg-[#ffffff] border border-[#e8e4db] rounded-3xl overflow-hidden shadow-sm">
        {loading ? (
          <div className="p-12 text-center text-xs text-[#66667a] animate-pulse">Loading property inventory...</div>
        ) : properties.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#faf8f5] text-[#66667a] uppercase tracking-wider text-[10px] border-b border-[#e8e4db] font-mono font-bold">
                <tr>
                  <th className="p-4 w-12 text-center">Select</th>
                  <th className="p-4">Project Code &amp; Name</th>
                  <th className="p-4">Region / Area</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Quoted Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e8e4db]">
                {properties.map((p) => {
                  const isSelected = selectedIds.includes(p._id);
                  return (
                    <tr
                      key={p._id}
                      onClick={() => handleToggleSelect(p._id)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-[#f4f0ea]' : 'hover:bg-[#faf8f5]'
                      }`}
                    >
                      <td className="p-4 text-center">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => {}}
                          className="w-4 h-4 rounded text-[#B89B5E] focus:ring-[#B89B5E] bg-[#ffffff] border-[#e8e4db]"
                        />
                      </td>
                      <td className="p-4">
                        <span className="font-mono font-bold text-[#B89B5E] block">{p.projectCode}</span>
                        <span className="font-bold text-[#1a1a24] block">{p.projectName}</span>
                      </td>
                      <td className="p-4 text-[#1a1a24]">
                        <span className="font-semibold block">{p.region}</span>
                        <span className="text-[11px] text-[#66667a] block">{p.area}</span>
                      </td>
                      <td className="p-4">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#faf8f5] border border-[#e8e4db] text-[#B89B5E] text-[10px] font-mono font-bold">
                          {p.category}
                        </span>
                      </td>
                      <td className="p-4 font-bold text-[#B89B5E]">{p.quotedPrice}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center text-[#888899] text-xs">No properties available for selection.</div>
        )}
      </div>
    </div>
  );
}
