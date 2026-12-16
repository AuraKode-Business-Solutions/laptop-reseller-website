'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ArrowRight,
  ChevronDown,
  GitCompareArrows,
  Laptop,
  Plug,
  Search,
  ShoppingBag,
  Wrench,
  X,
} from 'lucide-react';
import {
  ACCESSORIES_CATALOG,
  formatINR,
  getSavingsPercent,
  REPAIR_SERVICES,
  TECHNO_CATALOG,
  type BrandName,
} from '@/data/technoCatalog';
import { useTechnoStore } from '@/store/useTechnoStore';
import { useHasHydrated } from '@/hooks/useHasHydrated';
import { TechnoLogo } from './brand/TechnoLogo';
import { HardwareStudioVisual } from './HardwareStudioVisual';

type SearchResultItem =
  | { kind: 'laptop'; id: string; title: string; subtitle: string; price: string; badge: string; imageUrl: string; href: string }
  | { kind: 'accessory'; id: string; title: string; subtitle: string; price: string; badge: string; imageUrl: string; href: string }
  | { kind: 'service'; id: string; title: string; subtitle: string; price: string; badge: string; href: string };

function searchAllStore(raw: string): SearchResultItem[] {
  const q = raw.trim().toLowerCase();

  const budgetMatch = q.match(/(?:under|below|max|<=?)\s*(?:₹)?\s*(\d+)\s*(k)?/);
  let maxBudget: number | null = null;
  let cleaned = q;

  if (budgetMatch) {
    const num = Number(budgetMatch[1]);
    const isK = Boolean(budgetMatch[2]) || num < 500;
    maxBudget = isK ? num * 1000 : num;
    cleaned = q.replace(budgetMatch[0], '').trim();
  }

  const laptops: SearchResultItem[] = TECHNO_CATALOG.filter((p) => {
    if (maxBudget !== null && p.technoPrice > maxBudget) return false;
    if (!cleaned) return true;
    const hay = `${p.name} ${p.brand} ${p.category} ${p.processor} ${p.processorGen} ${p.ramIncluded} ${p.ssdIncluded}`.toLowerCase();
    return cleaned.split(/\s+/).every((t) => hay.includes(t));
  }).map((p) => ({
    kind: 'laptop',
    id: p.id,
    title: p.name,
    subtitle: `${p.processorGen} · ${p.ramIncluded.split(' ')[0]} · ${p.ssdIncluded.split(' ')[0]}`,
    price: formatINR(p.technoPrice),
    badge: `${getSavingsPercent(p.mrp, p.technoPrice)}% OFF`,
    imageUrl: p.imageUrl,
    href: `/laptops/${p.slug}`,
  }));

  const accessories: SearchResultItem[] = ACCESSORIES_CATALOG.filter((a) => {
    if (maxBudget !== null && a.price > maxBudget) return false;
    if (!cleaned) return true;
    const hay = `${a.name} ${a.brand} ${a.category} ${a.specLine} ${a.compatibility}`.toLowerCase();
    return cleaned.split(/\s+/).every((t) => hay.includes(t));
  }).map((a) => ({
    kind: 'accessory',
    id: a.id,
    title: a.name,
    subtitle: `${a.category} · ${a.specLine}`,
    price: formatINR(a.price),
    badge: 'Accessory',
    imageUrl: a.imageUrl,
    href: '/accessories',
  }));

  const services: SearchResultItem[] = REPAIR_SERVICES.filter((s) => {
    if (maxBudget !== null) return false;
    if (!cleaned) return false;
    const hay = `${s.title} ${s.desc} repair service upgrade`.toLowerCase();
    return cleaned.split(/\s+/).every((t) => hay.includes(t));
  }).map((s) => ({
    kind: 'service',
    id: s.id,
    title: s.title,
    subtitle: `${s.turnaround} · ${s.warranty}`,
    price: s.rate,
    badge: 'Repair Lab',
    href: '/service-warranty',
  }));

  if (!q) return [...laptops.slice(0, 4), ...accessories.slice(0, 2)];
  return [...laptops, ...accessories, ...services].slice(0, 8);
}

