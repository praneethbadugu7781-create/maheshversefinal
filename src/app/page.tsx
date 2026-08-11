'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import PropertyCard from '@/components/public/PropertyCard';
import InterestedModal from '@/components/public/InterestedModal';
import { PublicProperty } from '@/types';
import {
  Search,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  SlidersHorizontal,
  Award,
  Building2,
  Clock,
  Banknote,
  Users
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';

const HERO_SCENES = [
  {
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&auto=format&fit=crop&q=90',
  },
  {
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&auto=format&fit=crop&q=90',
  },
  {
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&auto=format&fit=crop&q=90',
  },
];

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);

  // Multi-scene carousel state
  const [currentScene, setCurrentScene] = useState(0);

  // Desktop mouse parallax coordinates
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Property search state
  const [regionSearch, setRegionSearch] = useState('');
  const [categorySearch, setCategorySearch] = useState('');
  const [featuredProperties, setFeaturedProperties] = useState<PublicProperty[]>([]);
  const [selectedProperty, setSelectedProperty] = useState<PublicProperty | null>(null);
  const [isInterestedOpen, setIsInterestedOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Scroll animations for cinematic hero-to-content transition
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Rotate hero scenes every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentScene((prev) => (prev + 1) % HERO_SCENES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  // Fetch properties
  useEffect(() => {
    const loadData = async () => {
      try {
        await fetch('/api/seed');
        const res = await fetch('/api/public/properties');
        const data = await res.json();
        if (data.success) {
          setFeaturedProperties(data.properties || []);
        }
      } catch (err) {
        console.error('Failed loading properties', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // Mouse parallax handler
  const handleMouseMove = (e: React.MouseEvent) => {
    if (window.innerWidth < 1024) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 12; // max 6px shift
    const y = (clientY / innerHeight - 0.5) * 12;
    setMousePos({ x, y });
  };

  const handleInterestedClick = (property: PublicProperty) => {
    setSelectedProperty(property);
    setIsInterestedOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#1a1a24] flex flex-col font-sans selection:bg-[#B89A5A] selection:text-[#ffffff]">
      <Navbar />

      {/* 1. TRUE 100vh / 100svh CINEMATIC HERO VIEWPORT */}
      <section
        ref={heroRef}
        onMouseMove={handleMouseMove}
        className="relative h-[100svh] min-h-[100svh] w-full overflow-hidden bg-[#09090b] flex flex-col justify-between pt-28 pb-8"
      >
        {/* MULTI-SCENE ARCHITECTURAL IMAGE CANVAS WITH KEN BURNS & PARALLAX */}
        <motion.div style={{ scale: heroScale }} className="absolute inset-0 z-0 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScene}
              initial={{ opacity: 0, scale: 1 }}
              animate={{
                opacity: 1,
                scale: 1.07,
                x: mousePos.x,
                y: mousePos.y,
              }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1.5, ease: 'easeInOut' },
                scale: { duration: 16, ease: 'linear', repeat: Infinity, repeatType: 'reverse' },
                x: { duration: 0.3, ease: 'easeOut' },
                y: { duration: 0.3, ease: 'easeOut' },
              }}
              className="absolute inset-0 w-full h-full"
            >
              <img
                src={HERO_SCENES[currentScene].image}
                alt="Luxury Architecture"
                className="w-full h-full object-cover filter brightness-[0.95] contrast-[1.05]"
              />
            </motion.div>
          </AnimatePresence>

          {/* ELEGANT GRADIENT VIGNETTE FOR TOP TRANSPARENT NAVBAR & TEXT CONTRAST */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#09090b]/80 via-[#09090b]/25 to-[#09090b]/85 opacity-95" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09090b]/60 via-transparent to-[#09090b]/60" />

          {/* NATURAL SUNLIGHT MOVEMENT ANIMATION OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#B89A5A]/10 to-transparent mix-blend-soft-light animate-pulse duration-10000 pointer-events-none" />

          {/* FILM GRAIN TEXTURE */}
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        </motion.div>

        {/* HERO CENTRAL EDITORIAL TYPOGRAPHY SEQUENCE (MAX 1150px WIDE CONTAINER) */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 max-w-[1150px] mx-auto w-full px-6 sm:px-8 text-center my-auto pt-2"
        >
          {/* Architectural Project Label in Geist Font */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#09090b]/80 border border-[#B89A5A]/35 text-[#B89A5A] text-[10px] sm:text-[11px] font-sans font-medium uppercase tracking-[0.12em] mb-7 backdrop-blur-md shadow-sm"
          >
            <span className="w-1 h-1 rounded-full bg-[#B89A5A]" />
            CURATED REAL ESTATE ADVISORY
            <span className="w-1 h-1 rounded-full bg-[#B89A5A]" />
          </motion.div>

          {/* Main Headline: Both lines in Prata Didone Display Serif, with 'home' highlighted in Champagne */}
          <div className="overflow-hidden">
            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-display leading-[1.1] max-w-4xl mx-auto drop-shadow-xl text-center"
            >
              <span className="block font-normal text-white text-[clamp(2.5rem,4.6vw,4.8rem)] mb-1 sm:mb-2">
                Find a place
              </span>
              <span className="block font-normal text-white text-[clamp(2.4rem,4.4vw,4.6rem)]">
                worth coming <span className="text-[#B89A5A]">home</span> to.
              </span>
            </motion.h1>
          </div>

          {/* Subtitle in Geist Regular */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-sm sm:text-base text-slate-200/90 max-w-lg mx-auto font-sans font-normal leading-relaxed drop-shadow"
          >
            Handpicked, verified properties across Vijayawada, Amaravathi &amp; Chirala. Transparent advisory with zero middleman hassle.
          </motion.p>

          {/* CTAs with Geist Medium Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 font-sans"
          >
            <Link
              href="/vijayawada"
              className="group px-8 py-3.5 bg-[#09090b]/90 hover:bg-[#B89A5A] text-white font-medium text-[11px] uppercase tracking-[0.14em] rounded-full transition-all shadow-2xl border border-[#B89A5A]/40 hover:border-[#B89A5A] flex items-center gap-2 backdrop-blur-md"
            >
              EXPLORE PROPERTIES
              <ArrowRight className="w-3.5 h-3.5 text-[#B89A5A] group-hover:text-white group-hover:translate-x-1 transition-transform duration-300" />
            </Link>

            <Link
              href="/enquiry"
              className="px-8 py-3.5 bg-white/90 hover:bg-white text-[#1a1a24] font-medium text-[11px] uppercase tracking-[0.14em] rounded-full backdrop-blur-md transition-all shadow-lg border border-white/20"
            >
              TALK TO OUR EXPERTS
            </Link>
          </motion.div>
        </motion.div>

        {/* BOTTOM MINIMALIST SCROLL INDICATOR */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="relative z-10 flex flex-col items-center gap-2 text-[9px] font-sans font-medium tracking-[0.20em] text-white/60 uppercase"
        >
          <span>SCROLL TO EXPLORE</span>
          <div className="w-[1px] h-6 bg-gradient-to-b from-[#B89A5A] to-transparent animate-pulse" />
        </motion.div>
      </section>

      {/* 2. PROPERTY DISCOVERY / SEARCH SECTION */}
      <section className="relative z-20 py-16 sm:py-20 bg-[#faf8f5] border-b border-[#e8e4db] font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#ffffff] border border-[#e8e4db] p-6 sm:p-10 rounded-3xl shadow-sm"
          >
            <div className="text-[10px] uppercase font-sans font-medium tracking-[0.14em] text-[#B89A5A] mb-4 flex items-center gap-2">
              <SlidersHorizontal className="w-3.5 h-3.5" /> WHAT ARE YOU LOOKING FOR?
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[10px] uppercase font-sans font-medium tracking-[0.12em] text-[#66667a] mb-1.5">
                  Location Zone
                </label>
                <select
                  value={regionSearch}
                  onChange={(e) => setRegionSearch(e.target.value)}
                  className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl px-4 py-3 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89A5A] transition-colors font-sans"
                >
                  <option value="">All Regions (Vijayawada, Amaravathi, Chirala)</option>
                  <option value="Vijayawada">Vijayawada Market</option>
                  <option value="Amaravathi">Amaravathi Capital Core</option>
                  <option value="Chirala">Chirala Coastal Zone</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-sans font-medium tracking-[0.12em] text-[#66667a] mb-1.5">
                  Property Type
                </label>
                <select
                  value={categorySearch}
                  onChange={(e) => setCategorySearch(e.target.value)}
                  className="w-full bg-[#faf8f5] border border-[#e8e4db] rounded-xl px-4 py-3 text-xs text-[#1a1a24] focus:outline-none focus:border-[#B89A5A] transition-colors font-sans"
                >
                  <option value="">All Categories (Villas, Apartments, Plots)</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Villa">Villa</option>
                  <option value="Plot">Plot</option>
                  <option value="Commercial Space">Commercial Space</option>
                </select>
              </div>

              <div className="flex items-end font-sans">
                <Link
                  href={`/vijayawada?${new URLSearchParams({
                    ...(regionSearch && { region: regionSearch }),
                    ...(categorySearch && { category: categorySearch }),
                  }).toString()}`}
                  className="w-full py-3.5 bg-[#1a1a24] hover:bg-[#B89A5A] text-[#ffffff] font-medium text-[11px] uppercase tracking-[0.14em] rounded-xl transition-all text-center flex items-center justify-center gap-2 shadow-md"
                >
                  <Search className="w-4 h-4 text-[#B89A5A]" /> Search Properties
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. ABOUT MAHESH REALTY VERSE (GEIST SANS TYPOGRAPHY & CLEAN PRISTINE LUXURY VILLA) */}
      <section className="py-24 bg-[#faf8f5] border-t border-[#e8e4db]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[10px] sm:text-[11px] font-sans font-semibold uppercase tracking-[0.18em] text-[#B89A5A] flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#B89A5A]" /> ABOUT MAHESH REALTY VERSE
              </span>
              <h2 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#1a1a24] tracking-tight leading-[1.1]">
                Redefining Andhra Pradesh&apos;s <br />
                <span className="text-[#B89A5A] font-semibold">Real Estate Universe.</span>
              </h2>
              <p className="text-[#66667a] text-sm sm:text-base leading-relaxed font-sans font-normal">
                Mahesh Realty Verse (MRV) is an elite real estate advisory firm dedicated to Vijayawada, Amaravathi Capital Core, and Chirala Coastal Zone. Built on absolute pricing transparency, curated portfolio management, and zero broker markups, MRV guides buyers, investors, and families directly to their ideal property.
              </p>

              <div className="pt-2 grid grid-cols-2 gap-3 sm:gap-4 text-xs font-medium text-[#1a1a24] font-sans">
                <div className="p-3.5 sm:p-4 bg-[#ffffff] border border-[#e8e4db] rounded-2xl flex items-center gap-2.5 sm:gap-3 shadow-sm">
                  <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[#B89A5A] shrink-0" />
                  <span className="text-[11px] sm:text-xs">100% Pre-Vetted Listings</span>
                </div>
                <div className="p-3.5 sm:p-4 bg-[#ffffff] border border-[#e8e4db] rounded-2xl flex items-center gap-2.5 sm:gap-3 shadow-sm">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#B89A5A] shrink-0" />
                  <span className="text-[11px] sm:text-xs">Zero Middleman Inflation</span>
                </div>
                <div className="p-3.5 sm:p-4 bg-[#ffffff] border border-[#e8e4db] rounded-2xl flex items-center gap-2.5 sm:gap-3 shadow-sm">
                  <Award className="w-4 h-4 sm:w-5 sm:h-5 text-[#B89A5A] shrink-0" />
                  <span className="text-[11px] sm:text-xs">CRDA &amp; RERA Approved</span>
                </div>
                <div className="p-3.5 sm:p-4 bg-[#ffffff] border border-[#e8e4db] rounded-2xl flex items-center gap-2.5 sm:gap-3 shadow-sm">
                  <Building2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#B89A5A] shrink-0" />
                  <span className="text-[11px] sm:text-xs">Personal Advisory Desk</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-[#ffffff] border border-[#e8e4db] shadow-2xl relative">
                <img
                  src="/mrv-luxury-advisory.jpg"
                  alt="Mahesh Realty Verse Pristine Luxury Property Advisory Headquarters"
                  className="w-full h-full object-cover filter contrast-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a24]/85 via-transparent to-transparent opacity-90" />
                <div className="absolute bottom-8 left-8 right-8 p-6 bg-[#ffffff]/95 border border-[#e8e4db] rounded-2xl backdrop-blur-md shadow-2xl space-y-2">
                  <span className="text-[10px] font-sans font-semibold uppercase tracking-[0.16em] text-[#B89A5A] block">
                    BESPOKE PROPERTY ADVISORY HQ
                  </span>
                  <p className="font-sans text-base sm:text-lg text-[#1a1a24] font-semibold leading-snug">
                    Direct Property Advisory across Vijayawada, Amaravathi &amp; Chirala.
                  </p>
                  <div className="pt-2 flex items-center justify-between text-[11px] font-sans font-medium text-[#66667a] border-t border-[#e8e4db]">
                    <span>₹ 500Cr+ Portfolio Value</span>
                    <span className="text-[#B89A5A] font-semibold">100% Verified</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. REGION MARKET CARDS SECTION — 2 COLUMNS ON MOBILE */}
      <section className="py-16 sm:py-24 bg-[#f4f0ea] border-t border-b border-[#e8e4db]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-16">
            <div>
              <span className="text-[10px] sm:text-[11px] font-sans font-medium uppercase tracking-[0.14em] text-[#B89A5A]">
                REGIONAL PORTFOLIOS
              </span>
              <h2 className="font-display text-2xl sm:text-5xl font-normal text-[#1a1a24] mt-1 sm:mt-2">
                Explore Our Markets
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#66667a] max-w-sm mt-2 md:mt-0 font-sans font-normal">
              Select a market region to explore handpicked luxury villas, apartments, and prime investment plots.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
            {/* Vijayawada */}
            <Link
              href="/vijayawada"
              className="group relative h-64 sm:h-[420px] rounded-2xl sm:rounded-3xl overflow-hidden border border-[#e8e4db] hover:border-[#B89A5A]/60 transition-all duration-500 shadow-lg flex flex-col justify-end p-4 sm:p-8"
            >
              <img
                src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&fit=crop&q=80"
                alt="Vijayawada Market"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a24] via-[#1a1a24]/50 to-transparent opacity-90" />

              <div className="relative z-10">
                <span className="text-[8px] sm:text-[10px] font-sans font-medium uppercase tracking-[0.14em] text-[#B89A5A] block mb-0.5 sm:mb-1">
                  Primary Market
                </span>
                <h3 className="font-display text-lg sm:text-3xl font-normal text-white group-hover:text-[#B89A5A] transition-colors leading-tight">
                  VIJAYAWADA
                </h3>
                <p className="hidden sm:block text-xs text-slate-300 mt-2 font-sans font-normal line-clamp-2">
                  Gollapudi, Kanuru, Tadepalli, Mangalagiri, West Bypass, Ramavarapadu &amp; Gannavaram.
                </p>
                <div className="mt-2 sm:mt-4 inline-flex items-center gap-1 sm:gap-2 text-[9px] sm:text-[11px] font-sans font-medium uppercase tracking-[0.12em] text-[#B89A5A]">
                  Explore <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>

            {/* Amaravathi */}
            <Link
              href="/amaravathi"
              className="group relative h-64 sm:h-[420px] rounded-2xl sm:rounded-3xl overflow-hidden border border-[#e8e4db] hover:border-[#B89A5A]/60 transition-all duration-500 shadow-lg flex flex-col justify-end p-4 sm:p-8"
            >
              <img
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&auto=format&fit=crop&q=80"
                alt="Amaravathi Capital Core"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a24] via-[#1a1a24]/50 to-transparent opacity-90" />

              <div className="relative z-10">
                <span className="text-[8px] sm:text-[10px] font-sans font-medium uppercase tracking-[0.14em] text-[#B89A5A] block mb-0.5 sm:mb-1">
                  Capital Corridor
                </span>
                <h3 className="font-display text-lg sm:text-3xl font-normal text-white group-hover:text-[#B89A5A] transition-colors leading-tight">
                  AMARAVATHI
                </h3>
                <p className="hidden sm:block text-xs text-slate-300 mt-2 font-sans font-normal line-clamp-2">
                  Secretariat Road, Capital City Core, Neerukonda &amp; Penumaka investment plots.
                </p>
                <div className="mt-2 sm:mt-4 inline-flex items-center gap-1 sm:gap-2 text-[9px] sm:text-[11px] font-sans font-medium uppercase tracking-[0.12em] text-[#B89A5A]">
                  Explore <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>

            {/* Chirala */}
            <Link
              href="/chirala"
              className="group relative h-64 sm:h-[420px] rounded-2xl sm:rounded-3xl overflow-hidden border border-[#e8e4db] hover:border-[#B89A5A]/60 transition-all duration-500 shadow-lg flex flex-col justify-end p-4 sm:p-8 col-span-2 lg:col-span-1"
            >
              <img
                src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop&q=80"
                alt="Chirala Beach Zone"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a24] via-[#1a1a24]/50 to-transparent opacity-90" />

              <div className="relative z-10">
                <span className="text-[8px] sm:text-[10px] font-sans font-medium uppercase tracking-[0.14em] text-[#B89A5A] block mb-0.5 sm:mb-1">
                  Coastal Hub
                </span>
                <h3 className="font-display text-lg sm:text-3xl font-normal text-white group-hover:text-[#B89A5A] transition-colors leading-tight">
                  CHIRALA
                </h3>
                <p className="hidden sm:block text-xs text-slate-300 mt-2 font-sans font-normal line-clamp-2">
                  Vodarevu Beach Corridor, coastal resort villas, and highway commercial land.
                </p>
                <div className="mt-2 sm:mt-4 inline-flex items-center gap-1 sm:gap-2 text-[9px] sm:text-[11px] font-sans font-medium uppercase tracking-[0.12em] text-[#B89A5A]">
                  Explore <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. SELECTED PROPERTIES SHOWCASE — 2 COLUMNS ON MOBILE */}
      <section className="py-16 sm:py-24 bg-[#faf8f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14">
            <div>
              <span className="text-[10px] sm:text-[11px] font-sans font-medium uppercase tracking-[0.14em] text-[#B89A5A]">
                CURATED LISTINGS
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-normal text-[#1a1a24] mt-1 sm:mt-2">
                Selected Properties
              </h2>
            </div>
            <Link
              href="/vijayawada"
              className="text-xs font-sans font-medium uppercase tracking-[0.12em] text-[#B89A5A] hover:text-[#7d591e] inline-flex items-center gap-1.5 mt-3 md:mt-0"
            >
              Browse Complete Catalog <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-64 sm:h-96 rounded-2xl sm:rounded-3xl bg-[#f4f0ea] animate-pulse" />
              ))}
            </div>
          ) : featuredProperties.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
              {featuredProperties.slice(0, 6).map((property) => (
                <PropertyCard
                  key={property._id}
                  property={property}
                  onInterestedClick={handleInterestedClick}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-[#66667a] text-xs font-sans">No active properties available.</div>
          )}
        </div>
      </section>

      {/* 6. WHY CHOOSE MRV — ORIGINAL LIGHT PALETTE WITH REFINED BESPOKE CARD DESIGN */}
      <section className="py-16 sm:py-24 bg-[#faf8f5] text-[#1a1a24] border-t border-b border-[#e8e4db] font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-2 sm:space-y-3">
            <span className="text-[10px] sm:text-[11px] font-sans font-semibold uppercase tracking-[0.20em] text-[#B89A5A] inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#B89A5A]" /> CLIENT VALUE PROPOSITION
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-normal text-[#1a1a24]">
              Why Work With MRV?
            </h2>
            <p className="text-xs sm:text-sm text-[#66667a] font-sans font-normal max-w-lg mx-auto leading-relaxed">
              We stand apart from regular listing aggregators through our dedicated end-to-end property advisory service.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
            {[
              {
                num: '01',
                title: 'No Time Wasted',
                desc: 'Pre-vetted verified listings matched directly to your budget and location constraints.',
                icon: Clock,
              },
              {
                num: '02',
                title: 'Multiple Tailored Options',
                desc: 'Instead of pushing single developer units, our consultants present curated portfolios.',
                icon: SlidersHorizontal,
              },
              {
                num: '03',
                title: 'Better & Transparent Pricing',
                desc: 'Direct pricing guidelines with zero secret markups or unexpected middleman commissions.',
                icon: Banknote,
              },
              {
                num: '04',
                title: 'Expert Advisory Team',
                desc: 'Dedicated regional specialists handling Vijayawada, Amaravathi, and Chirala markets.',
                icon: Users,
              },
              {
                num: '05',
                title: 'No Hidden Charges',
                desc: 'Complete pricing transparency from initial site visit to legal verification.',
                icon: ShieldCheck,
              },
              {
                num: '06',
                title: 'End-to-End Support',
                desc: 'Full assistance from site visits, documentation, bank loan support to final handover.',
                icon: CheckCircle2,
              },
            ].map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={idx}
                  className="group p-4 sm:p-8 bg-[#ffffff] border border-[#e8e4db] hover:border-[#B89A5A] rounded-2xl sm:rounded-3xl space-y-3 sm:space-y-4 transition-all duration-500 shadow-sm hover:shadow-xl relative overflow-hidden"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#f5f2eb] border border-[#B89A5A]/30 flex items-center justify-center text-[#B89A5A] group-hover:bg-[#B89A5A] group-hover:text-white transition-all duration-500">
                      <IconComponent className="w-4 h-4 sm:w-6 sm:h-6" />
                    </div>
                    <span className="font-display text-2xl sm:text-4xl font-normal text-[#B89A5A]">
                      {item.num}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-sans text-sm sm:text-xl font-semibold text-[#1a1a24] group-hover:text-[#B89A5A] transition-colors leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-[10px] sm:text-xs text-[#66667a] leading-relaxed font-sans font-normal mt-1.5">
                      {item.desc}
                    </p>
                  </div>

                  <div className="w-6 sm:w-10 h-[2px] bg-[#B89A5A]/30 group-hover:w-full group-hover:bg-[#B89A5A] transition-all duration-500 rounded-full mt-2" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. ENQUIRY CALLOUT BANNER */}
      <section className="py-16 sm:py-24 bg-[#faf8f5] text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8 relative z-10">
          <h2 className="font-display text-3xl sm:text-6xl font-normal text-[#1a1a24]">
            Looking for something specific?
          </h2>
          <p className="text-xs sm:text-sm text-[#66667a] font-sans font-normal max-w-lg mx-auto">
            Submit your location, preferred category, and budget requirements. Our team will prepare a custom shortlist for you.
          </p>
          <div className="font-sans">
            <Link
              href="/enquiry"
              className="px-8 sm:px-9 py-3.5 sm:py-4 bg-[#1a1a24] hover:bg-[#B89A5A] text-[#ffffff] font-medium text-[11px] uppercase tracking-[0.14em] rounded-full transition-all shadow-xl inline-flex items-center gap-2"
            >
              Submit Property Requirement
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      {/* Interested Modal */}
      <InterestedModal
        property={selectedProperty}
        isOpen={isInterestedOpen}
        onClose={() => setIsInterestedOpen(false)}
      />
    </div>
  );
}
