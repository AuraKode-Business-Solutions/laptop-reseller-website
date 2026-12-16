'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Building2,
  ChevronRight,
  GitCompareArrows,
  Home,
  Laptop,
  MapPin,
  PackageSearch,
  Plug,
  Search,
  ShoppingBag,
  Video,
  Wrench,
} from 'lucide-react';
import { useTechnoStore } from '@/store/useTechnoStore';
import { useHasHydrated } from '@/hooks/useHasHydrated';
import { TechnoLogo } from './brand/TechnoLogo';

const RAIL_LINKS = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/laptops', label: 'Laptops', icon: Laptop },
  { href: '/accessories', label: 'Accessories', icon: Plug },
  { href: '/service-warranty', label: 'Service & Repair', icon: Wrench },
  { href: '/compare', label: 'Compare', icon: GitCompareArrows },
  { href: '/video-demo', label: 'Live Video', icon: Video },
  { href: '/track-order', label: 'Track Order', icon: PackageSearch },
  { href: '/bulk-corporate', label: 'Bulk Orders', icon: Building2 },
  { href: '/visit-store', label: 'Siliguri Store', icon: MapPin },
];

export function TabletShowroomRail() {
  const pathname = usePathname();
  const hydrated = useHasHydrated();
  const [expanded, setExpanded] = useState(false);

  const cart = useTechnoStore((s) => s.cart);
  const compareIds = useTechnoStore((s) => s.compareIds);
  const setCommandSearchOpen = useTechnoStore((s) => s.setCommandSearchOpen);
  const setCartOpen = useTechnoStore((s) => s.setCartOpen);

  const cartCount = hydrated ? cart.reduce((acc, item) => acc + item.quantity, 0) : 0;
  const compareCount = hydrated ? compareIds.length : 0;

  return (
    <motion.aside
      initial={false}
      animate={{ width: expanded ? 232 : 72 }}
      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
      className="hidden md:flex xl:hidden fixed inset-y-0 left-0 z-40 flex-col justify-between border-r border-[#E5E7EB] bg-white py-4"
    >
      <div className="overflow-y-auto no-scrollbar">
        <div className="flex items-center justify-between px-3 pb-4 border-b border-[#E5E7EB]">
          <Link href="/" className="overflow-hidden">
            <TechnoLogo variant={expanded ? 'compact' : 'mark'} surface="light" />
          </Link>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-label={expanded ? 'Collapse sidebar' : 'Expand sidebar'}
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#E5E7EB] bg-[#F5F5F7] text-[#475569] hover:text-[#0F172A] transition-transform ${
              expanded ? 'rotate-180' : ''
            }`}
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="px-3 pt-3">
          <button
            type="button"
            onClick={() => setCommandSearchOpen(true)}
            className="flex w-full items-center gap-3 rounded-lg bg-[#F3F4F6] px-3 py-2.5 text-xs font-medium text-[#475569] hover:text-[#0F172A]"
          >
            <Search className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            {expanded && <span className="truncate">Search laptops &amp; gear</span>}
          </button>
        </div>

        <nav className="mt-3 space-y-1 px-3">
          {RAIL_LINKS.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                title={item.label}
                className={`relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-[#F5F5F7] text-[#1B2767] font-semibold'
                    : 'text-[#475569] hover:bg-[#F5F5F7]/70 hover:text-[#0F172A]'
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-[#1B2767]" />
                )}
                <Icon className="h-5 w-5 shrink-0" strokeWidth={1.6} />
                {expanded && <span className="truncate">{item.label}</span>}
                {item.href === '/compare' && compareCount > 0 && (
                  <span className="tabular-nums ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#1B2767] px-1 text-[10px] font-semibold text-white">
                    {compareCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-[#E5E7EB] px-3 pt-3">
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1B2767] px-3 py-2.5 text-xs font-semibold text-white hover:bg-[#131C4E]"
        >
          <ShoppingBag className="h-4 w-4 shrink-0" strokeWidth={1.75} />
          {expanded && <span>Review Bag</span>}
          {cartCount > 0 && (
            <span className="tabular-nums inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-[#1B2767]">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </motion.aside>
  );
}
