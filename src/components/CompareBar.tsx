'use client';

import React from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, GitCompareArrows, X } from 'lucide-react';
import { formatINR, TECHNO_CATALOG } from '@/data/technoCatalog';
import { useTechnoStore } from '@/store/useTechnoStore';
import { useHasHydrated } from '@/hooks/useHasHydrated';

export function CompareBar() {
  const hydrated = useHasHydrated();
  const compareIds = useTechnoStore((s) => s.compareIds);
  const removeCompare = useTechnoStore((s) => s.removeCompare);
  const clearCompare = useTechnoStore((s) => s.clearCompare);
  const compareToast = useTechnoStore((s) => s.compareToast);
  const clearCompareToast = useTechnoStore((s) => s.clearCompareToast);

  const selectedProducts = hydrated
    ? compareIds
        .map((id) => TECHNO_CATALOG.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p))
    : [];

  return (
    <>
      <AnimatePresence>
        {compareToast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-24 right-6 z-50 flex items-center gap-3 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-medium text-[#111827] shadow-lg"
          >
            <span>{compareToast}</span>
            <button
              type="button"
              onClick={clearCompareToast}
              className="rounded p-0.5 text-[#6B7280] hover:bg-[#F4F5F7]"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clean Light Retail Floating Compare Dock */}
      <AnimatePresence>
        {selectedProducts.length > 0 && (
          <motion.div
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 90, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 340, damping: 32 }}
            className="hidden md:block fixed bottom-4 left-1/2 md:left-[calc(50%+36px)] xl:left-1/2 z-30 w-[calc(100%-3rem)] md:w-[calc(100%-112px)] max-w-4xl -translate-x-1/2"
          >
            <div className="flex items-center justify-between gap-4 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-[#111827] shadow-[0_12px_36px_rgba(17,24,39,0.12)]">
              <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar">
                <div className="flex items-center gap-2 shrink-0 pr-2.5 border-r border-[#E5E7EB]">
                  <GitCompareArrows className="h-4 w-4 text-[#1B2767]" strokeWidth={1.75} />
                  <span className="tabular-nums text-xs font-bold text-[#1B2767]">
                    {selectedProducts.length}/3
                  </span>
                </div>

                {selectedProducts.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-[#F4F5F7] px-2.5 py-1.5 shrink-0"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#111827] truncate max-w-[140px]">
                        {item.shortName}
                      </div>
                      <div className="tabular-nums text-[11px] font-medium text-[#4B5563]">
                        {formatINR(item.technoPrice)}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeCompare(item.id)}
                      aria-label={`Remove ${item.shortName} from comparison`}
                      className="rounded p-0.5 text-[#6B7280] hover:bg-white hover:text-[#111827]"
                    >
                      <X className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={clearCompare}
                  className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#6B7280] hover:bg-[#F4F5F7] hover:text-[#111827]"
                >
                  Clear
                </button>
                <Link
                  href="/compare"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#1B2767] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-[#131C4E]"
                >
                  Compare Specs
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
