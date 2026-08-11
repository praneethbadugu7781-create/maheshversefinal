'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import {
  ExternalLink,
  Building2,
  ShieldCheck,
  Clock,
  SlidersHorizontal,
  Banknote,
  Users,
  CheckCircle2,
  Award,
  PhoneCall,
  MessageSquare
} from 'lucide-react';
import { SiteContent } from '@/types';
import { motion } from 'framer-motion';

export default function AboutClient() {
  const [content, setContent] = useState<SiteContent | null>(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await fetch('/api/public/site-content');
        const data = await res.json();
        if (data.success) {
          setContent(data.content);
        }
      } catch (err) {
        console.error('Failed loading site content', err);
      }
    };
    fetchContent();
  }, []);

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#1a1a24] flex flex-col font-sans selection:bg-[#B89A5A] selection:text-white">
      <Navbar />

      <main className="flex-1">
        {/* BRANDING HERO WITH BESPOKE BACKGROUND IMAGE & VIGNETTE */}
        <section className="relative h-[440px] sm:h-[520px] w-full overflow-hidden bg-[#09090b] flex flex-col justify-center items-center text-center px-4 sm:px-6 pt-20">
          <div className="absolute inset-0 z-0">
            <img
              src="/mrv-luxury-advisory.jpg"
              alt="Mahesh Realty Verse Brand HQ"
              className="w-full h-full object-cover filter brightness-[0.85] contrast-[1.05] scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#09090b]/85 via-[#09090b]/40 to-[#09090b]/95 opacity-95" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#09090b]/70 via-transparent to-[#09090b]/70" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 max-w-4xl mx-auto space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#09090b]/80 border border-[#B89A5A]/40 text-[#B89A5A] text-[10px] sm:text-[11px] font-sans font-semibold uppercase tracking-[0.18em] backdrop-blur-md">
              <Building2 className="w-3.5 h-3.5 text-[#B89A5A]" /> BRAND VISION &amp; ADVISORY FIRM
            </div>
            <h1 className="font-sans text-3xl sm:text-6xl font-semibold text-white tracking-tight leading-[1.1]">
              Redefining Andhra Pradesh&apos;s <br />
              <span className="text-[#B89A5A] font-semibold">Real Estate Universe.</span>
            </h1>
            <p className="text-xs sm:text-base text-slate-200/90 font-sans font-normal max-w-xl mx-auto leading-relaxed drop-shadow">
              Vijayawada • Amaravathi • Chirala premier real estate consultancy. Built on absolute pricing transparency &amp; zero middleman markup.
            </p>
          </motion.div>
        </section>

        {/* Story Section */}
        <section className="py-16 sm:py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
          <div className="bg-[#ffffff] border border-[#e8e4db] rounded-3xl p-6 sm:p-12 shadow-xl space-y-5">
            <span className="text-[10px] sm:text-[11px] font-sans font-semibold uppercase tracking-[0.18em] text-[#B89A5A] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#B89A5A]" /> OUR FOUNDING MISSION
            </span>
            <h2 className="font-sans text-2xl sm:text-4xl font-semibold text-[#1a1a24]">The MRV Journey</h2>
            <div className="text-[#66667a] text-xs sm:text-base leading-relaxed whitespace-pre-line font-sans font-normal">
              {content?.aboutStory ||
                `Mahesh Realty Verse (MRV) is Vijayawada, Amaravathi, and Chirala's premier real estate consultancy. Founded with a vision to streamline real estate transactions without middleman hassle, MRV acts as your trusted property partner from initial discovery to final possession.`}
            </div>

            <div className="pt-4 grid grid-cols-2 gap-3 sm:gap-4 text-xs font-medium text-[#1a1a24] font-sans border-t border-[#e8e4db]">
              <div className="p-3.5 bg-[#faf8f5] border border-[#e8e4db] rounded-2xl flex items-center gap-2.5 shadow-sm">
                <ShieldCheck className="w-4 h-4 text-[#B89A5A] shrink-0" />
                <span className="text-[11px] sm:text-xs">100% Pre-Vetted Listings</span>
              </div>
              <div className="p-3.5 bg-[#faf8f5] border border-[#e8e4db] rounded-2xl flex items-center gap-2.5 shadow-sm">
                <CheckCircle2 className="w-4 h-4 text-[#B89A5A] shrink-0" />
                <span className="text-[11px] sm:text-xs">Zero Middleman Inflation</span>
              </div>
              <div className="p-3.5 bg-[#faf8f5] border border-[#e8e4db] rounded-2xl flex items-center gap-2.5 shadow-sm">
                <Award className="w-4 h-4 text-[#B89A5A] shrink-0" />
                <span className="text-[11px] sm:text-xs">CRDA &amp; RERA Approved</span>
              </div>
              <div className="p-3.5 bg-[#faf8f5] border border-[#e8e4db] rounded-2xl flex items-center gap-2.5 shadow-sm">
                <Building2 className="w-4 h-4 text-[#B89A5A] shrink-0" />
                <span className="text-[11px] sm:text-xs">Personal Advisory Desk</span>
              </div>
            </div>
          </div>

          {/* Why Choose Us 2-Column Mobile Section */}
          <div id="why-choose-us" className="space-y-8">
            <div className="text-center space-y-2">
              <span className="text-[10px] sm:text-[11px] font-sans font-semibold uppercase tracking-[0.20em] text-[#B89A5A] inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#B89A5A]" /> WHY WORK WITH US
              </span>
              <h2 className="font-sans text-2xl sm:text-4xl font-semibold text-[#1a1a24]">The MRV Standard</h2>
              <p className="text-xs sm:text-sm text-[#66667a] font-sans max-w-lg mx-auto">
                Dedicated regional real estate specialists handling Vijayawada, Amaravathi, and Chirala.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
              {[
                { title: 'No Time Wasted', description: 'We directly match you with verified listings fitting your exact specifications.', icon: Clock },
                { title: 'Multiple Tailored Options', description: 'Instead of pushing a single unit, our consultants present curated portfolios.', icon: SlidersHorizontal },
                { title: 'Transparent Pricing', description: 'Direct pricing guidelines with no secret markups or unexpected fees.', icon: Banknote },
                { title: 'Expert Advisory Team', description: 'Dedicated regional real estate specialists handling Vijayawada, Amaravathi, and Chirala.', icon: Users },
                { title: 'No Hidden Charges', description: 'Complete pricing transparency from legal checks to registration assistance.', icon: ShieldCheck },
                { title: 'End-to-End Support', description: 'Comprehensive assistance from site visits, documentation, bank loan support to final handover.', icon: CheckCircle2 },
              ].map((item, index) => {
                const IconComp = item.icon;
                return (
                  <div key={index} className="p-4 sm:p-6 bg-[#ffffff] border border-[#e8e4db] hover:border-[#B89A5A] rounded-2xl sm:rounded-3xl space-y-2.5 sm:space-y-3 shadow-sm hover:shadow-xl transition-all group">
                    <div className="flex items-center justify-between">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#f5f2eb] border border-[#B89A5A]/30 flex items-center justify-center text-[#B89A5A] group-hover:bg-[#B89A5A] group-hover:text-white transition-colors">
                        <IconComp className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                      <span className="font-display text-xl sm:text-3xl font-normal text-[#B89A5A]">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="font-sans text-xs sm:text-base font-semibold text-[#1a1a24] group-hover:text-[#B89A5A] transition-colors leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-[10px] sm:text-xs text-[#66667a] font-sans font-normal leading-relaxed">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Connect With Desk Section */}
          <div className="bg-[#ffffff] border border-[#e8e4db] rounded-3xl p-6 sm:p-8 text-center space-y-6 shadow-xl">
            <h3 className="font-sans text-xl sm:text-2xl font-semibold text-[#1a1a24]">Connect With Our Advisory Desk</h3>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-semibold font-sans">
              <a
                href="https://wa.me/919700576061?text=Hello%20Mahesh%20Realty%20Verse%2C%20I%20am%20interested%20in%20your%20properties"
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 bg-[#faf8f5] text-[#B89A5A] border border-[#B89A5A]/40 rounded-full hover:border-[#B89A5A] transition-colors flex items-center gap-2 shadow-sm"
              >
                <MessageSquare className="w-4 h-4 text-[#B89A5A]" /> WhatsApp Direct (+91 97005 76061) <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href="tel:+919700576061"
                className="px-5 py-3 bg-[#faf8f5] text-[#1a1a24] border border-[#e8e4db] rounded-full hover:text-[#B89A5A] transition-colors flex items-center gap-2 shadow-sm"
              >
                <PhoneCall className="w-4 h-4 text-[#B89A5A]" /> Call +91 97005 76061
              </a>

              <a
                href="tel:+918520944923"
                className="px-5 py-3 bg-[#faf8f5] text-[#1a1a24] border border-[#e8e4db] rounded-full hover:text-[#B89A5A] transition-colors flex items-center gap-2 shadow-sm"
              >
                <PhoneCall className="w-4 h-4 text-[#B89A5A]" /> Call +91 85209 44923
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
