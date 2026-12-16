'use client';

import React, { useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Check,
  GitCompareArrows,
  LayoutGrid,
  List,
  RotateCcw,
  ShoppingBag,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  formatINR,
  getSavingsPercent,
  TECHNO_CATALOG,
  type ProductCategory,
} from '@/data/technoCatalog';
import { useTechnoStore } from '@/store/useTechnoStore';
import { useHasHydrated } from '@/hooks/useHasHydrated';
import { AdaptiveFilterPanel } from './AdaptiveFilterPanel';
import { ProductCard } from './ProductCard';

const CATEGORY_TABS: Array<ProductCategory | 'All Stock'> = [
  'All Stock',
  'Business Ultrabooks',
  'Apple MacBooks',
  'Creator & Workstation',
  'Student & Coding',
];

const BUDGET_PILLS = [
  { label: 'Under ₹25,000', maxPrice: 25000 },
  { label: 'Under ₹35,000', maxPrice: 35000 },
  { label: 'Under ₹45,000', maxPrice: 45000 },
  { label: 'All Budgets', maxPrice: 120000 },
];

export function CatalogClient() {
  const searchParams = useSearchParams();
  const hydrated = useHasHydrated();

  const filters = useTechnoStore((s) => s.filters);
  const updateFilters = useTechnoStore((s) => s.updateFilters);
  const resetFilters = useTechnoStore((s) => s.resetFilters);
  const setFilterSheetOpen = useTechnoStore((s) => s.setFilterSheetOpen);
  const compareIds = useTechnoStore((s) => s.compareIds);
  const toggleCompare = useTechnoStore((s) => s.toggleCompare);
  const addToCart = useTechnoStore((s) => s.addToCart);

  useEffect(() => {
    const catParam = searchParams.get('category') as ProductCategory | null;
    const maxPriceParam = searchParams.get('maxPrice');
    const useCaseParam = searchParams.get('useCase');

    if (catParam && CATEGORY_TABS.includes(catParam)) {
      updateFilters({ category: catParam });
    }
    if (maxPriceParam && !Number.isNaN(Number(maxPriceParam))) {
      updateFilters({ maxPrice: Number(maxPriceParam) });
    }
    if (useCaseParam !== null) {
      updateFilters({ useCase: useCaseParam });
    }
  }, [searchParams, updateFilters]);

  const filteredProducts = useMemo(() => {
    const list = TECHNO_CATALOG.filter((p) => {
      if (filters.category !== 'All Stock' && p.category !== filters.category) return false;
      if (filters.brands.length > 0 && !filters.brands.includes(p.brand)) return false;
      if (filters.processors.length > 0 && !filters.processors.includes(p.processorTier)) {
        return false;
      }
      if (filters.screenSizes.length > 0 && !filters.screenSizes.includes(p.screenSizeGroup)) {
        return false;
      }
      if (filters.rams.length > 0) {
        const supportsRam =
          filters.rams.includes(p.ramGb) ||
          (filters.rams.includes(32) && p.ramUpgrades.some((r) => r.specValue.includes('32GB')));
        if (!supportsRam) return false;
      }
      if (filters.ssds.length > 0) {
        const supportsSsd =
          filters.ssds.includes(p.ssdGb) ||
          (filters.ssds.includes(1024) && p.ssdUpgrades.some((s) => s.specValue.includes('1TB')));
        if (!supportsSsd) return false;
      }
      if (p.technoPrice > filters.maxPrice) return false;
      if (filters.onlyReadyDispatch && !p.readyForDispatch) return false;
      if (filters.useCase && !p.useCaseTags.includes(filters.useCase)) return false;
      return true;
    });

    const sorted = [...list];
    if (filters.sortBy === 'price-asc') {
      sorted.sort((a, b) => a.technoPrice - b.technoPrice);
    } else if (filters.sortBy === 'price-desc') {
      sorted.sort((a, b) => b.technoPrice - a.technoPrice);
    } else if (filters.sortBy === 'savings-desc') {
      sorted.sort(
        (a, b) => getSavingsPercent(b.mrp, b.technoPrice) - getSavingsPercent(a.mrp, a.technoPrice)
      );
    } else {
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return sorted;
  }, [filters]);

  const activeFilterCount =
    filters.brands.length +
    filters.processors.length +
    filters.rams.length +
    filters.ssds.length +
    filters.screenSizes.length +
    (filters.maxPrice < 120000 ? 1 : 0) +
    (filters.onlyReadyDispatch ? 1 : 0) +
    (filters.useCase ? 1 : 0);

  return (
    <div className="mx-auto max-w-[1400px] px-4 sm:px-6 py-6 md:py-10 pb-14">
      <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
            Imported Showroom Laptops
          </h1>
          <p className="mt-1 text-sm text-[#475569]">
            Every laptop passes 40 hardware checks, includes its original charger, and ships insured across India.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setFilterSheetOpen(true)}
            className="xl:hidden inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A]"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#1B2767]" strokeWidth={1.75} />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="tabular-nums rounded-full bg-[#1B2767] px-1.5 py-0.5 text-[10px] text-white">
                {activeFilterCount}
              </span>
            )}
          </button>

          <select
            value={filters.sortBy}
            onChange={(e) =>
              updateFilters({
                sortBy: e.target.value as typeof filters.sortBy,
              })
            }
            className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs font-medium text-[#0F172A] focus:border-[#1B2767] focus:outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="savings-desc">Biggest Discount</option>
          </select>

          <div className="hidden xl:inline-flex items-center rounded-lg border border-[#E5E7EB] bg-[#F5F5F7] p-0.5">
            <button
              type="button"
              onClick={() => updateFilters({ viewMode: 'grid' })}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                filters.viewMode === 'grid'
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.6} />
              Grid
            </button>
            <button
              type="button"
              onClick={() => updateFilters({ viewMode: 'table' })}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                filters.viewMode === 'table'
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              <List className="h-3.5 w-3.5" strokeWidth={1.6} />
              Spec Table
            </button>
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="mb-4 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {CATEGORY_TABS.map((cat) => {
          const active = filters.category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => updateFilters({ category: cat })}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                active
                  ? 'bg-[#1B2767] text-white'
                  : 'bg-[#F5F5F7] text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Tablet & Mobile Quick Budget Strip */}
      <div className="xl:hidden mb-5 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {BUDGET_PILLS.map((pill) => {
          const active = filters.maxPrice === pill.maxPrice;
          return (
            <button
              key={pill.label}
              type="button"
              onClick={() => updateFilters({ maxPrice: pill.maxPrice })}
              className={`shrink-0 rounded-lg border px-3 py-1.5 text-xs font-medium ${
                active
                  ? 'border-[#1B2767] bg-[#1B2767]/5 text-[#1B2767]'
                  : 'border-[#E5E7EB] bg-white text-[#475569]'
              }`}
            >
              {pill.label}
            </button>
          );
        })}
      </div>

      {filters.useCase && (
        <div className="mb-5 flex items-center gap-2">
          <span className="text-xs text-[#64748B]">Filtered by:</span>
          <button
            type="button"
            onClick={() => updateFilters({ useCase: '' })}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] px-3 py-1 text-xs font-semibold text-[#1B2767]"
          >
            {filters.useCase}
            <X className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>
      )}

      <div className="flex items-start gap-6">
        <AdaptiveFilterPanel />

        <div className="flex-1 min-w-0">
          <div className="mb-3 flex items-center justify-between text-xs text-[#64748B]">
            <span>
              Showing <strong className="text-[#0F172A]">{filteredProducts.length}</strong> of{' '}
              {TECHNO_CATALOG.length} showroom laptops
            </span>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 font-semibold text-[#1B2767] hover:underline"
              >
                <RotateCcw className="h-3 w-3" strokeWidth={1.5} />
                Clear filters
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#E5E7EB] bg-[#F5F5F7] p-12 text-center">
              <p className="font-display text-lg font-bold text-[#0F172A]">
                No laptops match those exact filters
              </p>
              <p className="mt-1 text-sm text-[#475569]">
                Try raising your budget slider or clearing brand and CPU selections.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 rounded-lg bg-[#1B2767] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#131C4E]"
              >
                Reset Filters
              </button>
            </div>
          ) : filters.viewMode === 'table' ? (
            <>
              <div className="hidden xl:block overflow-x-auto rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F5F5F7] text-xs font-semibold text-[#475569]">
                      <th className="py-3 px-4">Laptop Model</th>
                      <th className="py-3 px-3">Processor</th>
                      <th className="py-3 px-3">RAM / SSD</th>
                      <th className="py-3 px-3">Screen</th>
                      <th className="py-3 px-3">Battery</th>
                      <th className="py-3 px-3">Savings</th>
                      <th className="py-3 px-3">Price</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7EB] text-xs">
                    {filteredProducts.map((p) => {
                      const savingsPct = getSavingsPercent(p.mrp, p.technoPrice);
                      const isCompared = hydrated && compareIds.includes(p.id);
                      return (
                        <tr key={p.id} className="hover:bg-[#F5F5F7]/60 transition-colors">
                          <td className="py-3.5 px-4">
                            <Link
                              href={`/laptops/${p.slug}`}
                              className="font-display font-bold text-sm text-[#0F172A] hover:text-[#1B2767]"
                            >
                              {p.name}
                            </Link>
                            <div className="mt-0.5 text-[11px] text-[#16A34A]">
                              {p.stockCount} ready today
                            </div>
                          </td>
                          <td className="py-3.5 px-3 text-[#475569]">
                            {p.processorTier} {p.processorGen}
                          </td>
                          <td className="py-3.5 px-3 text-[#475569]">
                            {p.ramIncluded.split(' ')[0]} / {p.ssdIncluded.split(' ')[0]}
                          </td>
                          <td className="tabular-nums py-3.5 px-3 text-[#475569]">
                            {p.screenSizeGroup}
                          </td>
                          <td className="tabular-nums py-3.5 px-3 text-[#0F172A]">
                            {p.diagnostics.batteryHealthPct}% ({p.diagnostics.chargeCycles} cyc)
                          </td>
                          <td className="py-3.5 px-3">
                            <span className="rounded-full bg-[#FEF2F2] px-2 py-0.5 font-bold text-[#DC2626]">
                              {savingsPct}% OFF
                            </span>
                          </td>
                          <td className="tabular-nums py-3.5 px-3">
                            <div className="font-bold text-sm text-[#0F172A]">
                              {formatINR(p.technoPrice)}
                            </div>
                            <div className="text-[11px] text-[#64748B] line-through">
                              {formatINR(p.mrp)}
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => toggleCompare(p.id)}
                                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                                  isCompared
                                    ? 'border-[#1B2767] bg-[#1B2767] text-white'
                                    : 'border-[#E5E7EB] bg-white text-[#475569] hover:text-[#0F172A]'
                                }`}
                              >
                                {isCompared ? (
                                  <Check className="h-3 w-3" strokeWidth={2} />
                                ) : (
                                  <GitCompareArrows className="h-3 w-3" strokeWidth={1.5} />
                                )}
                                Compare
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  addToCart({
                                    configKey: `${p.id}__base__6-month`,
                                    productId: p.id,
                                    slug: p.slug,
                                    sku: p.sku,
                                    name: p.name,
                                    shortName: p.shortName,
                                    visualType: p.visualType,
                                    imageUrl: p.imageUrl,
                                    ramLabel: p.ramIncluded,
                                    ssdLabel: p.ssdIncluded,
                                    warrantyTier: '6-month',
                                    warrantyLabel: '6-Month Store Testing Warranty',
                                    unitPrice: p.technoPrice,
                                    mrp: p.mrp,
                                  })
                                }
                                className="inline-flex items-center gap-1 rounded-lg bg-[#1B2767] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#131C4E]"
                              >
                                <ShoppingBag className="h-3 w-3" strokeWidth={1.75} />
                                Add
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="xl:hidden grid grid-cols-1 gap-4 md:grid-cols-2">
                {filteredProducts.map((product) => (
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
            </>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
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
          )}
        </div>
      </div>
    </div>
  );
}
