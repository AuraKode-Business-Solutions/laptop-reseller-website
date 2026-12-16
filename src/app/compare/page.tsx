'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  GitCompareArrows,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import {
  formatINR,
  getSavingsPercent,
  TECHNO_CATALOG,
  type Product,
} from '@/data/technoCatalog';
import { useTechnoStore } from '@/store/useTechnoStore';
import { useHasHydrated } from '@/hooks/useHasHydrated';
import { HardwareStudioVisual } from '@/components/HardwareStudioVisual';

interface SpecRowDef {
  key: string;
  label: string;
  getValue: (p: Product) => string;
}

const COMPARE_ROWS: SpecRowDef[] = [
  { key: 'price', label: 'Price', getValue: (p) => formatINR(p.technoPrice) },
  {
    key: 'savings',
    label: 'Savings vs. MRP',
    getValue: (p) => `${getSavingsPercent(p.mrp, p.technoPrice)}% off (${formatINR(p.mrp - p.technoPrice)} saved)`,
  },
  { key: 'cpuTier', label: 'Performance Tier', getValue: (p) => p.cpuBenchmarkTier },
  { key: 'processor', label: 'Processor', getValue: (p) => p.processor },
  {
    key: 'ram',
    label: 'Memory (RAM)',
    getValue: (p) =>
      `${p.ramIncluded} (${p.ramUpgradable ? 'Upgradable to 32GB+' : 'Factory Fixed'})`,
  },
  {
    key: 'ssd',
    label: 'Storage',
    getValue: (p) =>
      `${p.ssdIncluded} (${p.ssdUpgradable ? 'Upgradable to 1TB' : 'Factory Fixed'})`,
  },
  { key: 'display', label: 'Display', getValue: (p) => p.display },
  { key: 'weight', label: 'Weight & Build', getValue: (p) => p.weight },
  { key: 'ports', label: 'Ports', getValue: (p) => p.ports },
  {
    key: 'cycles',
    label: 'Battery Health & Cycles',
    getValue: (p) => `${p.diagnostics.batteryHealthPct}% · ${p.diagnostics.chargeCycles} Cycles`,
  },
  { key: 'useCase', label: 'Best For', getValue: (p) => p.recommendedUseCase },
];

