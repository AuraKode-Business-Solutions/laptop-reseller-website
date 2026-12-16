'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, Wrench, X } from 'lucide-react';
import {
  ACCESSORIES_CATALOG,
  formatINR,
  getSavingsPercent,
  REPAIR_SERVICES,
  TECHNO_CATALOG,
} from '@/data/technoCatalog';
import { useTechnoStore } from '@/store/useTechnoStore';
import { HardwareStudioVisual } from './HardwareStudioVisual';

const QUICK_PROMPTS = [
  'under 30000',
  'under 45000',
  'MacBook',
  'ThinkPad',
  'charger',
  '1TB SSD',
  'battery repair',
];

export function CommandSearchModal() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const open = useTechnoStore((s) => s.commandSearchOpen);
  const setOpen = useTechnoStore((s) => s.setCommandSearchOpen);
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const budgetMatch = q.match(/(?:under|below|max|<=?)\s*(?:₹)?\s*(\d+)\s*(k)?/);
    let maxBudget: number | null = null;
    let cleaned = q;
    if (budgetMatch) {
      const num = Number(budgetMatch[1]);
      const isK = Boolean(budgetMatch[2]) || num < 500;
      maxBudget = isK ? num * 1000 : num;
      cleaned = q.replace(budgetMatch[0], '').trim();
    }

    const laptops = TECHNO_CATALOG.filter((p) => {
      if (maxBudget !== null && p.technoPrice > maxBudget) return false;
      if (!cleaned) return true;
      const hay = `${p.name} ${p.brand} ${p.processor} ${p.processorGen} ${p.ramIncluded} ${p.ssdIncluded}`.toLowerCase();
      return cleaned.split(/\s+/).every((t) => hay.includes(t));
    }).map((p) => ({
      id: p.id,
      kind: 'laptop' as const,
      title: p.name,
      subtitle: `${p.processorGen} · ${p.ramIncluded.split(' ')[0]} · ${p.ssdIncluded.split(' ')[0]}`,
      price: formatINR(p.technoPrice),
      badge: `${getSavingsPercent(p.mrp, p.technoPrice)}% OFF`,
      imageUrl: p.imageUrl,
      href: `/laptops/${p.slug}`,
    }));

    const accessories = ACCESSORIES_CATALOG.filter((a) => {
      if (maxBudget !== null && a.price > maxBudget) return false;
      if (!cleaned) return false;
      const hay = `${a.name} ${a.category} ${a.specLine}`.toLowerCase();
      return cleaned.split(/\s+/).every((t) => hay.includes(t));
    }).map((a) => ({
      id: a.id,
      kind: 'accessory' as const,
      title: a.name,
      subtitle: a.specLine,
      price: formatINR(a.price),
      badge: 'Accessory',
      imageUrl: a.imageUrl,
      href: '/accessories',
    }));

    const services = REPAIR_SERVICES.filter((s) => {
      if (maxBudget !== null || !cleaned) return false;
      const hay = `${s.title} ${s.desc} repair service`.toLowerCase();
      return cleaned.split(/\s+/).every((t) => hay.includes(t));
    }).map((s) => ({
      id: s.id,
      kind: 'service' as const,
      title: s.title,
      subtitle: `${s.turnaround} · ${s.warranty}`,
      price: s.rate,
      badge: 'Service Lab',
      imageUrl: '',
      href: '/service-warranty',
    }));

    if (!q) return laptops.slice(0, 6);
    return [...laptops, ...accessories, ...services].slice(0, 8);
  }, [query]);

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(timer);
    }
  }, [open]);

  const navigateTo = (href: string) => {
    setOpen(false);
    setQuery('');
    router.push(href);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#0A0F1F]/45 px-4 pt-12 md:pt-20 backdrop-blur-[2px]"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[#E5E7EB] px-4 py-3.5">
              <Search className="h-4 w-4 text-[#64748B]" strokeWidth={1.75} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setOpen(false);
                  if (e.key === 'Enter' && results[0]) {
                    navigateTo(results[0].href);
                  }
                }}
                placeholder="Search laptops, MacBook, charger, SSD, repair..."
                className="w-full bg-transparent text-sm text-[#0F172A] placeholder:text-[#64748B] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-xs font-medium text-[#64748B] hover:text-[#0F172A]"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close search"
                className="rounded-lg p-1 text-[#64748B] hover:bg-[#F5F5F7]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 border-b border-[#E5E7EB] bg-[#F5F5F7] px-4 py-2.5">
              <span className="text-[11px] font-medium text-[#64748B] mr-1">Popular:</span>
              {QUICK_PROMPTS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setQuery(chip)}
                  className="rounded-full border border-[#E5E7EB] bg-white px-2.5 py-0.5 text-xs font-medium text-[#0F172A] hover:border-[#1B2767]"
                >
                  {chip}
                </button>
              ))}
            </div>

            <div className="max-h-[55vh] overflow-y-auto divide-y divide-[#E5E7EB]">
              {results.length === 0 ? (
                <div className="p-8 text-center">
                  <p className="font-display text-sm font-semibold text-[#0F172A]">
                    No matches for &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Try &ldquo;ThinkPad&rdquo;, &ldquo;under 35000&rdquo;, &ldquo;charger&rdquo;, or &ldquo;battery&rdquo;.
                  </p>
                </div>
              ) : (
                results.map((item) => (
                  <button
                    key={`${item.kind}-${item.id}`}
                    type="button"
                    onClick={() => navigateTo(item.href)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left hover:bg-[#F5F5F7] transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {item.kind === 'service' ? (
                        <div className="flex h-12 w-14 shrink-0 items-center justify-center rounded-lg bg-[#ECFDF3] text-[#16A34A]">
                          <Wrench className="h-4 w-4" strokeWidth={1.75} />
                        </div>
                      ) : (
                        <HardwareStudioVisual
                          imageUrl={item.imageUrl}
                          label={item.title}
                          compact
                          className="h-12 w-14 shrink-0 rounded-lg"
                        />
                      )}
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-[#0F172A]">
                          {item.title}
                        </div>
                        <div className="mt-0.5 truncate text-xs text-[#64748B]">
                          {item.subtitle}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 text-right">
                      <div>
                        <div className="tabular-nums text-sm font-bold text-[#0F172A]">
                          {item.price}
                        </div>
                        <div className="text-[11px] font-semibold text-[#1B2767]">
                          {item.badge}
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-[#64748B]" strokeWidth={1.5} />
                    </div>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