const BRAND_ITEMS: Array<{ brand: BrandName; note: string }> = [
  { brand: 'Apple', note: 'MacBook Air M2 & Pro 14 M1 Pro' },
  { brand: 'Lenovo', note: 'ThinkPad X1 Carbon, T14 & L14' },
  { brand: 'Dell', note: 'XPS 13, Latitude 7430 & 5420' },
  { brand: 'HP', note: 'EliteBook 840 G9, ZBook & ProBook' },
  { brand: 'Asus', note: 'Zenbook 14 2.8K OLED' },
];

const USE_CASES = [
  { label: 'Coding & Engineering', query: 'Coding & Engineering' },
  { label: 'Executive Ultrabooks', query: 'Executive Ultrabooks' },
  { label: 'Creator & Workstation', query: 'Creator & Workstation' },
  { label: 'Under ₹25,000', maxPrice: 25000 },
  { label: 'Under ₹45,000', maxPrice: 45000 },
];

export function DesktopHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const hydrated = useHasHydrated();
  const searchBoxRef = useRef<HTMLDivElement>(null);

  const [query, setQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  const cart = useTechnoStore((s) => s.cart);
  const compareIds = useTechnoStore((s) => s.compareIds);
  const setCartOpen = useTechnoStore((s) => s.setCartOpen);
  const updateFilters = useTechnoStore((s) => s.updateFilters);

  const cartCount = hydrated ? cart.reduce((acc, item) => acc + item.quantity, 0) : 0;
  const compareCount = hydrated ? compareIds.length : 0;
  const searchResults = useMemo(() => searchAllStore(query), [query]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectResult = (href: string) => {
    setDropdownOpen(false);
    setQuery('');
    router.push(href);
  };

  const handleBrandJump = (brand: BrandName) => {
    updateFilters({ category: 'All Stock', brands: [brand], maxPrice: 120000, useCase: '' });
    setMegaOpen(false);
    router.push('/laptops');
  };

  return (
    <header className="hidden xl:block sticky top-0 z-40">
      {/* Top 24x7 Announcement Bar */}
      <div className="h-9 bg-[#0A0F1F] text-white border-b border-white/10">
        <div className="mx-auto flex h-full max-w-[1400px] items-center justify-center gap-4 px-6 text-xs font-medium whitespace-nowrap">
          <span className="inline-flex items-center gap-1.5 text-[#4ADE80]">
            <span className="h-2 w-2 rounded-full bg-[#4ADE80]" />
            Online Store Open 24×7
          </span>
          <span className="text-white/25">|</span>
          <span className="text-white/90">Imported Showroom Display Laptops (50–60% Off MRP)</span>
          <span className="text-white/25">|</span>
          <span className="text-white/90">Insured Pan-India Delivery</span>
          <span className="text-white/25">|</span>
          <span className="text-white/90">UPI · Cards · Easy EMI · GST Billing</span>
        </div>
      </div>

      {/* Main White Sticky Navbar */}
      <div
        className="relative h-16 bg-white/95 backdrop-blur-md border-b border-slate-200/80"
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between gap-4 px-6">
          <Link href="/" className="whitespace-nowrap shrink-0">
            <TechnoLogo variant="full" surface="light" />
          </Link>

          {/* Center Wide Polished Retail Search Bar */}
          <div ref={searchBoxRef} className="relative flex-1 max-w-md">
            <div className="flex items-center gap-2 rounded-full bg-[#F3F4F6] px-4 py-2 transition-all focus-within:bg-white focus-within:ring-2 focus-within:ring-[#1B2767]/20">
              <Search className="h-4 w-4 shrink-0 text-[#64748B]" strokeWidth={1.75} />
              <input
                type="text"
                value={query}
                onFocus={() => setDropdownOpen(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setDropdownOpen(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setDropdownOpen(false);
                  if (e.key === 'Enter' && searchResults[0]) {
                    handleSelectResult(searchResults[0].href);
                  }
                }}
                placeholder="Search laptops, MacBook, charger, SSD, repair..."
                className="w-full bg-transparent text-sm text-[#0F172A] placeholder:text-[#64748B] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="text-[#64748B] hover:text-[#0F172A]"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              )}
            </div>

            {dropdownOpen && (
              <div className="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-xl z-50">
                <div className="border-b border-[#E5E7EB] bg-[#F5F5F7] px-4 py-2 flex items-center justify-between text-xs text-[#475569]">
                  <span>
                    {query.trim()
                      ? `${searchResults.length} results across laptops, accessories & service`
                      : 'Popular laptops & accessories'}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setDropdownOpen(false);
                      updateFilters({ category: 'All Stock', brands: [], maxPrice: 120000, useCase: '' });
                      router.push('/laptops');
                    }}
                    className="font-semibold text-[#1B2767] hover:underline"
                  >
                    Browse all →
                  </button>
                </div>

                <div className="max-h-96 overflow-y-auto divide-y divide-[#E5E7EB]">
                  {searchResults.length === 0 ? (
                    <div className="p-6 text-center text-xs text-[#64748B]">
                      No matches for &ldquo;{query}&rdquo;. Try &ldquo;ThinkPad&rdquo;, &ldquo;under 35000&rdquo;, &ldquo;charger&rdquo;, or &ldquo;battery&rdquo;.
                    </div>
                  ) : (
                    searchResults.map((item) => (
                      <button
                        key={`${item.kind}-${item.id}`}
                        type="button"
                        onClick={() => handleSelectResult(item.href)}
                        className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left hover:bg-[#F5F5F7] transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {item.kind === 'service' ? (
                            <div className="flex h-11 w-14 shrink-0 items-center justify-center rounded-lg bg-[#ECFDF3] text-[#16A34A]">
                              <Wrench className="h-4 w-4" strokeWidth={1.75} />
                            </div>
                          ) : (
                            <HardwareStudioVisual
                              imageUrl={item.imageUrl}
                              label={item.title}
                              compact
                              className="h-11 w-14 shrink-0 rounded-lg"
                            />
                          )}
                          <div className="min-w-0">
                            <div className="truncate text-sm font-semibold text-[#0F172A]">
                              {item.title}
                            </div>
                            <div className="truncate text-xs text-[#64748B]">
                              {item.subtitle}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5 shrink-0 text-right">
                          <div>
                            <div className="tabular-nums text-sm font-bold text-[#0F172A]">
                              {item.price}
                            </div>
                            <div className="text-[10px] font-semibold text-[#1B2767]">
                              {item.badge}
                            </div>
                          </div>
                          <ArrowRight className="h-3.5 w-3.5 text-[#64748B]" strokeWidth={1.5} />
                        </div>
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Single-Line Navigation + Compare + Bag */}
          <div className="flex items-center gap-1 shrink-0">
            <nav className="flex items-center gap-0.5 mr-2">
              <div
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
              >
                <button
                  type="button"
                  onClick={() => setMegaOpen((prev) => !prev)}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                    pathname.startsWith('/laptops')
                      ? 'bg-[#F5F5F7] text-[#1B2767] font-semibold'
                      : 'text-[#475569] hover:text-[#0F172A] hover:bg-[#F5F5F7]'
                  }`}
                >
                  <span>Laptops</span>
                  <ChevronDown className="h-3.5 w-3.5" strokeWidth={1.6} />
                </button>
              </div>

              {[
                { href: '/accessories', label: 'Accessories' },
                { href: '/service-warranty', label: 'Service & Repair' },
                { href: '/video-demo', label: 'Live Video' },
                { href: '/track-order', label: 'Track Order' },
              ].map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-lg px-2.5 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[#F5F5F7] text-[#1B2767] font-semibold'
                        : 'text-[#475569] hover:text-[#0F172A] hover:bg-[#F5F5F7]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <Link
              href="/compare"
              aria-label="Compare laptops"
              className="relative inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-2.5 text-xs font-semibold text-[#0F172A] whitespace-nowrap shrink-0 hover:bg-[#F5F5F7] transition-colors"
            >
              <GitCompareArrows className="h-4 w-4 text-[#475569]" strokeWidth={1.6} />
              <span className="hidden 2xl:inline">Compare</span>
              {compareCount > 0 && (
                <span className="tabular-nums inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#1B2767] px-1 text-[11px] font-bold text-white">
                  {compareCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Open bag"
              className="relative inline-flex h-10 items-center gap-2 rounded-lg bg-[#1B2767] px-3.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#131C4E] transition-colors"
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
              <span>Bag</span>
              {cartCount > 0 && (
                <span className="tabular-nums inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[11px] font-bold text-[#1B2767]">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Rich Laptops Mega-Menu by Brand & Use-Case */}
        {megaOpen && (
          <div className="absolute inset-x-0 top-full border-b border-[#E5E7EB] bg-white shadow-xl">
            <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-6 px-6 py-6">
              <div className="col-span-5 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Shop Laptops by Brand
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {BRAND_ITEMS.map((b) => (
                    <button
                      key={b.brand}
                      type="button"
                      onClick={() => handleBrandJump(b.brand)}
                      className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-[#F5F5F7]/60 px-3.5 py-2.5 text-left hover:border-[#1B2767] hover:bg-white transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <Laptop className="h-4 w-4 text-[#1B2767]" strokeWidth={1.75} />
                        <div>
                          <span className="font-display block text-sm font-bold text-[#0F172A]">
                            {b.brand}
                          </span>
                          <span className="text-xs text-[#64748B]">{b.note}</span>
                        </div>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 text-[#64748B]" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="col-span-4 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Shop by Use-Case &amp; Budget
                </p>
                <div className="space-y-2">
                  {USE_CASES.map((uc) => (
                    <button
                      key={uc.label}
                      type="button"
                      onClick={() => {
                        setMegaOpen(false);
                        if (uc.maxPrice) {
                          updateFilters({ category: 'All Stock', brands: [], maxPrice: uc.maxPrice, useCase: '' });
                          router.push(`/laptops?maxPrice=${uc.maxPrice}`);
                        } else if (uc.query) {
                          updateFilters({ category: 'All Stock', brands: [], maxPrice: 120000, useCase: uc.query });
                          router.push(`/laptops?useCase=${encodeURIComponent(uc.query)}`);
                        }
                      }}
                      className="flex w-full items-center justify-between rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm font-medium text-[#0F172A] hover:border-[#1B2767] hover:bg-[#F5F5F7]"
                    >
                      <span>{uc.label}</span>
                      <span className="text-xs text-[#1B2767]">→</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="col-span-3 rounded-2xl bg-[#0A0F1F] p-5 text-white flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4ADE80]">
                    <Plug className="h-3.5 w-3.5" />
                    Laptops, Upgrades &amp; Lab
                  </span>
                  <h4 className="font-display mt-2 text-lg font-bold">
                    Need RAM/SSD Upgrades or Bulk Quotes?
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Customize RAM &amp; NVMe storage directly on any laptop page or request GST bulk pricing.
                  </p>
                </div>
                <div className="mt-4 flex flex-col gap-2">
                  <Link
                    href="/laptops"
                    onClick={() => {
                      updateFilters({ category: 'All Stock', brands: [], maxPrice: 120000, useCase: '' });
                      setMegaOpen(false);
                    }}
                    className="rounded-lg bg-white px-3.5 py-2 text-center text-xs font-semibold text-[#0F172A] hover:bg-slate-100"
                  >
                    View All 12 Laptops
                  </Link>
                  <Link
                    href="/bulk-corporate"
                    onClick={() => setMegaOpen(false)}
                    className="rounded-lg border border-white/20 px-3.5 py-2 text-center text-xs font-semibold text-white hover:bg-white/10"
                  >
                    Bulk Corporate Orders
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
