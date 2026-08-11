'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ArrowUpRight,
  PhoneCall,
  MessageSquare,
  ShieldCheck,
  Building2,
  Landmark,
  Compass,
  Home,
  Info,
  ArrowRight
} from 'lucide-react';

const InstagramIcon = ({ className = "w-3 h-3" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isHomepage = pathname === '/';
  const showDarkGlassHeader = !isHomepage || scrolled;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  const navItems = [
    {
      title: 'HOME',
      badge: 'ADVISORY HERO',
      tagline: 'Handpicked verified real estate portfolio',
      href: '/',
      icon: Home,
    },
    {
      title: 'VIJAYAWADA MARKET',
      badge: 'PRIMARY URBAN ZONE',
      tagline: 'Gollapudi, Kanuru, Tadepalli, West Bypass',
      href: '/vijayawada',
      icon: Building2,
    },
    {
      title: 'AMARAVATHI CAPITAL',
      badge: 'CAPITAL CORRIDOR',
      tagline: 'Secretariat Road, Neerukonda, Penumaka',
      href: '/amaravathi',
      icon: Landmark,
    },
    {
      title: 'CHIRALA BEACH ZONE',
      badge: 'COASTAL CORRIDOR',
      tagline: 'Vodarevu Corridor, Beach Villas, Highway Land',
      href: '/chirala',
      icon: Compass,
    },
    {
      title: 'ABOUT MRV',
      badge: 'BRAND VISION',
      tagline: 'Bespoke real estate advisory firm & mission',
      href: '/about',
      icon: Info,
    },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 font-sans ${
          showDarkGlassHeader
            ? 'bg-[#09090b]/95 backdrop-blur-2xl border-b border-[#2d2d3c]/70 py-3.5 shadow-2xl'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* BRAND LOCKUP: UNBOXED CLEAN LOGO WITH GEIST SENS / ARCHITECTURAL BRANDING */}
            <Link href="/" className="group flex items-center gap-3.5">
              <img
                src="/mrv-logo-clean.png"
                alt="Mahesh Realty Verse"
                className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105 filter drop-shadow-md"
              />
              <div className="flex flex-col justify-center">
                <span className="font-sans text-base sm:text-lg font-semibold tracking-[0.08em] text-[#ffffff] group-hover:text-[#B89A5A] transition-colors leading-tight uppercase drop-shadow">
                  MAHESH REALTY VERSE
                </span>
                <span className="text-[8px] sm:text-[9px] font-sans font-medium uppercase tracking-[0.18em] text-[#B89A5A] mt-0.5 drop-shadow">
                  VIJAYAWADA • AMARAVATHI • CHIRALA
                </span>
              </div>
            </Link>

            {/* DESKTOP NAVIGATION LINKS: GEIST MEDIUM WITH REFINED TRACKING */}
            <nav className="hidden lg:flex items-center gap-8 font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-[#ffffff]/90">
              <Link
                href="/"
                className={`hover:text-[#B89A5A] transition-colors relative py-1 drop-shadow ${
                  pathname === '/' ? 'text-[#B89A5A] font-semibold' : ''
                }`}
              >
                Home
                {pathname === '/' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#B89A5A] rounded-full shadow-sm" />
                )}
              </Link>
              <Link
                href="/vijayawada"
                className={`hover:text-[#B89A5A] transition-colors relative py-1 drop-shadow ${
                  pathname === '/vijayawada' ? 'text-[#B89A5A] font-semibold' : ''
                }`}
              >
                Vijayawada
                {pathname === '/vijayawada' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#B89A5A] rounded-full shadow-sm" />
                )}
              </Link>
              <Link
                href="/amaravathi"
                className={`hover:text-[#B89A5A] transition-colors relative py-1 drop-shadow ${
                  pathname === '/amaravathi' ? 'text-[#B89A5A] font-semibold' : ''
                }`}
              >
                Amaravathi
                {pathname === '/amaravathi' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#B89A5A] rounded-full shadow-sm" />
                )}
              </Link>
              <Link
                href="/chirala"
                className={`hover:text-[#B89A5A] transition-colors relative py-1 drop-shadow ${
                  pathname === '/chirala' ? 'text-[#B89A5A] font-semibold' : ''
                }`}
              >
                Chirala
                {pathname === '/chirala' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#B89A5A] rounded-full shadow-sm" />
                )}
              </Link>
              <Link
                href="/about"
                className={`hover:text-[#B89A5A] transition-colors relative py-1 drop-shadow ${
                  pathname === '/about' ? 'text-[#B89A5A] font-semibold' : ''
                }`}
              >
                About
                {pathname === '/about' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#B89A5A] rounded-full shadow-sm" />
                )}
              </Link>
            </nav>

            {/* DESKTOP CTAS: ENQUIRE NOW BUTTON */}
            <div className="hidden md:flex items-center font-sans">
              <Link
                href="/enquiry"
                className="px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#ffffff] bg-[#09090b]/80 hover:bg-[#B89A5A] border border-[#B89A5A]/40 hover:border-[#B89A5A] rounded-full transition-all shadow-xl backdrop-blur-md flex items-center gap-1.5 group"
              >
                Enquire Now
                <ArrowUpRight className="w-3.5 h-3.5 text-[#B89A5A] group-hover:text-white transition-colors" />
              </Link>
            </div>

            {/* UNIQUE MOBILE MENU TRIGGER BUTTON */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden px-3.5 py-1.5 rounded-full bg-[#09090b]/90 border border-[#B89A5A]/50 text-white hover:text-[#B89A5A] transition-all shadow-xl backdrop-blur-md flex items-center gap-2"
              aria-label="Open Mobile Navigation"
            >
              <span className="text-[10px] font-sans font-semibold uppercase tracking-[0.16em] text-[#B89A5A]">
                EXPLORE
              </span>
              <div className="w-6 h-6 rounded-full bg-[#B89A5A]/25 flex items-center justify-center border border-[#B89A5A]/50">
                <Menu className="w-3.5 h-3.5 text-[#B89A5A]" />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* COMPACT REAL-ESTATE MOBILE PORTAL OVERLAY */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#09090b]/98 backdrop-blur-3xl text-white font-sans flex flex-col justify-between p-4 sm:p-6 overflow-y-auto"
          >
            {/* TOP HEADER BAR */}
            <div className="relative z-10 flex items-center justify-between border-b border-[#2d2d3c]/80 pb-3">
              <Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2.5">
                <img src="/mrv-logo-clean.png" alt="MRV" className="h-8 w-auto object-contain" />
                <div className="flex flex-col">
                  <span className="font-sans text-xs font-semibold tracking-[0.08em] text-white uppercase leading-tight">
                    MAHESH REALTY VERSE
                  </span>
                  <span className="text-[8px] font-sans font-medium uppercase tracking-[0.16em] text-[#B89A5A]">
                    VIJAYAWADA • AMARAVATHI • CHIRALA
                  </span>
                </div>
              </Link>

              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#B89A5A] border border-white/20 flex items-center justify-center text-white transition-all active:scale-95 shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* COMPACT REAL ESTATE NAVIGATION LIST */}
            <div className="relative z-10 py-3 space-y-2 font-sans">
              <div className="text-[9px] font-sans font-semibold uppercase tracking-[0.20em] text-[#B89A5A] mb-1 flex items-center justify-between">
                <span>SELECT REGION PORTFOLIO</span>
                <span className="text-[8px] text-slate-400">GEIST NAV</span>
              </div>

              {navItems.map((item, idx) => {
                const isActive = pathname === item.href;
                const IconComp = item.icon;

                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 + idx * 0.04, duration: 0.35 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`group p-3 rounded-xl border transition-all flex items-center justify-between ${
                        isActive
                          ? 'bg-[#B89A5A]/15 border-[#B89A5A] text-white shadow-md'
                          : 'bg-white/[0.03] hover:bg-white/[0.08] border-white/10 text-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg border ${
                          isActive ? 'bg-[#B89A5A] text-white border-[#B89A5A]' : 'bg-white/5 border-white/10 text-[#B89A5A]'
                        }`}>
                          <IconComp className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-sans text-xs font-semibold tracking-[0.06em] text-white uppercase group-hover:text-[#B89A5A] transition-colors">
                              {item.title}
                            </span>
                            <span className="text-[8px] font-sans font-medium uppercase tracking-wider text-[#B89A5A] bg-[#B89A5A]/15 px-1.5 py-0.5 rounded border border-[#B89A5A]/30">
                              {item.badge}
                            </span>
                          </div>
                          <p className="text-[9px] text-slate-400 font-sans font-normal mt-0.5 line-clamp-1">
                            {item.tagline}
                          </p>
                        </div>
                      </div>

                      <ArrowRight className={`w-3.5 h-3.5 transition-transform duration-300 shrink-0 ${
                        isActive ? 'text-[#B89A5A] translate-x-0.5' : 'text-slate-400 group-hover:text-[#B89A5A] group-hover:translate-x-0.5'
                      }`} />
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* BOTTOM DOCK */}
            <div className="relative z-10 pt-3 border-t border-[#2d2d3c]/80 space-y-2 font-sans">
              <Link
                href="/enquiry"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 bg-[#B89A5A] hover:bg-[#a6894b] text-white font-semibold text-xs uppercase tracking-[0.14em] rounded-xl shadow-xl transition-all flex items-center justify-center gap-1.5"
              >
                SUBMIT REQUIREMENT ENQUIRY
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>

              <div className="grid grid-cols-3 gap-2 text-[9px] font-sans">
                <a
                  href="https://wa.me/919700576061?text=Hello%20Mahesh%20Realty%20Verse%2C%20I%20am%20interested%20in%20your%20properties"
                  target="_blank"
                  rel="noreferrer"
                  className="py-2 px-2 bg-white/5 border border-white/10 hover:border-[#B89A5A] rounded-xl text-slate-200 flex items-center justify-center gap-1 transition-colors font-medium truncate"
                >
                  <MessageSquare className="w-3 h-3 text-[#B89A5A] shrink-0" /> WhatsApp
                </a>

                <a
                  href="https://www.instagram.com/maheshrealtyverse?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                  target="_blank"
                  rel="noreferrer"
                  className="py-2 px-2 bg-white/5 border border-white/10 hover:border-[#B89A5A] rounded-xl text-slate-200 flex items-center justify-center gap-1 transition-colors font-medium truncate"
                >
                  <InstagramIcon className="w-3 h-3 text-[#B89A5A] shrink-0" /> Instagram
                </a>

                <a
                  href="tel:+919700576061"
                  className="py-2 px-2 bg-white/5 border border-white/10 hover:border-[#B89A5A] rounded-xl text-slate-200 flex items-center justify-center gap-1 transition-colors font-medium truncate"
                >
                  <PhoneCall className="w-3 h-3 text-[#B89A5A] shrink-0" /> Call Desk
                </a>
              </div>

              <div className="text-center text-[8px] text-slate-400 font-sans uppercase tracking-widest flex items-center justify-center gap-1 pt-0.5">
                <ShieldCheck className="w-3 h-3 text-[#B89A5A]" /> 100% Vetted Listings • Direct Advisory Desk
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
