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

export default function HomePageClient() {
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

  // Rotate carousel every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentScene((prev) => (prev + 1) % HERO_SCENES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  // Fetch initial featured properties from MongoDB
  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await fetch('/api/public/properties?limit=6');
        const data = await res.json();
        if (data.success) {
          setFeaturedProperties(data.properties || []);
        }
      } catch (err) {
        console.error('Failed to load featured properties', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (typeof window === 'undefined') return;
    const { clientX, clientY } = e;
    const x = (clientX / window.innerWidth - 0.5) * 20;
    const y = (clientY / window.innerHeight - 0.5) * 20;
    setMousePos({ x, y });
  };

  const handleInterestedClick = (property: PublicProperty) => {
    setSelectedProperty(property);
    setIsInterestedOpen(true);
  };

  const executeSearch = () => {
    if (regionSearch) {
      window.location.href = `/${regionSearch.toLowerCase()}`;
    } else {
      window.location.href = '/vijayawada';
    }
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="min-h-screen bg-[#faf8f5] text-[#1a1a24] flex flex-col font-sans selection:bg-[#B89A5A] selection:text-white"
    >
      <Navbar />

      <main className="flex-1">
        {/* 1. CINEMATIC MULTI-SCENE PARALLAX HERO */}
        <section
          ref={heroRef}
          className="relative h-screen w-full overflow-hidden bg-[#09090b] flex flex-col justify-between p-6 sm:p-12 lg:p-16 select-none"
        >
          {/* Multi-Scene Carousel Backgrounds with Parallax & Motion */}
          <div className="absolute inset-0 z-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentScene}
                initial={{ opacity: 0, scale: 1.15 }}
                animate={{
                  opacity: 1,
                  scale: 1.05,
                  x: mousePos.x * 0.8,
                  y: mousePos.y * 0.8,
                }}
                exit={{ opacity: 0, scale: 1 }}
                transition={{
                  opacity: { duration: 1.4, ease: 'easeInOut' },
                  scale: { duration: 8, ease: 'linear' },
                }}
                className="absolute inset-0 w-full h-full"
              >
                <img
                  src={HERO_SCENES[currentScene].image}
                  alt="Mahesh Realty Verse Luxury Real Estate"
                  className="w-full h-full object-cover filter brightness-[0.75] contrast-[1.08]"
                />
              </motion.div>
            </AnimatePresence>

            {/* Dark Editorial Vignette & Vignette Masking */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/30 to-[#09090b]/60 z-10" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#09090b]/80 via-transparent to-[#09090b]/40 z-10" />
          </div>

          {/* Hero Top Meta Bar */}
          <motion.div style={{ opacity: heroOpacity }} className="relative z-20 pt-20 flex justify-between items-start font-sans">
            <div className="hidden sm:inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#09090b]/70 border border-[#B89A5A]/40 text-slate-200 text-[10px] uppercase font-sans font-semibold tracking-[0.20em] backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#B89A5A] animate-pulse" />
              VIJAYAWADA • AMARAVATHI • CHIRALA
            </div>
            <div className="hidden sm:block text-right font-sans">
              <span className="text-[9px] uppercase font-sans font-semibold tracking-[0.20em] text-[#B89A5A] block">
                PRIMARY ADVISORY DESK
              </span>
              <span className="text-xs text-slate-200 font-semibold tracking-wider font-sans">
                +91 97005 76061 / +91 85209 44923
              </span>
            </div>
          </motion.div>

          {/* Hero Main Headline Lockup */}
          <motion.div style={{ scale: heroScale, opacity: heroOpacity }} className="relative z-20 max-w-4xl space-y-6">
            <h1 className="font-display text-4xl sm:text-7xl lg:text-8xl font-normal text-white tracking-tight leading-[1.05] drop-shadow-2xl">
              Find a place <br />
              worth coming <span className="text-[#B89A5A] font-normal italic">home to.</span>
            </h1>

            <p className="text-xs sm:text-base text-slate-200 font-normal font-sans max-w-xl leading-relaxed drop-shadow">
              Handpicked, verified properties across Vijayawada, Amaravathi &amp; Chirala. Transparent advisory with zero middleman markup.
            </p>
          </motion.div>

          {/* Floating Property Search Widget */}
          <motion.div style={{ opacity: heroOpacity }} className="relative z-20 pb-4">
            <div className="bg-[#09090b]/85 border border-[#B89A5A]/30 p-3 sm:p-4 rounded-2xl sm:rounded-full backdrop-blur-xl shadow-2xl max-w-3xl flex flex-col sm:flex-row items-center gap-3">
              <div className="flex-1 w-full flex items-center gap-3 px-4 border-b sm:border-b-0 sm:border-r border-[#2d2d3c] pb-2 sm:pb-0 font-sans">
                <Building2 className="w-4 h-4 text-[#B89A5A] shrink-0" />
                <select
                  value={regionSearch}
                  onChange={(e) => setRegionSearch(e.target.value)}
                  className="bg-transparent text-xs text-white uppercase font-sans font-semibold tracking-wider focus:outline-none w-full cursor-pointer"
                >
                  <option value="" className="bg-[#09090b] text-slate-300">All Regions (Vijayawada, Amaravathi, Chirala)</option>
                  <option value="Vijayawada" className="bg-[#09090b] text-white">Vijayawada Market</option>
                  <option value="Amaravathi" className="bg-[#09090b] text-white">Amaravathi Capital Core</option>
                  <option value="Chirala" className="bg-[#09090b] text-white">Chirala Beach Zone</option>
                </select>
              </div>

              <div className="flex-1 w-full flex items-center gap-3 px-4 font-sans">
                <SlidersHorizontal className="w-4 h-4 text-[#B89A5A] shrink-0" />
                <select
                  value={categorySearch}
                  onChange={(e) => setCategorySearch(e.target.value)}
                  className="bg-transparent text-xs text-white uppercase font-sans font-semibold tracking-wider focus:outline-none w-full cursor-pointer"
                >
                  <option value="" className="bg-[#09090b] text-slate-300">All Property Types</option>
                  <option value="Villa" className="bg-[#09090b] text-white">Villas &amp; Houses</option>
                  <option value="Apartment" className="bg-[#09090b] text-white">Apartments &amp; Flats</option>
                  <option value="Plot" className="bg-[#09090b] text-white">Open Plots</option>
                  <option value="Commercial Space" className="bg-[#09090b] text-white">Commercial Space</option>
                </select>
              </div>

              <button
                onClick={executeSearch}
                className="w-full sm:w-auto px-7 py-3 bg-[#B89A5A] hover:bg-[#a6894b] text-white font-sans font-semibold rounded-full text-xs uppercase tracking-wider transition-all shrink-0 flex items-center justify-center gap-2 shadow-lg"
              >
                <Search className="w-3.5 h-3.5" /> Explore Portfolio
              </button>
            </div>
          </motion.div>
        </section>

        {/* 2. QUICK STATS BAR */}
        <section className="bg-[#ffffff] border-b border-[#e8e4db] py-6 font-sans">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 text-center">
            <div className="p-3">
              <span className="block font-display text-2xl sm:text-4xl text-[#B89A5A]">100%</span>
              <span className="text-[10px] sm:text-xs text-[#66667a] uppercase tracking-wider font-medium mt-1 block">Verified Properties</span>
            </div>
            <div className="p-3 border-l border-[#e8e4db]">
              <span className="block font-display text-2xl sm:text-4xl text-[#1a1a24]">3</span>
              <span className="text-[10px] sm:text-xs text-[#66667a] uppercase tracking-wider font-medium mt-1 block">Key Regions</span>
            </div>
            <div className="p-3 border-l border-[#e8e4db]">
              <span className="block font-display text-2xl sm:text-4xl text-[#B89A5A]">Direct</span>
              <span className="text-[10px] sm:text-xs text-[#66667a] uppercase tracking-wider font-medium mt-1 block">Advisory Support</span>
            </div>
            <div className="p-3 border-l border-[#e8e4db]">
              <span className="block font-display text-2xl sm:text-4xl text-[#1a1a24]">Zero</span>
              <span className="text-[10px] sm:text-xs text-[#66667a] uppercase tracking-wider font-medium mt-1 block">Middleman Inflation</span>
            </div>
          </div>
        </section>

        {/* 3. REGIONAL MARKET SEGMENTS — 2 COLUMNS ON MOBILE */}
        <section className="py-16 sm:py-24 bg-[#faf8f5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14">
              <div>
                <span className="text-[10px] sm:text-[11px] font-sans font-medium uppercase tracking-[0.14em] text-[#B89A5A]">
                  REGIONAL PORTFOLIOS
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-normal text-[#1a1a24] mt-1 sm:mt-2">
                  Explore Markets
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#66667a] font-sans font-normal max-w-md mt-2 md:mt-0 leading-relaxed">
                Handpicked real estate options organized across established &amp; high-growth corridors.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
              {/* Vijayawada Card */}
              <Link
                href="/vijayawada"
                className="group relative h-[260px] sm:h-[420px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-[#e8e4db] flex flex-col justify-end"
              >
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80"
                  alt="Vijayawada Market"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a24]/90 via-[#1a1a24]/40 to-transparent" />
                <div className="relative p-4 sm:p-8 text-white z-10 space-y-1 sm:space-y-2">
                  <span className="text-[8px] sm:text-[10px] font-sans font-medium uppercase tracking-[0.16em] text-[#B89A5A] block">
                    PRIMARY URBAN
                  </span>
                  <h3 className="font-display text-base sm:text-3xl font-normal group-hover:text-[#B89A5A] transition-colors">
                    Vijayawada Market
                  </h3>
                  <p className="text-[9px] sm:text-xs text-slate-300 line-clamp-2 font-sans font-normal leading-relaxed">
                    Gollapudi, Kanuru, Tadepalli, Kuchanapalli, West Bypass, and Gannavaram.
                  </p>
                  <div className="mt-2 sm:mt-4 inline-flex items-center gap-1 sm:gap-2 text-[9px] sm:text-[11px] font-sans font-medium uppercase tracking-[0.12em] text-[#B89A5A]">
                    Explore <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>

              {/* Amaravathi Card */}
              <Link
                href="/amaravathi"
                className="group relative h-[260px] sm:h-[420px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-[#e8e4db] flex flex-col justify-end"
              >
                <img
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop&q=80"
                  alt="Amaravathi Capital Core"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a24]/90 via-[#1a1a24]/40 to-transparent" />
                <div className="relative p-4 sm:p-8 text-white z-10 space-y-1 sm:space-y-2">
                  <span className="text-[8px] sm:text-[10px] font-sans font-medium uppercase tracking-[0.16em] text-[#B89A5A] block">
                    CAPITAL CORRIDOR
                  </span>
                  <h3 className="font-display text-base sm:text-3xl font-normal group-hover:text-[#B89A5A] transition-colors">
                    Amaravathi Capital
                  </h3>
                  <p className="text-[9px] sm:text-xs text-slate-300 line-clamp-2 font-sans font-normal leading-relaxed">
                    Secretariat Road, Capital City Core, Neerukonda, and Penumaka.
                  </p>
                  <div className="mt-2 sm:mt-4 inline-flex items-center gap-1 sm:gap-2 text-[9px] sm:text-[11px] font-sans font-medium uppercase tracking-[0.12em] text-[#B89A5A]">
                    Explore <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>

              {/* Chirala Card */}
              <Link
                href="/chirala"
                className="col-span-2 lg:col-span-1 group relative h-[260px] sm:h-[420px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-[#e8e4db] flex flex-col justify-end"
              >
                <img
                  src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop&q=80"
                  alt="Chirala Beach Zone"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a24]/90 via-[#1a1a24]/40 to-transparent" />
                <div className="relative p-4 sm:p-8 text-white z-10 space-y-1 sm:space-y-2">
                  <span className="text-[8px] sm:text-[10px] font-sans font-medium uppercase tracking-[0.16em] text-[#B89A5A] block">
                    COASTAL CORRIDOR
                  </span>
                  <h3 className="font-display text-base sm:text-3xl font-normal group-hover:text-[#B89A5A] transition-colors">
                    Chirala Beach Zone
                  </h3>
                  <p className="text-[9px] sm:text-xs text-slate-300 line-clamp-2 font-sans font-normal leading-relaxed">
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

        {/* 4. SELECTED PROPERTIES SHOWCASE — 2 COLUMNS ON MOBILE */}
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

        {/* 5. WHY CHOOSE MRV */}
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

        {/* 6. ENQUIRY CALLOUT BANNER */}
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
      </main>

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
