'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { User } from '@/types';
import {
  Building,
  PlusCircle,
  Inbox,
  Sparkles,
  Users,
  MapPin,
  Tag,
  FileText,
  Share2,
  LogOut,
  Menu,
  X,
  LayoutDashboard,
  ArrowUpRight,
  ShieldCheck
} from 'lucide-react';

export default function AdminLayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch('/api/auth/me');
        const data = await res.json();
        if (data.success && data.user) {
          setCurrentUser(data.user);
        } else {
          router.push('/login');
        }
      } catch (err) {
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, [router]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#faf8f5] text-[#1a1a24] flex items-center justify-center font-sans">
        <div className="animate-pulse space-y-3 text-center">
          <div className="w-12 h-12 bg-[#e8e4db] rounded-full mx-auto" />
          <p className="text-xs text-[#66667a]">Verifying security credentials...</p>
        </div>
      </div>
    );
  }

  if (!currentUser) return null;

  // Navigation Links definition with role access control
  const navItems = [
    { label: 'Dashboard Overview', href: '/admin', icon: LayoutDashboard, roles: ['ADMIN', 'TELECALLER'] },
    { label: 'General Enquiries', href: '/admin/enquiries', icon: Inbox, roles: ['ADMIN', 'TELECALLER'] },
    { label: 'Interested Leads', href: '/admin/interested-leads', icon: Sparkles, roles: ['ADMIN', 'TELECALLER'] },
    { label: 'Curated WhatsApp Links', href: '/admin/curated-links', icon: Share2, roles: ['ADMIN', 'TELECALLER'] },
    { label: 'All Properties', href: '/admin/properties', icon: Building, roles: ['ADMIN'] },
    { label: 'Add New Property', href: '/admin/properties/new', icon: PlusCircle, roles: ['ADMIN'] },
    { label: 'Telecaller Accounts', href: '/admin/telecallers', icon: Users, roles: ['ADMIN'] },
    { label: 'Areas & Locations', href: '/admin/areas', icon: MapPin, roles: ['ADMIN'] },
    { label: 'Categories', href: '/admin/categories', icon: Tag, roles: ['ADMIN'] },
    { label: 'Site Content (CMS)', href: '/admin/content', icon: FileText, roles: ['ADMIN'] },
  ];

  const filteredNavItems = navItems.filter((item) => item.roles.includes(currentUser.role));

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#1a1a24] flex font-sans selection:bg-[#B89A5A] selection:text-[#ffffff]">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-[#1a1a24]/60 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-[#ffffff] border-r border-[#e8e4db] flex flex-col transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header — Geist Font */}
        <div className="h-24 px-6 border-b border-[#e8e4db] flex items-center justify-between bg-[#ffffff]">
          <Link href="/admin" className="flex items-center gap-3.5 group">
            <img
              src="/mrv-logo-clean.png"
              alt="MRV Portal"
              className="h-10 w-auto object-contain transition-transform group-hover:scale-105"
            />
            <div>
              <span className="font-sans text-xs sm:text-sm font-semibold text-[#1a1a24] tracking-[0.06em] uppercase block leading-tight">
                MAHESH REALTY VERSE
              </span>
              <span className="text-[9px] font-sans font-medium text-[#B89A5A] uppercase tracking-[0.14em] block mt-0.5">
                {currentUser.role} PORTAL
              </span>
            </div>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-[#66667a] hover:text-[#1a1a24]">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-1.5 font-sans">
          {filteredNavItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-[#f4f0ea] border-l-4 border-[#B89A5A] text-[#1a1a24] font-semibold shadow-sm'
                    : 'text-[#66667a] hover:text-[#1a1a24] hover:bg-[#faf8f5]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#B89A5A]' : 'text-[#888899]'}`} />
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* User Info & Logout Footer */}
        <div className="p-4 border-t border-[#e8e4db] bg-[#faf8f5] font-sans">
          <div className="flex items-center justify-between">
            <div className="truncate pr-2">
              <span className="block text-xs font-medium text-[#1a1a24] truncate">{currentUser.name}</span>
              <span className="block text-[10px] text-[#66667a] truncate font-sans">@{currentUser.username}</span>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 rounded-xl text-[#66667a] hover:text-red-600 hover:bg-red-50 transition-colors"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="h-20 bg-[#ffffff]/90 border-b border-[#e8e4db] px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30 backdrop-blur-md font-sans">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-xl text-[#1a1a24] hover:bg-[#f4f0ea] lg:hidden border border-[#e8e4db]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#B89A5A] hidden sm:block" />
              <h2 className="text-xs sm:text-sm font-sans font-medium text-[#1a1a24] hidden sm:block">
                Mahesh Realty Verse — Management Workspace
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3 font-sans">
            <Link
              href="/"
              target="_blank"
              className="px-4 py-2 text-xs font-medium text-[#1a1a24] hover:text-[#B89A5A] bg-[#faf8f5] hover:bg-[#ffffff] rounded-full border border-[#e8e4db] transition-all flex items-center gap-1 shadow-sm"
            >
              View Live Website <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <div className="px-3 py-1 bg-[#f4f0ea] border border-[#B89A5A]/40 rounded-full text-[#B89A5A] text-[10px] font-medium font-sans uppercase tracking-wider">
              {currentUser.role}
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto font-sans">{children}</main>
      </div>
    </div>
  );
}
