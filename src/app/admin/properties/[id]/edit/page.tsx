'use client';

import React, { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  Upload,
  Plus,
  Trash2,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export default function EditPropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();

  const [formData, setFormData] = useState<any>({
    projectCode: '',
    projectName: '',
    customerName: '',
    region: 'Vijayawada',
    area: '',
    location: '',
    category: 'Apartment',
    size: '',
    bhk: '',
    units: '',
    floors: '',
    quotedPrice: '',
    finalPrice: '',
    loanDetails: '',
    cardRate: '',
    reraNumber: '',
    lpNumber: '',
    lpStatus: 'Approved',
    expectedDeliveryDate: '',
    landShare: '',
    amenities: '',
    nearbyLandmarks: '',
    published: true,
  });

  const [images, setImages] = useState<string[]>([]);
  const [newImageUrl, setNewImageUrl] = useState('');

  const [visibility, setVisibility] = useState({
    projectName: true,
    location: true,
    category: true,
    size: true,
    quotedPrice: true,
    loanDetails: true,
    cardRate: true,
    reraNumber: true,
    lpNumber: true,
    expectedDeliveryDate: true,
    landShare: true,
    amenities: true,
    nearbyLandmarks: true,
    images: true,
  });

  const [areasList, setAreasList] = useState<any[]>([]);
  const [categoriesList, setCategoriesList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const res = await fetch(`/api/admin/properties/${id}`);
        const data = await res.json();
        if (data.success && data.property) {
          const p = data.property;
          setFormData({
            projectCode: p.projectCode || '',
            projectName: p.projectName || '',
            customerName: p.customerName || '',
            region: p.region || 'Vijayawada',
            area: p.area || '',
            location: p.location || '',
            category: p.category || 'Apartment',
            size: p.size || '',
            bhk: p.bhk || '',
            units: p.units || '',
            floors: p.floors || '',
            quotedPrice: p.quotedPrice || '',
            finalPrice: p.finalPrice || '',
            loanDetails: p.loanDetails || '',
            cardRate: p.cardRate || '',
            reraNumber: p.reraNumber || '',
            lpNumber: p.lpNumber || '',
            lpStatus: p.lpStatus || 'Approved',
            expectedDeliveryDate: p.expectedDeliveryDate || '',
            landShare: p.landShare || '',
            amenities: Array.isArray(p.amenities) ? p.amenities.join(', ') : '',
            nearbyLandmarks: Array.isArray(p.nearbyLandmarks) ? p.nearbyLandmarks.join(', ') : '',
            published: p.published ?? true,
          });

          setImages(p.images || []);
          if (p.visibility) setVisibility({ ...visibility, ...p.visibility });
        } else {
          setError(data.error || 'Property not found');
        }
      } catch (err: any) {
        setError(err.message || 'Error loading property');
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

  useEffect(() => {
    const fetchDropdowns = async () => {
      try {
        const areaRes = await fetch(`/api/public/areas?region=${formData.region}`);
        const areaData = await areaRes.json();
        if (areaData.success) {
          setAreasList(areaData.areas || []);
        }

        const catRes = await fetch('/api/public/categories');
        const catData = await catRes.json();
        if (catData.success) {
          setCategoriesList(catData.categories || []);
        }
      } catch (err) {
        console.error('Failed loading dropdowns', err);
      }
    };

    fetchDropdowns();
  }, [formData.region]);

  const toggleVisibilityField = (field: keyof typeof visibility) => {
    setVisibility((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleAddImageUrl = () => {
    if (!newImageUrl.trim()) return;
    if (images.length >= 10) {
      alert('Maximum 10 images allowed per property');
      return;
    }
    setImages([...images, newImageUrl.trim()]);
    setNewImageUrl('');
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (images.length >= 10) {
      alert('Maximum 10 images allowed per property');
      return;
    }

    setUploadingImage(true);
    const body = new FormData();
    body.append('file', file);

    try {
      const res = await fetch('/api/admin/images/upload', { method: 'POST', body });
      const data = await res.json();
      if (data.success && data.url) {
        setImages([...images, data.url]);
      } else {
        alert(data.error || 'Failed to upload image');
      }
    } catch (err: any) {
      alert(err.message || 'Image upload error');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      const payload = {
        ...formData,
        amenities: formData.amenities.split(',').map((s: string) => s.trim()).filter(Boolean),
        nearbyLandmarks: formData.nearbyLandmarks.split(',').map((s: string) => s.trim()).filter(Boolean),
        images,
        visibility,
      };

      const res = await fetch(`/api/admin/properties/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success) {
        router.push('/admin/properties');
      } else {
        setError(data.error || 'Failed to update property');
      }
    } catch (err: any) {
      setError(err.message || 'Update error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-12 text-center text-xs text-[#66667a] animate-pulse">Loading property editor...</div>;
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8 font-sans pb-16">
      <div className="flex items-center justify-between">
        <Link
          href="/admin/properties"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#66667a] hover:text-[#1a1a24] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Properties List
        </Link>
        <span className="text-xs text-[#B89B5E] font-mono font-bold flex items-center gap-1">
          <ShieldCheck className="w-4 h-4" /> Code: {formData.projectCode}
        </span>
      </div>

      <div className="bg-[#ffffff] border border-[#e8e4db] rounded-3xl p-6 sm:p-10 shadow-sm space-y-8">
        <div>
          <h1 className="text-2xl sm:text-4xl font-serif font-bold text-[#1a1a24]">Edit Property: {formData.projectCode}</h1>
          <p className="text-xs text-[#66667a] mt-1 font-light">
            Update details and manage granular public field visibility settings.
          </p>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 text-red-600 text-xs rounded-2xl flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-10">
          {/* CONFIDENTIAL FIELDS */}
          <div className="bg-red-50/50 border border-red-200 p-6 rounded-2xl space-y-4">
            <div className="flex items-center gap-2 text-red-600 font-bold text-xs uppercase font-mono tracking-wider">
              <Lock className="w-4 h-4" /> Confidential Internal Fields (Strictly Never Public)
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-[#1a1a24] mb-1">
                  Customer / Owner Name * <span className="text-red-600 text-[10px] font-mono">(ALWAYS HIDDEN)</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.customerName}
                  onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                  className="w-full bg-[#ffffff] border border-red-200 rounded-xl px-4 py-2.5 text-xs text-[#1a1a24] focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1a1a24] mb-1">
                  Final Negotiation Price * <span className="text-red-600 text-[10px] font-mono">(ALWAYS HIDDEN)</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.finalPrice}
                  onChange={(e) => setFormData({ ...formData, finalPrice: e.target.value })}
                  className="w-full bg-[#ffffff] border border-red-200 rounded-xl px-4 py-2.5 text-xs text-[#1a1a24] focus:outline-none focus:border-red-500"
                />
              </div>
            </div>
          </div>

          {/* BASIC INFO */}
          <div className="space-y-4">
            <h3 className="text-xs font-serif font-bold text-[#1a1a24] uppercase tracking-wider text-[#B89B5E]">
              Basic Property Information &amp; Field Visibility
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-[#faf8f5] border border-[#e8e4db] rounded-2xl space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-[#1a1a24]">Internal Project Name *</label>
                  <button
                    type="button"
                    onClick={() => toggleVisibilityField('projectName')}
                    className={`px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 border ${
                      visibility.projectName ? 'bg-[#f4f0ea] text-[#B89B5E] border-[#B89B5E]/30' : 'bg-amber-50 text-amber-600 border-amber-200'
                    }`}
                  >
                    {visibility.projectName ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                    Public: {visibility.projectName ? 'ON' : 'OFF (Shows Code Only)'}
                  </button>
                </div>
                <input
                  type="text"
                  required
                  value={formData.projectName}
                  onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
                  className="w-full bg-[#ffffff] border border-[#e8e4db] rounded-xl px-3 py-2 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
                />
              </div>

              <div className="p-4 bg-[#faf8f5] border border-[#e8e4db] rounded-2xl space-y-2">
                <label className="text-xs font-semibold text-[#1a1a24] block">Region Zone *</label>
                <select
                  value={formData.region}
                  onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                  className="w-full bg-[#ffffff] border border-[#e8e4db] rounded-xl px-3 py-2 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
                >
                  <option value="Vijayawada">Vijayawada</option>
                  <option value="Amaravathi">Amaravathi</option>
                  <option value="Chirala">Chirala</option>
                </select>
              </div>

              <div className="p-4 bg-[#faf8f5] border border-[#e8e4db] rounded-2xl space-y-2">
                <label className="text-xs font-semibold text-[#1a1a24] block">Area / Locality *</label>
                <select
                  value={formData.area}
                  onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                  className="w-full bg-[#ffffff] border border-[#e8e4db] rounded-xl px-3 py-2 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
                >
                  <option value="">Select Area</option>
                  {areasList.map((a) => (
                    <option key={a._id} value={a.name}>
                      {a.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="p-4 bg-[#faf8f5] border border-[#e8e4db] rounded-2xl space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-[#1a1a24]">Category *</label>
                  <button
                    type="button"
                    onClick={() => toggleVisibilityField('category')}
                    className={`px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 border ${
                      visibility.category ? 'bg-[#f4f0ea] text-[#B89B5E] border-[#B89B5E]/30' : 'bg-amber-50 text-amber-600 border-amber-200'
                    }`}
                  >
                    {visibility.category ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                    Public: {visibility.category ? 'ON' : 'OFF'}
                  </button>
                </div>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full bg-[#ffffff] border border-[#e8e4db] rounded-xl px-3 py-2 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
                >
                  {categoriesList.map((c) => (
                    <option key={c._id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="p-4 bg-[#faf8f5] border border-[#e8e4db] rounded-2xl space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-[#1a1a24]">Location Details &amp; Map Pin *</label>
                <button
                  type="button"
                  onClick={() => toggleVisibilityField('location')}
                  className={`px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 border ${
                    visibility.location ? 'bg-[#f4f0ea] text-[#B89B5E] border-[#B89B5E]/30' : 'bg-amber-50 text-amber-600 border-amber-200'
                  }`}
                >
                  {visibility.location ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                  Public: {visibility.location ? 'ON' : 'OFF'}
                </button>
              </div>
              <input
                type="text"
                required
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full bg-[#ffffff] border border-[#e8e4db] rounded-xl px-3 py-2 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
              />
            </div>
          </div>

          {/* SPECS & PRICING */}
          <div className="space-y-4">
            <h3 className="text-xs font-serif font-bold text-[#1a1a24] uppercase tracking-wider text-[#B89B5E]">
              Specs &amp; Quoted Pricing
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-[#faf8f5] border border-[#e8e4db] rounded-2xl space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-[#1a1a24]">Size / Sq.Ft *</label>
                  <button
                    type="button"
                    onClick={() => toggleVisibilityField('size')}
                    className={`px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 border ${
                      visibility.size ? 'bg-[#f4f0ea] text-[#B89B5E] border-[#B89B5E]/30' : 'bg-amber-50 text-amber-600 border-amber-200'
                    }`}
                  >
                    {visibility.size ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                    Public: {visibility.size ? 'ON' : 'OFF'}
                  </button>
                </div>
                <input
                  type="text"
                  required
                  value={formData.size}
                  onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                  className="w-full bg-[#ffffff] border border-[#e8e4db] rounded-xl px-3 py-2 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
                />
              </div>

              <div className="p-4 bg-[#faf8f5] border border-[#e8e4db] rounded-2xl space-y-2">
                <label className="text-xs font-semibold text-[#1a1a24] block">BHK / Configuration</label>
                <input
                  type="text"
                  value={formData.bhk}
                  onChange={(e) => setFormData({ ...formData, bhk: e.target.value })}
                  className="w-full bg-[#ffffff] border border-[#e8e4db] rounded-xl px-3 py-2 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
                />
              </div>

              <div className="p-4 bg-[#faf8f5] border border-[#e8e4db] rounded-2xl space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-[#1a1a24]">Public Quoted Price *</label>
                  <button
                    type="button"
                    onClick={() => toggleVisibilityField('quotedPrice')}
                    className={`px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 border ${
                      visibility.quotedPrice ? 'bg-[#f4f0ea] text-[#B89B5E] border-[#B89B5E]/30' : 'bg-amber-50 text-amber-600 border-amber-200'
                    }`}
                  >
                    {visibility.quotedPrice ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                    Public: {visibility.quotedPrice ? 'ON' : 'OFF'}
                  </button>
                </div>
                <input
                  type="text"
                  required
                  value={formData.quotedPrice}
                  onChange={(e) => setFormData({ ...formData, quotedPrice: e.target.value })}
                  className="w-full bg-[#ffffff] border border-[#e8e4db] rounded-xl px-3 py-2 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
                />
              </div>

              <div className="p-4 bg-[#faf8f5] border border-[#e8e4db] rounded-2xl space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-[#1a1a24]">Expected Delivery Date</label>
                  <button
                    type="button"
                    onClick={() => toggleVisibilityField('expectedDeliveryDate')}
                    className={`px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 border ${
                      visibility.expectedDeliveryDate ? 'bg-[#f4f0ea] text-[#B89B5E] border-[#B89B5E]/30' : 'bg-amber-50 text-amber-600 border-amber-200'
                    }`}
                  >
                    {visibility.expectedDeliveryDate ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                    Public: {visibility.expectedDeliveryDate ? 'ON' : 'OFF'}
                  </button>
                </div>
                <input
                  type="text"
                  value={formData.expectedDeliveryDate}
                  onChange={(e) => setFormData({ ...formData, expectedDeliveryDate: e.target.value })}
                  className="w-full bg-[#ffffff] border border-[#e8e4db] rounded-xl px-3 py-2 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
                />
              </div>
            </div>
          </div>

          {/* IMAGES */}
          <div className="p-6 bg-[#faf8f5] border border-[#e8e4db] rounded-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xs font-serif font-bold text-[#1a1a24] uppercase tracking-wider text-[#B89B5E]">
                  Property Images (Up to 10)
                </h3>
                <p className="text-[11px] text-[#66667a]">Upload or enter image URLs.</p>
              </div>

              <button
                type="button"
                onClick={() => toggleVisibilityField('images')}
                className={`px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 border ${
                  visibility.images ? 'bg-[#f4f0ea] text-[#B89B5E] border-[#B89B5E]/30' : 'bg-amber-50 text-amber-600 border-amber-200'
                }`}
              >
                {visibility.images ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                Public: {visibility.images ? 'ON' : 'OFF'}
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="url"
                placeholder="https://example.com/image.jpg"
                value={newImageUrl}
                onChange={(e) => setNewImageUrl(e.target.value)}
                className="flex-1 bg-[#ffffff] border border-[#e8e4db] rounded-xl px-3 py-2 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
              />
              <button
                type="button"
                onClick={handleAddImageUrl}
                className="px-4 py-2 bg-[#ffffff] hover:bg-[#1a1a24] hover:text-[#ffffff] text-[#1a1a24] border border-[#e8e4db] font-bold rounded-xl text-xs flex items-center gap-1 shrink-0 transition-colors"
              >
                <Plus className="w-4 h-4 text-[#B89B5E]" /> Add URL
              </button>
              <label className="px-4 py-2 bg-[#f4f0ea] text-[#B89B5E] border border-[#B89B5E]/30 hover:bg-[#1a1a24] hover:text-[#ffffff] font-bold rounded-xl text-xs flex items-center gap-1 cursor-pointer shrink-0 transition-colors">
                <Upload className="w-4 h-4" />
                {uploadingImage ? 'Uploading...' : 'Upload File'}
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </label>
            </div>

            {images.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3 pt-2">
                {images.map((url, idx) => (
                  <div key={idx} className="relative group h-24 rounded-xl overflow-hidden bg-[#ffffff] border border-[#e8e4db]">
                    <img src={url} alt="" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setImages(images.filter((_, i) => i !== idx))}
                      className="absolute top-1 right-1 p-1 bg-red-600 text-[#ffffff] rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-4 flex items-center justify-end gap-4">
            <Link
              href="/admin/properties"
              className="px-6 py-3 bg-[#faf8f5] border border-[#e8e4db] text-[#1a1a24] font-bold rounded-xl text-xs"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="px-8 py-3 bg-[#1a1a24] hover:bg-[#B89B5E] text-[#ffffff] font-bold rounded-full shadow-md text-xs flex items-center gap-2 uppercase tracking-wider"
            >
              <CheckCircle2 className="w-4 h-4 text-[#B89B5E]" />
              {saving ? 'Updating...' : 'Update Property Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
