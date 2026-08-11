'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ShieldCheck,
  PhoneCall,
  Mail,
  MapPin,
  Sparkles,
  Send,
  MessageSquare,
  CheckCircle2,
  Award
} from 'lucide-react';

const InstagramIcon = ({ className = "w-3.5 h-3.5" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Footer() {
  const [quickPhone, setQuickPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleQuickCallback = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickPhone) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setQuickPhone('');
      }, 4000);
    }
  };

  return (
    <footer className="relative bg-[#f4f0ea] text-[#1a1a24] font-sans overflow-hidden border-t border-[#e2ddcf]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-20 pb-12 relative z-10">
        
        {/* TOP EDITORIAL STATEMENT & CALLBACK CONTAINER */}
        <div className="bg-[#ffffff] border border-[#e8e4db] rounded-3xl p-5 sm:p-12 shadow-xl mb-12 sm:mb-16 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#faf8f5] border border-[#B89A5A]/40 text-[#B89A5A] text-[9px] sm:text-[10px] uppercase font-sans font-semibold tracking-[0.18em]">
                <Sparkles className="w-3.5 h-3.5" /> Direct Real Estate Advisory
              </div>
              <h2 className="font-display text-2xl sm:text-5xl font-normal text-[#1a1a24] tracking-tight leading-[1.1]">
                Let&apos;s find <br />
                <span className="text-[#B89A5A] font-normal">your next address.</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#4a4a5a] font-normal max-w-lg leading-relaxed font-sans">
                Vijayawada, Amaravathi, and Chirala’s premier real estate consultancy. Personally vetted listings with zero middleman markup.
              </p>
            </div>

            {/* Callback Box */}
            <div className="lg:col-span-5 bg-[#faf8f5] border border-[#e8e4db] p-5 sm:p-8 rounded-2xl space-y-3 sm:space-y-4">
              <span className="text-[9px] sm:text-[10px] font-sans font-semibold uppercase tracking-[0.18em] text-[#B89A5A] block">
                REQUEST INSTANT CALLBACK
              </span>
              <h3 className="font-display text-base sm:text-lg font-normal text-[#1a1a24]">Speak with an MRV Specialist</h3>
              <p className="text-xs text-[#555566] font-normal leading-relaxed font-sans">
                Leave your mobile number for a prioritized call from our Vijayawada advisory desk.
              </p>

              {submitted ? (
                <div className="p-3 bg-[#B89A5A]/15 border border-[#B89A5A]/40 rounded-xl text-xs text-[#B89A5A] font-semibold flex items-center gap-2 font-sans">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  Request received! Our specialist will call you shortly.
                </div>
              ) : (
                <form onSubmit={handleQuickCallback} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1 font-sans">
                  <input
                    type="tel"
                    required
                    placeholder="Enter mobile number..."
                    value={quickPhone}
                    onChange={(e) => setQuickPhone(e.target.value)}
                    className="flex-1 bg-[#ffffff] border border-[#e8e4db] rounded-xl px-4 py-2.5 text-xs text-[#1a1a24] placeholder-slate-400 focus:outline-none focus:border-[#B89A5A]"
                  />
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-5 py-2.5 bg-[#1a1a24] hover:bg-[#B89A5A] text-[#ffffff] font-semibold rounded-xl text-xs uppercase tracking-wider transition-colors shrink-0 flex items-center justify-center gap-1.5 shadow-md"
                  >
                    <Send className="w-3.5 h-3.5 text-[#B89A5A]" /> Call Me
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* REGIONAL MARKET TILES */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16 font-sans">
          <Link
            href="/vijayawada"
            className="p-5 sm:p-6 rounded-2xl bg-[#ffffff] border border-[#e8e4db] hover:border-[#B89A5A]/60 transition-all shadow-sm hover:shadow-md group flex items-center justify-between"
          >
            <div>
              <span className="text-[9px] sm:text-[10px] font-sans font-semibold uppercase tracking-[0.16em] text-[#888899] block">Primary Zone</span>
              <h4 className="font-display text-base sm:text-lg font-normal text-[#1a1a24] group-hover:text-[#B89A5A] transition-colors mt-0.5">
                Vijayawada Market
              </h4>
              <p className="text-[10px] sm:text-[11px] text-[#555566] mt-1 font-normal">Gollapudi, Kanuru, Tadepalli, West Bypass</p>
            </div>
            <div className="p-2.5 sm:p-3 rounded-full bg-[#faf8f5] text-[#B89A5A] group-hover:bg-[#1a1a24] group-hover:text-[#ffffff] transition-all border border-[#e8e4db] shrink-0">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </Link>

          <Link
            href="/amaravathi"
            className="p-5 sm:p-6 rounded-2xl bg-[#ffffff] border border-[#e8e4db] hover:border-[#B89A5A]/60 transition-all shadow-sm hover:shadow-md group flex items-center justify-between"
          >
            <div>
              <span className="text-[9px] sm:text-[10px] font-sans font-semibold uppercase tracking-[0.16em] text-[#888899] block">Capital Corridor</span>
              <h4 className="font-display text-base sm:text-lg font-normal text-[#1a1a24] group-hover:text-[#B89A5A] transition-colors mt-0.5">
                Amaravathi Capital
              </h4>
              <p className="text-[10px] sm:text-[11px] text-[#555566] mt-1 font-normal">Secretariat Road, Neerukonda, Penumaka</p>
            </div>
            <div className="p-2.5 sm:p-3 rounded-full bg-[#faf8f5] text-[#B89A5A] group-hover:bg-[#1a1a24] group-hover:text-[#ffffff] transition-all border border-[#e8e4db] shrink-0">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </Link>

          <Link
            href="/chirala"
            className="p-5 sm:p-6 rounded-2xl bg-[#ffffff] border border-[#e8e4db] hover:border-[#B89A5A]/60 transition-all shadow-sm hover:shadow-md group flex items-center justify-between"
          >
            <div>
              <span className="text-[9px] sm:text-[10px] font-sans font-semibold uppercase tracking-[0.16em] text-[#888899] block">Coastal Zone</span>
              <h4 className="font-display text-base sm:text-lg font-normal text-[#1a1a24] group-hover:text-[#B89A5A] transition-colors mt-0.5">
                Chirala Beach Zone
              </h4>
              <p className="text-[10px] sm:text-[11px] text-[#555566] mt-1 font-normal">Vodarevu Corridor, Beach Villas, Highway Land</p>
            </div>
            <div className="p-2.5 sm:p-3 rounded-full bg-[#faf8f5] text-[#B89A5A] group-hover:bg-[#1a1a24] group-hover:text-[#ffffff] transition-all border border-[#e8e4db] shrink-0">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </Link>
        </div>

        {/* FOOTER NAVIGATION COLUMNS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 sm:gap-10 text-xs pb-12 sm:pb-16 border-b border-[#e2ddcf]">
          {/* Brand Identity */}
          <div className="space-y-4 md:col-span-1">
            <Link href="/" className="flex items-center gap-3.5 group">
              <img
                src="/mrv-logo-clean.png"
                alt="MRV Official Logo"
                className="h-10 sm:h-12 w-auto object-contain transition-transform group-hover:scale-105"
              />
              <div>
                <span className="font-sans text-sm sm:text-base font-semibold text-[#1a1a24] group-hover:text-[#B89A5A] transition-colors block leading-tight tracking-[0.08em] uppercase">
                  MAHESH REALTY VERSE
                </span>
                <span className="text-[8px] sm:text-[9px] font-sans font-semibold uppercase tracking-[0.18em] text-[#B89A5A] block mt-0.5">
                  Curated Real Estate Advisory
                </span>
              </div>
            </Link>

            <p className="text-[#333344] leading-relaxed font-normal font-sans text-xs">
              Vijayawada, Amaravathi, and Chirala’s premier real estate consultancy. Personally vetted listings with zero middleman markup.
            </p>

            <div className="pt-2 flex flex-wrap gap-2">
              <a
                href="https://wa.me/919700576061?text=Hello%20Mahesh%20Realty%20Verse%2C%20I%20am%20interested%20in%20your%20properties"
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 bg-[#ffffff] hover:bg-[#1a1a24] hover:text-[#ffffff] text-[#1a1a24] rounded-full border border-[#e8e4db] transition-colors text-[11px] font-semibold inline-flex items-center gap-1.5 shadow-sm font-sans"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#B89A5A]" /> WhatsApp Direct
              </a>

              <a
                href="https://www.instagram.com/maheshrealtyverse?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 bg-[#ffffff] hover:bg-[#1a1a24] hover:text-[#ffffff] text-[#1a1a24] rounded-full border border-[#e8e4db] transition-colors text-[11px] font-semibold inline-flex items-center gap-1.5 shadow-sm font-sans"
              >
                <InstagramIcon className="w-3.5 h-3.5 text-[#B89A5A]" /> Instagram
              </a>
            </div>
          </div>

          {/* Key Portfolios */}
          <div className="font-sans">
            <h4 className="font-sans text-xs font-semibold text-[#1a1a24] uppercase tracking-[0.18em] mb-4">
              Markets
            </h4>
            <ul className="space-y-3 font-semibold text-[#222233]">
              <li>
                <Link href="/vijayawada" className="hover:text-[#B89A5A] transition-colors">
                  Vijayawada Listings
                </Link>
              </li>
              <li>
                <Link href="/amaravathi" className="hover:text-[#B89A5A] transition-colors">
                  Amaravathi Capital Core
                </Link>
              </li>
              <li>
                <Link href="/chirala" className="hover:text-[#B89A5A] transition-colors">
                  Chirala Beach Zone
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Services */}
          <div className="font-sans">
            <h4 className="font-sans text-xs font-semibold text-[#1a1a24] uppercase tracking-[0.18em] mb-4">
              Advisory Services
            </h4>
            <ul className="space-y-3 font-semibold text-[#222233]">
              <li>
                <Link href="/enquiry" className="hover:text-[#B89A5A] transition-colors">
                  Custom Property Shortlist
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#B89A5A] transition-colors">
                  Legal &amp; LP Verification
                </Link>
              </li>
              <li>
                <Link href="/about#why-choose-us" className="hover:text-[#B89A5A] transition-colors">
                  Bank Loan Assistance
                </Link>
              </li>
            </ul>
          </div>

          {/* Advisory Desk Office — GEIST HIGH CONTRAST BRAND NUMBERS (SAME LIGHT COLOR SCEME) */}
          <div className="font-sans">
            <h4 className="font-sans text-xs font-semibold text-[#1a1a24] uppercase tracking-[0.18em] mb-4">
              Advisory Desk
            </h4>
            <ul className="space-y-3.5 font-normal text-[#222233]">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#B89A5A] shrink-0" />
                <span className="text-[#1a1a24] font-semibold text-xs sm:text-sm">MG Road, Vijayawada, AP</span>
              </li>

              <li className="flex flex-col gap-2.5 pt-1 font-sans">
                <a
                  href="tel:+919700576061"
                  className="flex items-center gap-2 text-[#1a1a24] hover:text-[#B89A5A] transition-colors group"
                >
                  <PhoneCall className="w-4 h-4 text-[#B89A5A] shrink-0" />
                  <span className="font-sans text-sm sm:text-base font-bold text-[#1a1a24] tracking-wide">+91 97005 76061</span>
                  <span className="text-[9px] font-sans font-semibold uppercase tracking-wider text-[#B89A5A] bg-[#B89A5A]/15 border border-[#B89A5A]/30 px-1.5 py-0.5 rounded">
                    PRIMARY
                  </span>
                </a>

                <a
                  href="tel:+918520944923"
                  className="flex items-center gap-2 text-[#1a1a24] hover:text-[#B89A5A] transition-colors group"
                >
                  <PhoneCall className="w-4 h-4 text-[#B89A5A] shrink-0 opacity-80" />
                  <span className="font-sans text-sm sm:text-base font-bold text-[#1a1a24] tracking-wide">+91 85209 44923</span>
                  <span className="text-[9px] font-sans font-semibold uppercase tracking-wider text-[#66667a] bg-[#e8e4db] px-1.5 py-0.5 rounded">
                    ADVISORY
                  </span>
                </a>
              </li>

              <li className="flex items-center gap-2 pt-1">
                <Mail className="w-4 h-4 text-[#B89A5A] shrink-0" />
                <span className="text-[#1a1a24] font-semibold text-xs sm:text-sm">info@maheshrealtyverse.com</span>
              </li>
              <li className="flex items-center gap-2">
                <InstagramIcon className="w-4 h-4 text-[#B89A5A] shrink-0" />
                <a
                  href="https://www.instagram.com/maheshrealtyverse?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#1a1a24] font-semibold text-xs sm:text-sm hover:text-[#B89A5A] transition-colors"
                >
                  @maheshrealtyverse
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* INFINITE FLOWING MARQUEE BANNER */}
        <div className="py-6 sm:py-8 text-center overflow-hidden opacity-15 select-none pointer-events-none w-full border-t border-b border-[#e2ddcf]/60 my-6">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ repeat: Infinity, duration: 35, ease: 'linear' }}
            className="flex items-center whitespace-nowrap gap-8 sm:gap-12 text-[35px] sm:text-[80px] lg:text-[110px] font-sans font-extrabold text-[#1a1a24] tracking-tight uppercase leading-none"
          >
            <span>MAHESH REALTY VERSE</span>
            <span className="text-[#B89A5A] font-display text-[0.8em]">★</span>
            <span>VIJAYAWADA</span>
            <span className="text-[#B89A5A] font-display text-[0.8em]">★</span>
            <span>AMARAVATHI</span>
            <span className="text-[#B89A5A] font-display text-[0.8em]">★</span>
            <span>CHIRALA</span>
            <span className="text-[#B89A5A] font-display text-[0.8em]">★</span>
            <span>CURATED REAL ESTATE ADVISORY</span>
            <span className="text-[#B89A5A] font-display text-[0.8em]">★</span>

            {/* Duplicate set for seamless infinite loop */}
            <span>MAHESH REALTY VERSE</span>
            <span className="text-[#B89A5A] font-display text-[0.8em]">★</span>
            <span>VIJAYAWADA</span>
            <span className="text-[#B89A5A] font-display text-[0.8em]">★</span>
            <span>AMARAVATHI</span>
            <span className="text-[#B89A5A] font-display text-[0.8em]">★</span>
            <span>CHIRALA</span>
            <span className="text-[#B89A5A] font-display text-[0.8em]">★</span>
            <span>CURATED REAL ESTATE ADVISORY</span>
            <span className="text-[#B89A5A] font-display text-[0.8em]">★</span>
          </motion.div>
        </div>

        {/* BOTTOM COPYRIGHT & CENTERED UXITECH CREDIT */}
        <div className="pt-6 flex flex-col items-center justify-center text-[11px] text-[#66667a] gap-3 font-sans border-t border-[#e2ddcf]/60 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#B89A5A]" />
            <span className="font-semibold text-[#1a1a24]">© {new Date().getFullYear()} Mahesh Realty Verse (MRV). All rights reserved.</span>
          </div>

          <div className="text-[12px] font-sans text-[#4a4a5a]">
            Built by{' '}
            <a
              href="https://uxitech.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#1a1a24] hover:text-[#B89A5A] transition-colors underline underline-offset-4 tracking-wider"
            >
              UXITECH
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-[#66667a] font-sans text-[10px] pt-1">
            <span className="flex items-center gap-1 font-semibold text-[#B89A5A]">
              <Award className="w-3 h-3 text-[#B89A5A]" /> RERA Compliant Advisory
            </span>
            <span>•</span>
            <span className="font-medium">100% Vetted Listings</span>
            <span>•</span>
            <span className="font-medium">Zero Middleman Markup</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
