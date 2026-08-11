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
        {/* SECTION 1: CINEMATIC MULTI-SCENE PARALLAX HERO */}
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
                  alt="Mahesh Realty Verse Luxury Real Estate in Vijayawada, Amaravathi, Chirala"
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

        {/* SECTION 2: 2-COLUMN MOBILE REGIONAL PORTFOLIOS */}
        <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#e8e4db] pb-6">
            <div>
              <span className="text-[10px] sm:text-[11px] font-sans font-semibold uppercase tracking-[0.20em] text-[#B89A5A] block">
                CURATED REGIONAL MARKET SEGMENTS
              </span>
              <h2 className="font-sans text-2xl sm:text-4xl font-semibold text-[#1a1a24] mt-1">
                Explore Market Portfolios
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#66667a] font-normal max-w-md font-sans leading-relaxed">
              Vetted property portfolios matching high-growth corridors across Andhra Pradesh.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 font-sans">
            {/* Vijayawada Card */}
            <Link
              href="/vijayawada"
              className="group relative h-[260px] sm:h-[420px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-[#e8e4db] hover:border-[#B89A5A] transition-all duration-500"
            >
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80"
                alt="Vijayawada Luxury Real Estate - Gollapudi, Kanuru, Tadepalli"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter brightness-[0.85]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/90 via-[#09090b]/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-8 space-y-1.5 sm:space-y-2">
                <span className="text-[8px] sm:text-[10px] font-sans font-semibold uppercase tracking-[0.18em] text-[#B89A5A]">
                  PRIMARY URBAN ZONE
                </span>
                <h3 className="font-sans text-sm sm:text-2xl font-semibold text-white group-hover:text-[#B89A5A] transition-colors">
                  Vijayawada Market
                </h3>
                <p className="text-[9px] sm:text-xs text-slate-300 line-clamp-1 font-normal">
                  Gollapudi, Kanuru, Tadepalli, West Bypass
                </p>
              </div>
            </Link>

            {/* Amaravathi Card */}
            <Link
              href="/amaravathi"
              className="group relative h-[260px] sm:h-[420px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-[#e8e4db] hover:border-[#B89A5A] transition-all duration-500"
            >
              <img
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop&q=80"
                alt="Amaravathi Capital Real Estate - Secretariat Road, Neerukonda"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter brightness-[0.85]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/90 via-[#09090b]/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-8 space-y-1.5 sm:space-y-2">
                <span className="text-[8px] sm:text-[10px] font-sans font-semibold uppercase tracking-[0.18em] text-[#B89A5A]">
                  CAPITAL CORRIDOR
                </span>
                <h3 className="font-sans text-sm sm:text-2xl font-semibold text-white group-hover:text-[#B89A5A] transition-colors">
                  Amaravathi Capital
                </h3>
                <p className="text-[9px] sm:text-xs text-slate-300 line-clamp-1 font-normal">
                  Secretariat Road, Neerukonda, Penumaka
                </p>
              </div>
            </Link>

            {/* Chirala Card */}
            <Link
              href="/chirala"
              className="col-span-2 lg:col-span-1 group relative h-[260px] sm:h-[420px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg border border-[#e8e4db] hover:border-[#B89A5A] transition-all duration-500"
            >
              <img
                src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop&q=80"
                alt="Chirala Beach Zone Real Estate - Vodarevu Beach Villas"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter brightness-[0.85]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/90 via-[#09090b]/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-8 space-y-1.5 sm:space-y-2">
                <span className="text-[8px] sm:text-[10px] font-sans font-semibold uppercase tracking-[0.18em] text-[#B89A5A]">
                  COASTAL CORRIDOR
                </span>
                <h3 className="font-sans text-sm sm:text-2xl font-semibold text-white group-hover:text-[#B89A5A] transition-colors">
                  Chirala Beach Zone
                </h3>
                <p className="text-[9px] sm:text-[11px] text-slate-300 line-clamp-1 font-normal">
                  Vodarevu Corridor, Beach Villas, Highway Land
                </p>
              </div>
            </Link>
          </div>
        </section>

        {/* SECTION 3: BESPOKE REAL ESTATE BRAND ADVISORY & BESPOKE HEADQUARTERS BANNER */}
        <section className="py-16 sm:py-24 bg-[#ffffff] border-y border-[#e8e4db]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#faf8f5] border border-[#B89A5A]/40 text-[#B89A5A] text-[10px] font-sans font-semibold uppercase tracking-[0.18em]">
                  <Building2 className="w-3.5 h-3.5" /> Mahesh Realty Verse Advisory
                </div>

                <h2 className="font-sans text-2xl sm:text-5xl font-semibold text-[#1a1a24] tracking-tight leading-[1.15]">
                  Redefining Andhra Pradesh&apos;s <br />
                  <span className="text-[#B89A5A] font-semibold">Real Estate Universe.</span>
                </h2>

                <p className="text-xs sm:text-base text-[#66667a] font-normal leading-relaxed font-sans">
                  Mahesh Realty Verse (MRV) is Vijayawada, Amaravathi, and Chirala&apos;s premier real estate consultancy. Founded with a vision to streamline real estate transactions without middleman markup, MRV acts as your trusted property partner from initial discovery to final possession.
                </p>

                <div className="grid grid-cols-2 gap-4 pt-2 font-sans">
                  <div className="p-4 rounded-2xl bg-[#faf8f5] border border-[#e8e4db]">
                    <span className="text-xl sm:text-3xl font-display text-[#B89A5A]">100%</span>
                    <span className="block text-[10px] uppercase tracking-wider text-[#66667a] font-semibold mt-1">
                      Pre-Vetted Listings
                    </span>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#faf8f5] border border-[#e8e4db]">
                    <span className="text-xl sm:text-3xl font-display text-[#B89A5A]">Zero</span>
                    <span className="block text-[10px] uppercase tracking-wider text-[#66667a] font-semibold mt-1">
                      Middleman Inflation
                    </span>
                  </div>
                </div>
              </div>

              {/* Bespoke Luxury Advisory Headquarters Banner */}
              <div className="lg:col-span-6 relative">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#e8e4db] group">
                  <img
                    src="/mrv-luxury-advisory.jpg"
                    alt="Mahesh Realty Verse Luxury Real Estate Advisory Headquarters"
                    className="w-full h-[320px] sm:h-[460px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#09090b]/80 backdrop-blur-md border border-[#B89A5A]/40 text-white space-y-1">
                    <span className="text-[9px] font-sans font-semibold uppercase tracking-widest text-[#B89A5A]">
                      MAHESH REALTY VERSE (MRV)
                    </span>
                    <p className="text-xs font-sans font-medium text-slate-200">
                      Curated Real Estate Advisory Desk • Vijayawada • Amaravathi • Chirala
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: 2-COLUMN MOBILE FEATURED CATALOG GRID */}
        <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#e8e4db] pb-6">
            <div>
              <span className="text-[10px] sm:text-[11px] font-sans font-semibold uppercase tracking-[0.20em] text-[#B89A5A] block">
                VERIFIED REAL ESTATE LISTINGS
              </span>
              <h2 className="font-sans text-2xl sm:text-4xl font-semibold text-[#1a1a24] mt-1">
                Featured Properties
              </h2>
            </div>
            <Link
              href="/vijayawada"
              className="text-xs font-sans font-semibold uppercase tracking-wider text-[#B89A5A] hover:text-[#1a1a24] flex items-center gap-1 transition-colors"
            >
              View Full Catalog <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-64 sm:h-96 rounded-2xl bg-[#ffffff] border border-[#e8e4db] animate-pulse" />
              ))}
            </div>
          ) : featuredProperties.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
              {featuredProperties.map((prop) => (
                <PropertyCard
                  key={prop._id}
                  property={prop}
                  onInterestedClick={handleInterestedClick}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-[#ffffff] border border-[#e8e4db] rounded-3xl p-8 space-y-4">
              <Building2 className="w-12 h-12 text-[#B89A5A] mx-auto opacity-50" />
              <h3 className="font-sans text-xl font-semibold text-[#1a1a24]">Listings Updating</h3>
              <p className="text-xs text-[#66667a] font-sans max-w-sm mx-auto">
                Our Vijayawada advisory desk is currently vetting new listings. Contact us for direct offline shortlists.
              </p>
            </div>
          )}
        </section>

        {/* SECTION 5: 2-COLUMN MOBILE WHY WORK WITH MRV */}
        <section className="py-16 sm:py-24 bg-[#ffffff] border-y border-[#e8e4db]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center space-y-3 max-w-2xl mx-auto">
              <span className="text-[10px] sm:text-[11px] font-sans font-semibold uppercase tracking-[0.20em] text-[#B89A5A] inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#B89A5A]" /> WHY WORK WITH MAHESH REALTY VERSE
              </span>
              <h2 className="font-sans text-2xl sm:text-4xl font-semibold text-[#1a1a24]">
                The MRV Advantage
              </h2>
              <p className="text-xs sm:text-sm text-[#66667a] font-sans font-normal">
                Dedicated regional real estate specialists handling Vijayawada, Amaravathi, and Chirala.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 font-sans">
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
                  <div key={index} className="p-4 sm:p-6 bg-[#faf8f5] border border-[#e8e4db] hover:border-[#B89A5A] rounded-2xl sm:rounded-3xl space-y-2.5 sm:space-y-3 shadow-sm hover:shadow-xl transition-all group">
                    <div className="flex items-center justify-between">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#ffffff] border border-[#B89A5A]/30 flex items-center justify-center text-[#B89A5A] group-hover:bg-[#B89A5A] group-hover:text-white transition-colors">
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
        </section>
      </main>

      <Footer />

      <InterestedModal
        property={selectedProperty}
        isOpen={isInterestedOpen}
        onClose={() => setIsInterestedOpen(false)}
      />
    </div>
  );
}