export default function ComparePage() {
  const hydrated = useHasHydrated();
  const compareIds = useTechnoStore((s) => s.compareIds);
  const toggleCompare = useTechnoStore((s) => s.toggleCompare);
  const removeCompare = useTechnoStore((s) => s.removeCompare);
  const addToCart = useTechnoStore((s) => s.addToCart);

  const [diffOnly, setDiffOnly] = useState(false);
  const [mobileSlotA, setMobileSlotA] = useState(0);
  const [mobileSlotB, setMobileSlotB] = useState(1);

  const products = useMemo(() => {
    if (!hydrated) return [];
    return compareIds
      .map((id) => TECHNO_CATALOG.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p));
  }, [hydrated, compareIds]);

  const availableToAdd = TECHNO_CATALOG.filter((p) => !compareIds.includes(p.id));

  const visibleRows = useMemo(() => {
    if (!diffOnly || products.length < 2) return COMPARE_ROWS;
    return COMPARE_ROWS.filter((row) => {
      const vals = products.map((p) => row.getValue(p));
      return new Set(vals).size > 1;
    });
  }, [diffOnly, products]);

  const mobileProductA = products[mobileSlotA] ?? products[0];
  const mobileProductB = products[mobileSlotB] ?? products[1] ?? products[0];

  return (
    <div className="mx-auto max-w-[1400px] px-4 sm:px-6 py-8 md:py-10 pb-14">
      <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
            Compare Laptops ({products.length}/3)
          </h1>
          <p className="mt-1 text-sm text-[#475569]">
            Compare processors, upgradability, battery cycles, and savings side-by-side.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A]">
            <input
              type="checkbox"
              checked={diffOnly}
              onChange={(e) => setDiffOnly(e.target.checked)}
              className="h-4 w-4 accent-[#1B2767]"
            />
            Highlight Differences
          </label>

          {products.length < 3 && (
            <select
              value=""
              onChange={(e) => {
                if (e.target.value) toggleCompare(e.target.value);
              }}
              className="rounded-lg border border-[#1B2767] bg-white px-3 py-2 text-xs font-semibold text-[#1B2767] focus:outline-none"
            >
              <option value="">+ Add Laptop to Compare</option>
              {availableToAdd.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.shortName} ({formatINR(p.technoPrice)})
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {products.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#E5E7EB] bg-[#F5F5F7] p-12 text-center">
          <GitCompareArrows className="mx-auto h-10 w-10 text-[#64748B]" strokeWidth={1.5} />
          <h2 className="font-display mt-3 text-lg font-bold text-[#0F172A]">
            No laptops selected yet
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Select up to 3 laptops from the showroom catalog to compare specs side-by-side.
          </p>
          <Link
            href="/laptops"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#1B2767] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#131C4E]"
          >
            Browse Showroom Laptops
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </div>
      ) : (
        <>
          <div className="hidden md:block overflow-x-auto rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
            <table className="w-full min-w-[760px] table-fixed border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E5E7EB] align-top">
                  <th className="w-52 p-5 bg-[#F5F5F7]">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                      Specifications
                    </span>
                    <p className="mt-2 text-xs font-normal text-[#475569]">
                      Comparing {visibleRows.length} laptop parameters.
                    </p>
                  </th>

                  {products.map((p) => (
                    <th key={p.id} className="p-5 border-l border-[#E5E7EB]">
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <span className="rounded-full bg-[#ECFDF3] px-2.5 py-0.5 text-[11px] font-semibold text-[#14532D]">
                          {p.diagnostics.cosmeticGrade}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeCompare(p.id)}
                          aria-label={`Remove ${p.shortName}`}
                          className="rounded p-1 text-[#64748B] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                        </button>
                      </div>

                      <HardwareStudioVisual
                        visualType={p.visualType}
                        imageUrl={p.imageUrl}
                        label={p.shortName}
                        className="h-36"
                      />

                      <Link
                        href={`/laptops/${p.slug}`}
                        className="font-display mt-3 block text-base font-bold text-[#0F172A] hover:text-[#1B2767]"
                      >
                        {p.name}
                      </Link>
                      <div className="tabular-nums mt-1 text-lg font-bold text-[#0F172A]">
                        {formatINR(p.technoPrice)}
                        <span className="ml-2 text-xs font-normal text-[#64748B] line-through">
                          {formatINR(p.mrp)}
                        </span>
                      </div>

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
                        className="mt-3 w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1B2767] py-2 text-xs font-semibold text-white hover:bg-[#131C4E]"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.75} />
                        Add to Bag
                      </button>
                    </th>
                  ))}

                  {products.length < 3 && (
                    <th className="p-5 border-l border-[#E5E7EB] align-middle text-center bg-[#F5F5F7]/50">
                      <div className="mx-auto max-w-[200px] space-y-3">
                        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-dashed border-[#1B2767] text-[#1B2767]">
                          <Plus className="h-5 w-5" strokeWidth={1.5} />
                        </div>
                        <p className="text-xs font-medium text-[#475569]">
                          Add a 3rd laptop to compare
                        </p>
                        <select
                          value=""
                          onChange={(e) => {
                            if (e.target.value) toggleCompare(e.target.value);
                          }}
                          className="w-full rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-2 text-xs font-medium text-[#0F172A]"
                        >
                          <option value="">Select laptop...</option>
                          {availableToAdd.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.shortName}
                            </option>
                          ))}
                        </select>
                      </div>
                    </th>
                  )}
                </tr>
              </thead>

              <tbody className="divide-y divide-[#E5E7EB] text-xs">
                {visibleRows.map((row) => (
                  <tr key={row.key} className="hover:bg-[#F5F5F7]/50">
                    <td className="bg-[#F5F5F7] px-5 py-3.5 font-semibold text-[#0F172A]">
                      {row.label}
                    </td>
                    {products.map((p) => (
                      <td
                        key={p.id}
                        className={`border-l border-[#E5E7EB] px-5 py-3.5 ${
                          row.key === 'price'
                            ? 'tabular-nums font-bold text-[#0F172A]'
                            : row.key === 'savings'
                              ? 'font-semibold text-[#DC2626]'
                              : row.key === 'useCase'
                                ? 'font-semibold text-[#16A34A]'
                                : 'text-[#475569]'
                        }`}
                      >
                        {row.getValue(p)}
                      </td>
                    ))}
                    {products.length < 3 && <td className="border-l border-[#E5E7EB] bg-[#F5F5F7]/30" />}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden space-y-4">
            {products.length >= 2 && (
              <div className="grid grid-cols-2 gap-2.5 rounded-xl border border-[#E5E7EB] bg-white p-3">
                <div>
                  <label className="text-[11px] font-semibold text-[#1B2767]">Laptop A</label>
                  <select
                    value={mobileSlotA}
                    onChange={(e) => setMobileSlotA(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-[#E5E7EB] bg-[#F5F5F7] px-2 py-1.5 text-xs font-semibold text-[#0F172A]"
                  >
                    {products.map((p, idx) => (
                      <option key={p.id} value={idx}>
                        {p.shortName}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-[#16A34A]">Laptop B</label>
                  <select
                    value={mobileSlotB}
                    onChange={(e) => setMobileSlotB(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-[#E5E7EB] bg-[#F5F5F7] px-2 py-1.5 text-xs font-semibold text-[#0F172A]"
                  >
                    {products.map((p, idx) => (
                      <option key={p.id} value={idx}>
                        {p.shortName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            <div className="space-y-3">
              {visibleRows.map((row) => (
                <div
                  key={row.key}
                  className="rounded-xl border border-[#E5E7EB] bg-white p-4 space-y-2.5"
                >
                  <div className="text-xs font-bold text-[#0F172A]">{row.label}</div>
                  <div className="grid grid-cols-1 gap-2">
                    <div className="rounded-lg bg-[#F5F5F7] p-2.5">
                      <span className="block text-[11px] font-semibold text-[#1B2767]">
                        {mobileProductA.shortName}
                      </span>
                      <span className="text-xs font-medium text-[#0F172A]">
                        {row.getValue(mobileProductA)}
                      </span>
                    </div>
                    {products.length >= 2 && mobileProductB.id !== mobileProductA.id && (
                      <div className="rounded-lg bg-[#ECFDF3] p-2.5">
                        <span className="block text-[11px] font-semibold text-[#14532D]">
                          {mobileProductB.shortName}
                        </span>
                        <span className="text-xs font-medium text-[#0F172A]">
                          {row.getValue(mobileProductB)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
