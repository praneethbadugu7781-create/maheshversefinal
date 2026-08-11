'use client';

import React, { useState, useEffect } from 'react';
import { Save, CheckCircle2, AlertCircle, Plus, Trash2, ShieldCheck } from 'lucide-react';

export default function AdminContentPage() {
  const [content, setContent] = useState<any>({
    aboutStory: '',
    whyChooseUs: [],
    phone: '',
    whatsapp: '',
    email: '',
    address: '',
    socialLinks: {
      facebook: '',
      instagram: '',
      youtube: '',
      whatsapp: '',
    },
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await fetch('/api/admin/content');
        const data = await res.json();
        if (data.success && data.content) {
          setContent(data.content);
        }
      } catch (err) {
        console.error('Error fetching site content', err);
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, []);

  const handleWhyChooseChange = (index: number, field: string, value: string) => {
    const updated = [...content.whyChooseUs];
    updated[index] = { ...updated[index], [field]: value };
    setContent({ ...content, whyChooseUs: updated });
  };

  const handleAddWhyChoose = () => {
    setContent({
      ...content,
      whyChooseUs: [...(content.whyChooseUs || []), { title: 'New Benefit', description: 'Description' }],
    });
  };

  const handleRemoveWhyChoose = (index: number) => {
    const updated = content.whyChooseUs.filter((_: any, i: number) => i !== index);
    setContent({ ...content, whyChooseUs: updated });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    setError('');

    try {
      const res = await fetch('/api/admin/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(content),
      });

      const data = await res.json();
      if (data.success) {
        setMessage('Site content updated successfully!');
      } else {
        setError(data.error || 'Failed to update site content');
      }
    } catch (err: any) {
      setError(err.message || 'Save error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-12 text-center text-xs text-[#66667a] animate-pulse">Loading CMS content...</div>;
  }

  return (
    <div className="space-y-8 font-sans max-w-5xl mx-auto pb-16">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f4f0ea] border border-[#B89B5E]/30 text-[#B89B5E] text-[10px] uppercase font-mono tracking-widest mb-2">
          <ShieldCheck className="w-3.5 h-3.5" /> Content Management
        </div>
        <h1 className="text-2xl sm:text-4xl font-serif font-bold text-[#1a1a24]">Site Content CMS Editor</h1>
        <p className="text-xs sm:text-sm text-[#66667a] mt-1 font-light">
          Edit the public About MRV story, Why Choose MRV business features, social media links, and contact info.
        </p>
      </div>

      {message && (
        <div className="p-4 bg-[#f4f0ea] border border-[#B89B5E]/40 text-[#B89B5E] text-xs rounded-2xl flex items-center gap-2 font-bold">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          {message}
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-600 text-xs rounded-2xl flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* About Story */}
        <div className="bg-[#ffffff] border border-[#e8e4db] p-6 rounded-3xl shadow-sm space-y-4">
          <h3 className="text-sm font-serif font-bold text-[#1a1a24] uppercase tracking-wider">About MRV Journey / Story</h3>
          <textarea
            rows={5}
            value={content.aboutStory}
            onChange={(e) => setContent({ ...content, aboutStory: e.target.value })}
            className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl p-4 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E] leading-relaxed"
          />
        </div>

        {/* Why Choose Us */}
        <div className="bg-[#ffffff] border border-[#e8e4db] p-6 rounded-3xl shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-serif font-bold text-[#1a1a24] uppercase tracking-wider">Why Choose MRV Section</h3>
            <button
              type="button"
              onClick={handleAddWhyChoose}
              className="px-3.5 py-1.5 bg-[#faf8f5] hover:bg-[#1a1a24] hover:text-[#ffffff] text-[#1a1a24] border border-[#e8e4db] font-bold rounded-xl text-xs flex items-center gap-1 transition-colors"
            >
              <Plus className="w-4 h-4 text-[#B89B5E]" /> Add Item
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(content.whyChooseUs || []).map((item: any, idx: number) => (
              <div key={idx} className="p-4 bg-[#faf8f5] border border-[#e8e4db] rounded-2xl space-y-2 relative">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono font-bold text-[#B89B5E] uppercase">Item #{idx + 1}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveWhyChoose(idx)}
                    className="text-[#66667a] hover:text-red-600 p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <input
                  type="text"
                  placeholder="Title"
                  value={item.title}
                  onChange={(e) => handleWhyChooseChange(idx, 'title', e.target.value)}
                  className="w-full bg-[#ffffff] border border-[#e8e4db] rounded-xl px-3 py-1.5 text-xs font-bold text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
                />
                <textarea
                  rows={2}
                  placeholder="Description"
                  value={item.description}
                  onChange={(e) => handleWhyChooseChange(idx, 'description', e.target.value)}
                  className="w-full bg-[#ffffff] border border-[#e8e4db] rounded-xl p-3 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Contact & Social Links */}
        <div className="bg-[#ffffff] border border-[#e8e4db] p-6 rounded-3xl shadow-sm space-y-6">
          <h3 className="text-sm font-serif font-bold text-[#1a1a24] uppercase tracking-wider">Contact &amp; Social Links</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-[#1a1a24] mb-1">Phone Number</label>
              <input
                type="text"
                value={content.phone || ''}
                onChange={(e) => setContent({ ...content, phone: e.target.value })}
                className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl px-3.5 py-2 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1a1a24] mb-1">WhatsApp Number</label>
              <input
                type="text"
                value={content.whatsapp || ''}
                onChange={(e) => setContent({ ...content, whatsapp: e.target.value })}
                className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl px-3.5 py-2 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1a1a24] mb-1">Email Address</label>
              <input
                type="email"
                value={content.email || ''}
                onChange={(e) => setContent({ ...content, email: e.target.value })}
                className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl px-3.5 py-2 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1a1a24] mb-1">Office Address</label>
              <input
                type="text"
                value={content.address || ''}
                onChange={(e) => setContent({ ...content, address: e.target.value })}
                className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl px-3.5 py-2 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#e8e4db] space-y-4">
            <h4 className="text-xs font-mono font-bold text-[#B89B5E] uppercase tracking-wider">Social Media URL Links</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-[#66667a] mb-1">Facebook URL</label>
                <input
                  type="url"
                  value={content.socialLinks?.facebook || ''}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      socialLinks: { ...content.socialLinks, facebook: e.target.value },
                    })
                  }
                  className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl px-3 py-2 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#66667a] mb-1">Instagram URL</label>
                <input
                  type="url"
                  value={content.socialLinks?.instagram || ''}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      socialLinks: { ...content.socialLinks, instagram: e.target.value },
                    })
                  }
                  className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl px-3 py-2 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#66667a] mb-1">YouTube Channel URL</label>
                <input
                  type="url"
                  value={content.socialLinks?.youtube || ''}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      socialLinks: { ...content.socialLinks, youtube: e.target.value },
                    })
                  }
                  className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl px-3 py-2 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
                />
              </div>

              <div>
                <label className="block text-xs text-[#66667a] mb-1">WhatsApp Share Link</label>
                <input
                  type="url"
                  value={content.socialLinks?.whatsapp || ''}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      socialLinks: { ...content.socialLinks, whatsapp: e.target.value },
                    })
                  }
                  className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl px-3 py-2 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89B5E]"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-8 py-3.5 bg-[#1a1a24] hover:bg-[#B89B5E] text-[#ffffff] font-bold rounded-full shadow-md text-xs flex items-center gap-2 uppercase tracking-wider"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving Content...' : 'Save Site Content Changes'}
          </button>
        </div>
      </form>
    </div>
  );
}
