'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Cpu,
  Laptop,
  MapPin,
  Phone,
  Plug,
  ShieldCheck,
  ShoppingBag,
  Star,
  Video,
  Wrench,
  X,
} from 'lucide-react';
import {
  ACCESSORIES_CATALOG,
  CUSTOMER_REVIEWS,
  formatINR,
  getSavingsPercent,
  STORE_INFO,
  TECHNO_CATALOG,
  USP_COMPARISON_ROWS,
  type BrandName,
} from '@/data/technoCatalog';
import { useTechnoStore } from '@/store/useTechnoStore';
import { ProductCard } from './ProductCard';

type ShelfTab = 'All Laptops' | 'MacBooks' | 'ThinkPad' | 'Dell' | 'HP' | 'Best Value';

const QUICK_RAIL: Array<{
  label: string;
  sub: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  brand?: BrandName;
  maxPrice?: number;
  href?: string;
}> = [
  { label: 'Apple MacBooks', sub: 'M1 Pro & M2', icon: Laptop, brand: 'Apple' },
  { label: 'Lenovo ThinkPad', sub: 'X1, T14 & L14', icon: Laptop, brand: 'Lenovo' },
  { label: 'Dell Latitude & XPS', sub: '11th & 12th Gen', icon: Laptop, brand: 'Dell' },
  { label: 'HP EliteBook', sub: 'CNC & ZBook', icon: Laptop, brand: 'HP' },
  { label: 'Under ₹25,000', sub: 'Student Ready', icon: Cpu, maxPrice: 25000 },
  { label: 'Under ₹45,000', sub: 'Pro Ultrabooks', icon: Cpu, maxPrice: 45000 },
  { label: 'OEM Chargers & Docks', sub: 'Add-Ons & SSDs', icon: Plug, href: '/accessories' },
  { label: 'Laptop Repair', sub: 'Book 24×7 Lab', icon: Wrench, href: '/service-warranty' },
];

