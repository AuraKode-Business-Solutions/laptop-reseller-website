'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import { Check, Plug, ShoppingBag } from 'lucide-react';
import {
  ACCESSORIES_CATALOG,
  formatINR,
  getSavingsPercent,
  type AccessoryCategory,
} from '@/data/technoCatalog';
import { useTechnoStore } from '@/store/useTechnoStore';

const ACCESSORY_TABS: Array<AccessoryCategory | 'All Accessories'> = [
  'All Accessories',
  'Chargers & Adapters',
  'RAM & SSD Upgrades',
  'Docks & Hubs',
  'Bags & Sleeves',
  'Keyboards & Mice',
];

export default function AccessoriesPage() {
  const [activeTab, setActiveTab] = useState<AccessoryCategory | 'All Accessories'>(
    'All Accessories'
  );
  const addToCart = useTechnoStore((s) => s.addToCart);

  const items = useMemo(() => {
    if (activeTab === 'All Accessories') return ACCESSORIES_CATALOG;
    return ACCESSORIES_CATALOG.filter((a) => a.category === activeTab);
  }, [activeTab]);

  return (
    <div className="pb-16">
      {/* Dark Studio Banner */}
      <section className="mx-auto max-w-[1400px] px-4 sm:px-6 pt-4">
        <div className="studio-spotlight rounded-3xl p-6 sm:p-10 text-white">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#4ADE80]">
              <Plug className="h-3.5 w-3.5" strokeWidth={1.75} />
              Genuine Laptop Add-Ons &amp; Upgrades
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
              Laptop Accessories, OEM Chargers &amp; NVMe Upgrades
            </h1>
            <p className="text-sm sm:text-base text-slate-300">
              Original 65W/67W Type-C &amp; MagSafe power adapters, Crucial RAM kits, Samsung Gen4 NVMe drives, aluminum stands, and travel protection—ready to ship pan-India.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 mt-8">
        {/* Category Filter Tabs */}
        <div className="mb-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {ACCESSORY_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-[#1B2767] text-white'
                    : 'bg-[#F5F5F7] text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Accessories Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((acc) => {
            const pct = getSavingsPercent(acc.mrp, acc.price);
            return (
              <article
                key={acc.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.06)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(15,23,42,0.09)]"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F5F5F7]">
                    <Image
                      src={acc.imageUrl}
                      alt={acc.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 320px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-[#0F172A]">
                      {acc.category}
                    </span>
                  </div>

                  <div className="mt-3.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      {acc.brand}
                    </p>
                    <h2 className="font-display mt-1 text-base font-bold text-[#0F172A]">
                      {acc.name}
                    </h2>
                    <p className="mt-1 text-xs text-[#475569]">{acc.specLine}</p>
                    <p className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-[#16A34A]">
                      <Check className="h-3.5 w-3.5" strokeWidth={2} />
                      {acc.warranty}
                    </p>
                    <p className="mt-1 text-[11px] text-[#64748B]">
                      Fits: {acc.compatibility}
                    </p>
                  </div>
                </div>

                <div className="mt-4 border-t border-[#E5E7EB] pt-3.5 flex items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="tabular-nums text-lg font-bold text-[#0F172A]">
                        {formatINR(acc.price)}
                      </span>
                      <span className="rounded-full bg-[#FEF2F2] px-1.5 py-0.5 text-[10px] font-bold text-[#DC2626]">
                        {pct}% OFF
                      </span>
                    </div>
                    <div className="tabular-nums text-xs text-[#64748B] line-through">
                      MRP {formatINR(acc.mrp)}
                    </div>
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
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#1B2767] px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-[#131C4E] transition-colors"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.75} />
                    Add to Bag
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
