'use client';

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import {
  formatINR,
  type BrandName,
  type ScreenSizeGroup,
} from '@/data/technoCatalog';
import { useTechnoStore } from '@/store/useTechnoStore';
import { useViewportMode } from '@/hooks/useViewportMode';

const BRANDS: BrandName[] = ['Apple', 'Lenovo', 'Dell', 'HP', 'Asus'];
const PROCESSORS: Array<'i5' | 'i7' | 'Ryzen' | 'Apple M'> = ['i5', 'i7', 'Ryzen', 'Apple M'];
const RAM_OPTIONS: Array<8 | 16 | 32> = [8, 16, 32];
const SSD_OPTIONS: Array<256 | 512 | 1024> = [256, 512, 1024];
const SCREEN_SIZES: ScreenSizeGroup[] = ['13"', '14"', '15.6"'];

function FilterFacetsContent({ onClose }: { onClose?: () => void }) {
  const filters = useTechnoStore((s) => s.filters);
  const updateFilters = useTechnoStore((s) => s.updateFilters);
  const toggleArrayFilter = useTechnoStore((s) => s.toggleArrayFilter);
  const resetFilters = useTechnoStore((s) => s.resetFilters);

  return (
    <div className="space-y-5 text-[#0F172A]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-[#1B2767]" strokeWidth={1.75} />
          <h3 className="font-display text-sm font-bold text-[#0F172A]">Laptop Filters</h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B] hover:text-[#1B2767]"
          >
            <RotateCcw className="h-3 w-3" strokeWidth={1.5} />
            Reset
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close filters"
              className="rounded-lg border border-[#E5E7EB] p-1.5 text-[#64748B]"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          )}
        </div>
      </div>

      {/* Price Slider */}
      <div className="border-t border-[#E5E7EB] pt-4">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-[#0F172A]">Max Budget</span>
          <span className="tabular-nums font-bold text-[#1B2767]">
            {formatINR(filters.maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={20000}
          max={120000}
          step={2500}
          value={filters.maxPrice}
          onChange={(e) => updateFilters({ maxPrice: Number(e.target.value) })}
          className="mt-2.5 w-full accent-[#1B2767]"
        />
        <div className="tabular-nums mt-1 flex justify-between text-[11px] text-[#64748B]">
          <span>₹20,000</span>
          <span>₹1,20,000</span>
        </div>
      </div>

      {/* Brand */}
      <div className="border-t border-[#E5E7EB] pt-4">
        <p className="text-xs font-semibold text-[#0F172A] mb-2.5">Brand</p>
        <div className="flex flex-wrap gap-1.5">
          {BRANDS.map((brand) => {
            const active = filters.brands.includes(brand);
            return (
              <button
                key={brand}
                type="button"
                onClick={() => toggleArrayFilter('brands', brand)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[#1B2767] bg-[#1B2767] text-white'
                    : 'border-[#E5E7EB] bg-white text-[#475569] hover:border-[#0F172A]'
                }`}
              >
                {brand}
              </button>
            );
          })}
        </div>
      </div>

      {/* Processor */}
      <div className="border-t border-[#E5E7EB] pt-4">
        <p className="text-xs font-semibold text-[#0F172A] mb-2.5">Processor</p>
        <div className="grid grid-cols-2 gap-1.5">
          {PROCESSORS.map((cpu) => {
            const active = filters.processors.includes(cpu);
            return (
              <button
                key={cpu}
                type="button"
                onClick={() => toggleArrayFilter('processors', cpu)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[#1B2767] bg-[#1B2767] text-white'
                    : 'border-[#E5E7EB] bg-white text-[#475569] hover:border-[#0F172A]'
                }`}
              >
                {cpu}
              </button>
            );
          })}
        </div>
      </div>

      {/* Screen Size */}
      <div className="border-t border-[#E5E7EB] pt-4">
        <p className="text-xs font-semibold text-[#0F172A] mb-2.5">Screen Size</p>
        <div className="flex gap-2">
          {SCREEN_SIZES.map((sz) => {
            const active = filters.screenSizes.includes(sz);
            return (
              <button
                key={sz}
                type="button"
                onClick={() => toggleArrayFilter('screenSizes', sz)}
                className={`tabular-nums flex-1 rounded-lg border py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[#1B2767] bg-[#1B2767] text-white'
                    : 'border-[#E5E7EB] bg-white text-[#475569] hover:border-[#0F172A]'
                }`}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </div>

      {/* RAM */}
      <div className="border-t border-[#E5E7EB] pt-4">
        <p className="text-xs font-semibold text-[#0F172A] mb-2.5">Memory (RAM)</p>
        <div className="flex gap-2">
          {RAM_OPTIONS.map((ram) => {
            const active = filters.rams.includes(ram);
            return (
              <button
                key={ram}
                type="button"
                onClick={() => toggleArrayFilter('rams', ram)}
                className={`tabular-nums flex-1 rounded-lg border py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[#1B2767] bg-[#1B2767] text-white'
                    : 'border-[#E5E7EB] bg-white text-[#475569] hover:border-[#0F172A]'
                }`}
              >
                {ram}GB
              </button>
            );
          })}
        </div>
      </div>

      {/* SSD */}
      <div className="border-t border-[#E5E7EB] pt-4">
        <p className="text-xs font-semibold text-[#0F172A] mb-2.5">NVMe Storage</p>
        <div className="flex gap-2">
          {SSD_OPTIONS.map((ssd) => {
            const active = filters.ssds.includes(ssd);
            return (
              <button
                key={ssd}
                type="button"
                onClick={() => toggleArrayFilter('ssds', ssd)}
                className={`tabular-nums flex-1 rounded-lg border py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[#1B2767] bg-[#1B2767] text-white'
                    : 'border-[#E5E7EB] bg-white text-[#475569] hover:border-[#0F172A]'
                }`}
              >
                {ssd === 1024 ? '1TB' : `${ssd}GB`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Ready Today */}
      <div className="border-t border-[#E5E7EB] pt-4">
        <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl bg-[#ECFDF3] p-3">
          <div>
            <span className="block text-xs font-semibold text-[#14532D]">
              In-Stock Ready Today
            </span>
            <span className="block text-[11px] text-[#16A34A]">
              40-point checked in Siliguri
            </span>
          </div>
          <input
            type="checkbox"
            checked={filters.onlyReadyDispatch}
            onChange={(e) => updateFilters({ onlyReadyDispatch: e.target.checked })}
            className="h-4 w-4 accent-[#16A34A]"
          />
        </label>
      </div>
    </div>
  );
}

export function AdaptiveFilterPanel() {
  const mode = useViewportMode();
  const filterSheetOpen = useTechnoStore((s) => s.filterSheetOpen);
  const setFilterSheetOpen = useTechnoStore((s) => s.setFilterSheetOpen);

  return (
    <>
      <aside className="hidden xl:block w-68 shrink-0">
        <div className="sticky top-28 rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
          <FilterFacetsContent />
        </div>
      </aside>

      <AnimatePresence>
        {filterSheetOpen && mode !== 'desktop' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0A0F1F]/45 backdrop-blur-[2px]"
            onClick={() => setFilterSheetOpen(false)}
          >
            {mode === 'mobile' ? (
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', stiffness: 340, damping: 34 }}
                drag="y"
                dragConstraints={{ top: 0 }}
                dragElastic={0.15}
                onDragEnd={(_, info) => {
                  if (info.offset.y > 120 || info.velocity.y > 500) {
                    setFilterSheetOpen(false);
                  }
                }}
                onClick={(e) => e.stopPropagation()}
                className="fixed inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-2xl border-t border-[#E5E7EB] bg-white px-5 pb-8 pt-3 shadow-2xl"
              >
                <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-slate-300" />
                <FilterFacetsContent onClose={() => setFilterSheetOpen(false)} />
                <button
                  type="button"
                  onClick={() => setFilterSheetOpen(false)}
                  className="mt-6 w-full rounded-xl bg-[#1B2767] py-3 text-sm font-semibold text-white"
                >
                  Apply Filters
                </button>
              </motion.div>
            ) : (
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                onClick={(e) => e.stopPropagation()}
                className="fixed inset-y-0 right-0 w-full max-w-sm overflow-y-auto border-l border-[#E5E7EB] bg-white p-6 shadow-2xl"
              >
                <FilterFacetsContent onClose={() => setFilterSheetOpen(false)} />
                <button
                  type="button"
                  onClick={() => setFilterSheetOpen(false)}
                  className="mt-6 w-full rounded-xl bg-[#1B2767] py-3 text-sm font-semibold text-white"
                >
                  Show Matching Laptops
                </button>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