export function HomeClient() {
  const router = useRouter();
  const updateFilters = useTechnoStore((s) => s.updateFilters);
  const addToCart = useTechnoStore((s) => s.addToCart);

  // Interactive Hero Spotlight Switcher: ThinkPad X1 Carbon, MacBook Air M2, Dell XPS 13
  const heroUnits = [TECHNO_CATALOG[0], TECHNO_CATALOG[1], TECHNO_CATALOG[2]];
  const [heroIdx, setHeroIdx] = useState(0);
  const activeHero = heroUnits[heroIdx];

  const [shelfTab, setShelfTab] = useState<ShelfTab>('All Laptops');
  const [shelfSort, setShelfSort] = useState<'featured' | 'price-asc' | 'savings-desc'>('featured');

  const shelfProducts = useMemo(() => {
    let list = TECHNO_CATALOG;
    if (shelfTab === 'MacBooks') list = list.filter((p) => p.brand === 'Apple');
    else if (shelfTab === 'ThinkPad') list = list.filter((p) => p.brand === 'Lenovo');
    else if (shelfTab === 'Dell') list = list.filter((p) => p.brand === 'Dell');
    else if (shelfTab === 'HP') list = list.filter((p) => p.brand === 'HP');
    else if (shelfTab === 'Best Value') list = list.filter((p) => p.technoPrice <= 45000);

    const copy = [...list];
    if (shelfSort === 'price-asc') copy.sort((a, b) => a.technoPrice - b.technoPrice);
    else if (shelfSort === 'savings-desc') {
      copy.sort(
        (a, b) => getSavingsPercent(b.mrp, b.technoPrice) - getSavingsPercent(a.mrp, a.technoPrice)
      );
    } else {
      copy.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return copy.slice(0, 8);
  }, [shelfTab, shelfSort]);

  const featuredAccessories = ACCESSORIES_CATALOG.filter((a) => a.featuredOnHome);

  return (
    <div className="bg-white text-[#0F172A] pb-16">
      {/* 1. FULL-BLEED DARK STUDIO FLAGSHIP HERO */}
      <section className="mx-auto max-w-[1400px] px-4 sm:px-6 pt-4">
        <div className="studio-spotlight overflow-hidden rounded-3xl text-white shadow-xl">
          <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:p-14">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#4ADE80]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
                <span>{STORE_INFO.tagline} · Always-Open 24×7 Store</span>
              </div>

              <h1
                className="font-display font-extrabold tracking-[-0.035em] leading-[1.05] text-white"
                style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.9rem)' }}
              >
                Imported Showroom Laptops. Built to Last. Priced for Real Life.
              </h1>

              <p className="max-w-xl text-sm sm:text-base leading-relaxed text-slate-300">
                Mint display units from top global brands—never used, never repaired. Shop online 24×7 with instant UPI/EMI checkout and insured pan-India delivery.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <Link
                  href="/laptops"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#0F172A] transition-colors hover:bg-slate-100"
                >
                  Shop Live Laptops
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </Link>
                <Link
                  href="/video-demo"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/10"
                >
                  <Video className="h-4 w-4 text-[#4ADE80]" strokeWidth={1.75} />
                  Book a Live Video Check
                </Link>
              </div>

              {/* Subtle 3-Item Trust Strip */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-xs font-medium text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#4ADE80]" strokeWidth={1.75} />
                  40-Point QC Passed
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-[#4ADE80]" strokeWidth={2} />
                  Up to 1-Yr Warranty
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
                  {STORE_INFO.googleRating} Siliguri Store
                </span>
              </div>
            </div>

            {/* Right Interactive Hero Spotlight Switcher */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0F172A]/80">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeHero.id}
                    initial={{ opacity: 0.4, scale: 0.99 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.25 }}
                  >
                    <Link href={`/laptops/${activeHero.slug}`} className="block">
                      <div className="relative h-64 sm:h-80 w-full">
                        <Image
                          src={activeHero.imageUrl}
                          alt={activeHero.name}
                          fill
                          priority
                          sizes="(max-width: 1024px) 100vw, 620px"
                          className="object-cover object-center"
                        />
                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              'linear-gradient(180deg, rgba(10,15,31,0.15) 0%, rgba(10,15,31,0.85) 100%)',
                          }}
                        />
                      </div>

                      <div className="absolute inset-x-0 bottom-0 p-5 flex flex-wrap items-end justify-between gap-3">
                        <div>
                          <span className="inline-block rounded-full bg-[#4ADE80]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#4ADE80]">
                            {activeHero.diagnostics.batteryHealthPct}% Battery · {activeHero.diagnostics.chargeCycles} Cycles
                          </span>
                          <h2 className="font-display mt-1.5 text-lg sm:text-xl font-bold text-white">
                            {activeHero.name}
                          </h2>
                          <p className="text-xs text-slate-300">
                            {activeHero.processorGen} · {activeHero.ramIncluded.split(' ')[0]} · {activeHero.ssdIncluded.split(' ')[0]}
                          </p>
                        </div>

                        <div className="text-right">
                          <div className="tabular-nums text-2xl font-extrabold text-white">
                            {formatINR(activeHero.technoPrice)}
                          </div>
                          <div className="text-xs font-semibold text-[#4ADE80] tabular-nums">
                            Save {formatINR(activeHero.mrp - activeHero.technoPrice)} vs. MRP
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* 3 Clickable Unit Switcher Pills */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {heroUnits.map((unit, idx) => {
                  const active = heroIdx === idx;
                  return (
                    <button
                      key={unit.id}
                      type="button"
                      onClick={() => setHeroIdx(idx)}
                      className={`rounded-xl border px-3 py-2.5 text-left transition-all ${
                        active
                          ? 'border-[#4ADE80] bg-white/15 text-white'
                          : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      <span className="block truncate text-xs font-bold">
                        {unit.shortName}
                      </span>
                      <span className="tabular-nums block text-[11px] font-semibold text-[#4ADE80]">
                        {formatINR(unit.technoPrice)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VISUAL BRAND & QUICK-SHOP RAIL */}
      <section className="mx-auto max-w-[1400px] px-4 sm:px-6 mt-8">
        <div className="flex items-stretch gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-1">
          {QUICK_RAIL.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  if (item.href) {
                    router.push(item.href);
                  } else if (item.brand) {
                    updateFilters({
                      category: 'All Stock',
                      brands: [item.brand],
                      maxPrice: 120000,
                      useCase: '',
                    });
                    router.push('/laptops');
                  } else if (item.maxPrice) {
                    updateFilters({
                      category: 'All Stock',
                      brands: [],
                      maxPrice: item.maxPrice,
                      useCase: '',
                    });
                    router.push(`/laptops?maxPrice=${item.maxPrice}`);
                  }
                }}
                className="snap-start shrink-0 flex items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white px-4 py-3 text-left shadow-[0_1px_3px_rgba(15,23,42,0.05)] transition-all hover:-translate-y-0.5 hover:border-[#1B2767] hover:shadow-md min-w-[180px]"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F5F5F7] text-[#1B2767]">
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </div>
                <div>
                  <div className="font-display text-xs font-bold text-[#0F172A] whitespace-nowrap">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-[#64748B] whitespace-nowrap">{item.sub}</div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. ASYMMETRIC RETAIL BENTO GRID ("SHOP BY NEED") */}
      <section className="mx-auto max-w-[1400px] px-4 sm:px-6 mt-14">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
              Shop by Need
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Showroom laptops, genuine accessories, and in-house repair—all in one place.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* Large Tile 1: Coding & Engineering Laptops */}
          <Link
            href="/laptops?useCase=Coding+%26+Engineering"
            className="group relative md:col-span-6 h-72 sm:h-80 overflow-hidden rounded-2xl border border-[#E5E7EB]"
          >
            <Image
              src="https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=1200&q=85"
              alt="Coding and engineering laptops"
              fill
              sizes="(max-width: 768px) 100vw, 700px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1F]/90 via-[#0A0F1F]/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#4ADE80]">
                From ₹24,500
              </span>
              <h3 className="font-display mt-2 text-2xl font-bold">
                Coding &amp; Engineering Laptops
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-200">
                16GB RAM · Fast NVMe · All-Day Battery
              </p>
            </div>
          </Link>

          {/* Tile 2: Executive Ultrabooks */}
          <Link
            href="/laptops?useCase=Executive+Ultrabooks"
            className="group relative md:col-span-6 h-72 sm:h-80 overflow-hidden rounded-2xl border border-[#E5E7EB]"
          >
            <Image
              src="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1200&q=85"
              alt="Executive ultrabooks"
              fill
              sizes="(max-width: 768px) 100vw, 700px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1F]/90 via-[#0A0F1F]/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                1.12 kg – 1.36 kg
              </span>
              <h3 className="font-display mt-2 text-2xl font-bold">Executive Ultrabooks</h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-200">
                Ultra-light Magnesium &amp; Aluminum Builds
              </p>
            </div>
          </Link>

          {/* Tile 3: Genuine Laptop Accessories */}
          <Link
            href="/accessories"
            className="group relative md:col-span-7 h-64 overflow-hidden rounded-2xl border border-[#E5E7EB]"
          >
            <Image
              src="https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=1200&q=85"
              alt="Genuine laptop accessories and docks"
              fill
              sizes="(max-width: 768px) 100vw, 800px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1F]/90 via-[#0A0F1F]/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <h3 className="font-display text-xl sm:text-2xl font-bold">
                Genuine Laptop Accessories
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-200">
                OEM Adapters, USB-C Docks, Sleeves &amp; RAM/SSD Kits
              </p>
            </div>
          </Link>

          {/* Tile 4: Express Repair & Upgrade Lab */}
          <Link
            href="/service-warranty"
            className="group relative md:col-span-5 h-64 overflow-hidden rounded-2xl border border-[#E5E7EB]"
          >
            <Image
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85"
              alt="Express laptop repair and upgrade lab"
              fill
              sizes="(max-width: 768px) 100vw, 600px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1F]/92 via-[#0A0F1F]/45 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <span className="rounded-full bg-[#16A34A] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                Book Online 24×7
              </span>
              <h3 className="font-display mt-2 text-xl sm:text-2xl font-bold">
                Express Repair &amp; Upgrade Lab
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-200">
                Screens, Batteries, Thermal Service &amp; Genuine Parts
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* 4. LIVE SHOWROOM LAPTOP SHELF */}
      <section className="mx-auto max-w-[1400px] px-4 sm:px-6 mt-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
              Live Showroom Laptops
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Every unit passes 40 hardware checks before going live. Ready to ship pan-India.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {(
                ['All Laptops', 'MacBooks', 'ThinkPad', 'Dell', 'HP', 'Best Value'] as const
              ).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setShelfTab(tab)}
                  className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                    shelfTab === tab
                      ? 'bg-[#1B2767] text-white'
                      : 'bg-[#F5F5F7] text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <select
              value={shelfSort}
              onChange={(e) => setShelfSort(e.target.value as typeof shelfSort)}
              className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs font-medium text-[#0F172A]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="savings-desc">Biggest Savings</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {shelfProducts.map((product) => (
            <React.Fragment key={product.id}>
              <div className="md:hidden">
                <ProductCard product={product} variant="mobile-full" />
              </div>
              <div className="hidden md:block">
                <ProductCard product={product} variant="default" />
              </div>
            </React.Fragment>
          ))}
        </div>

        <div className="mt-7 text-center">
          <Link
            href="/laptops"
            className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] shadow-xs hover:border-[#1B2767] hover:text-[#1B2767]"
          >
            Browse All {TECHNO_CATALOG.length} Showroom Laptops
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </div>
      </section>

      {/* 5. DEDICATED LAPTOP ACCESSORIES CAROUSEL ("ESSENTIAL ADD-ONS & UPGRADES") */}
      <section className="mx-auto max-w-[1400px] px-4 sm:px-6 mt-16">
        <div className="rounded-3xl bg-[#F5F5F7] p-6 sm:p-8 border border-[#E5E7EB]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                Essential Add-Ons &amp; Upgrades
              </h2>
              <p className="mt-1 text-sm text-[#475569]">
                Genuine OEM chargers, NVMe SSDs, RAM kits, docks, and protective travel gear.
              </p>
            </div>
            <Link
              href="/accessories"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B2767] hover:underline shrink-0"
            >
              Shop All {ACCESSORIES_CATALOG.length} Accessories
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2">
            {featuredAccessories.map((acc) => (
              <div
                key={acc.id}
                className="snap-start shrink-0 w-64 flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-3.5 shadow-[0_1px_3px_rgba(15,23,42,0.06)]"
              >
                <div>
                  <div className="relative h-36 w-full overflow-hidden rounded-xl bg-[#F5F5F7]">
                    <Image
                      src={acc.imageUrl}
                      alt={acc.name}
                      fill
                      sizes="256px"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    {acc.category}
                  </p>
                  <h3 className="font-display mt-0.5 text-sm font-bold text-[#0F172A] line-clamp-2">
                    {acc.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#475569] line-clamp-1">{acc.specLine}</p>
                </div>

                <div className="mt-3 pt-3 border-t border-[#E5E7EB] flex items-center justify-between gap-2">
                  <div>
                    <span className="tabular-nums text-base font-bold text-[#0F172A]">
                      {formatINR(acc.price)}
                    </span>
                    <span className="tabular-nums ml-1.5 text-xs text-[#64748B] line-through">
                      {formatINR(acc.mrp)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      addToCart({
                        configKey: `acc__${acc.id}`,
                        productId: acc.id,
                        slug: acc.id,
                        sku: acc.sku,
                        name: acc.name,
                        shortName: acc.shortName,
                        imageUrl: acc.imageUrl,
                        ramLabel: acc.category,
                        ssdLabel: acc.specLine.split('·')[0].trim(),
                        warrantyTier: 'accessory',
                        warrantyLabel: acc.warranty,
                        unitPrice: acc.price,
                        mrp: acc.mrp,
                        isAccessory: true,
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-[#1B2767] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#131C4E]"
                  >
                    <ShoppingBag className="h-3 w-3" strokeWidth={1.75} />
                    Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SHOWROOM DISPLAY VS. SECOND-HAND PROOF BAND */}
      <section className="mx-auto max-w-[1400px] px-4 sm:px-6 mt-16">
        <div className="rounded-3xl border border-[#E5E7EB] bg-white p-6 sm:p-10 shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4 space-y-3">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                Showroom Display vs. Second-Hand
              </h2>
              <p className="text-sm leading-relaxed text-[#475569]">
                Local used markets sell worn machines with repaired motherboards and tired batteries. Our imported display laptops have untouched boards, under 28 battery cycles, and full GST billing.
              </p>
              <Link
                href="/why-open-box"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B2767] hover:underline pt-1"
              >
                Explore 40-Point Inspection Guide
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#16A34A]/25 bg-[#ECFDF3]/60 p-5 space-y-3">
                <div className="font-display text-sm font-bold text-[#14532D]">
                  Techno Computech Showroom Display
                </div>
                <ul className="space-y-2.5 text-xs sm:text-sm text-[#0F172A]">
                  {USP_COMPARISON_ROWS.map((row) => (
                    <li key={row.metric} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" strokeWidth={2.2} />
                      <div>
                        <span className="font-semibold">{row.metric}: </span>
                        <span className="text-[#475569]">{row.techno}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#E5E7EB] bg-[#F5F5F7] p-5 space-y-3">
                <div className="font-display text-sm font-bold text-[#475569]">
                  Typical Used / Refurbished Market
                </div>
                <ul className="space-y-2.5 text-xs sm:text-sm text-[#475569]">
                  {USP_COMPARISON_ROWS.map((row) => (
                    <li key={row.metric} className="flex items-start gap-2">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" strokeWidth={2} />
                      <div>
                        <span className="font-semibold text-[#0F172A]">{row.metric}: </span>
                        <span>{row.used}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. DARK STUDIO SPOTLIGHT: VIDEO INSPECTION + 24x7 SERVICE LAB */}
      <section className="mx-auto max-w-[1400px] px-4 sm:px-6 mt-16">
        <div className="studio-spotlight rounded-3xl p-6 sm:p-10 text-white shadow-xl">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Remote Buyer Trust */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4ADE80]">
                  <Video className="h-4 w-4" strokeWidth={1.75} />
                  Live WhatsApp Video Inspection
                </span>
                <h3 className="font-display text-2xl font-bold">
                  Inspect your exact laptop live on WhatsApp video before checkout.
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  Ordering from Kolkata, Delhi, Bengaluru, or Guwahati? See chassis condition, BIOS serial number, and battery cycles live from our Siliguri showroom desk.
                </p>
              </div>
              <div>
                <Link
                  href="/video-demo"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#15803D] transition-colors"
                >
                  Schedule Live Video Check
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </div>
            </div>

            {/* In-House Service Center */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F59E0B]">
                  <Wrench className="h-4 w-4" strokeWidth={1.75} />
                  Laptop Service, Repair &amp; Upgrade Lab
                </span>
                <h3 className="font-display text-2xl font-bold">
                  Need a screen replacement, battery swap, or SSD upgrade?
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  Book a repair or RAM/SSD upgrade slot online 24×7. Transparent rate cards, genuine parts, thermal repasting, and chip-level motherboard diagnostics.
                </p>
              </div>
              <div>
                <Link
                  href="/service-warranty"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] hover:bg-slate-100 transition-colors"
                >
                  Book Repair or Upgrade Online
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. SILIGURI SHOWROOM TRUST ANCHOR & VERIFIED REVIEWS */}
      <section className="mx-auto max-w-[1400px] px-4 sm:px-6 mt-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4 rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.06)] flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F172A]">
                <Star className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
                <span>
                  {STORE_INFO.googleRating} Google ({STORE_INFO.googleReviewsCount} Reviews)
                </span>
              </div>
              <h2 className="font-display text-2xl font-extrabold text-[#0F172A]">
                Hakim Para Showroom &amp; Lab
              </h2>
              <p className="text-sm text-[#475569]">
                Shop online 24×7 or walk into our Siliguri flagship store to compare laptops in person.
              </p>
              <div className="space-y-2.5 pt-2 text-sm text-[#475569]">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1B2767]" strokeWidth={1.75} />
                  <span>{STORE_INFO.fullAddress}</span>
                </p>
                <p className="flex items-center gap-2 font-semibold text-[#0F172A] tabular-nums">
                  <Phone className="h-4 w-4 shrink-0 text-[#16A34A]" strokeWidth={1.75} />
                  <span>
                    {STORE_INFO.primaryPhone} / {STORE_INFO.secondaryPhone}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex gap-2.5">
              <Link
                href="/visit-store"
                className="flex-1 inline-flex items-center justify-center rounded-xl bg-[#1B2767] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#131C4E]"
              >
                Showroom &amp; Directions
              </Link>
              <Link
                href="/track-order"
                className="inline-flex items-center justify-center rounded-xl border border-[#E5E7EB] px-4 py-2.5 text-xs font-semibold text-[#0F172A] hover:bg-[#F5F5F7]"
              >
                Track Order
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {CUSTOMER_REVIEWS.slice(0, 4).map((review) => (
              <div
                key={review.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.06)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                      ))}
                    </div>
                    <span className="text-[11px] font-semibold text-[#16A34A]">
                      {review.verifiedType}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#0F172A]">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>

                <div className="mt-4 border-t border-[#E5E7EB] pt-3 text-xs text-[#64748B]">
                  <span className="font-semibold text-[#0F172A]">{review.name}</span> ·{' '}
                  {review.city} · {review.productPurchased}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
