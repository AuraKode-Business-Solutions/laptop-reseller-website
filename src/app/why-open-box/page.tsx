'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Video,
  X,
} from 'lucide-react';
import {
  INSPECTION_CHECKLIST,
  USP_COMPARISON_ROWS,
  type InspectionCheck,
} from '@/data/technoCatalog';

const SOURCING_PILLARS = [
  {
    title: 'Global Retail & Corporate Display Units',
    desc: 'We source lightly unboxed exhibition and showroom-floor machines from Singapore, UK, Dubai, and US enterprise pools—never worn-out office scrap.',
  },
  {
    title: 'Untouched Motherboards & Original Parts',
    desc: 'Every machine is checked under microscope inspection. Factory thermal paste and seals remain intact—no board repairs or swapped screens.',
  },
  {
    title: 'Live Video Check Before You Pay',
    desc: 'Whether you visit Hakim Para, Siliguri or order from Bengaluru, inspect battery cycles, serial numbers, and chassis condition live on WhatsApp.',
  },
];

const CATEGORIES: Array<InspectionCheck['category']> = [
  'Power & Battery',
  'Display & Hinges',
  'Motherboard & Thermals',
  'Input & Ports',
  'Firmware & Authenticity',
];

export default function WhyOpenBoxPage() {
  const [openCategory, setOpenCategory] = useState<string>('Power & Battery');

  return (
    <div className="space-y-12 pb-16">
      <section className="border-b border-[#E5E7EB] bg-[#F4F5F7] py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs font-semibold text-[#16803C]">
            40-Point Inspection Standard
          </p>
          <h1 className="font-display mt-2 max-w-3xl text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827]">
            Why Imported Showroom Display Units Beat Mid-Range Retail Laptops
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#4B5563]">
            At ₹38,000–₹45,000, brand-new retail stores sell plastic-body laptops with dim screens. Techno Computech gives you ₹1.4 Lakh flagship ThinkPads, Latitudes &amp; MacBooks in mint condition.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/laptops"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1B2767] px-5 py-3 text-xs font-semibold text-white hover:bg-[#131C4E]"
            >
              Browse Live Stock
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
            <Link
              href="/video-demo"
              className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-5 py-3 text-xs font-semibold text-[#111827] hover:border-[#1B2767]"
            >
              <Video className="h-4 w-4 text-[#16803C]" strokeWidth={1.75} />
              Book Live Video Check
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {SOURCING_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-[#E5E7EB] bg-white p-6"
            >
              <h2 className="font-display text-lg font-bold text-[#111827]">
                {pillar.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-8">
          <div className="mb-6">
            <h2 className="font-display text-2xl font-bold text-[#111827]">
              Inside Our 40-Point Hardware Inspection
            </h2>
            <p className="mt-1 text-sm text-[#4B5563]">
              Select a category below to review the exact checks every laptop and iPhone must pass before going on display.
            </p>
          </div>

          <div className="space-y-3">
            {CATEGORIES.map((category) => {
              const items = INSPECTION_CHECKLIST.filter((c) => c.category === category);
              const isOpen = openCategory === category;

              return (
                <div
                  key={category}
                  className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F4F5F7]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenCategory(isOpen ? '' : category)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left"
                  >
                    <div className="flex items-center gap-3">
                      <span className="rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-[#1B2767] ring-1 ring-[#E5E7EB]">
                        {items.length * 4} checks
                      </span>
                      <span className="font-display text-base font-bold text-[#111827]">
                        {category}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 text-[#6B7280] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.5}
                    />
                  </button>

                  {isOpen && (
                    <div className="grid grid-cols-1 gap-3 border-t border-[#E5E7EB] bg-white p-5 md:grid-cols-2">
                      {items.map((chk) => (
                        <div
                          key={chk.id}
                          className="rounded-xl border border-[#E5E7EB] bg-[#F4F5F7] p-4"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="font-display text-sm font-bold text-[#111827]">
                              {chk.title}
                            </h3>
                            <span className="rounded bg-[#ECFDF3] px-2 py-0.5 text-[11px] font-semibold text-[#14532D]">
                              Required Pass
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs text-[#4B5563]">
                            Method: {chk.method}
                          </p>
                          <p className="mt-1 text-xs font-medium text-[#16803C]">
                            Threshold: {chk.passCriteria}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-8 overflow-x-auto">
          <h2 className="font-display mb-4 text-xl font-bold text-[#111827]">
            Showroom Display vs. Second-Hand Used
          </h2>
          <table className="w-full min-w-[640px] text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#E5E7EB]">
                <th className="py-3 pr-4 text-xs font-semibold text-[#6B7280]">Comparison</th>
                <th className="bg-[#ECFDF3] px-4 py-3 text-xs font-bold text-[#14532D]">
                  <span className="inline-flex items-center gap-1">
                    <Check className="h-4 w-4 text-[#16803C]" /> Techno Showroom
                  </span>
                </th>
                <th className="px-4 py-3 text-xs font-semibold text-[#4B5563]">
                  <span className="inline-flex items-center gap-1">
                    <X className="h-4 w-4 text-[#9CA3AF]" /> Local Used Shop
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {USP_COMPARISON_ROWS.map((row) => (
                <tr key={row.metric}>
                  <td className="py-3 pr-4 font-semibold text-[#111827]">{row.metric}</td>
                  <td className="bg-[#ECFDF3]/45 px-4 py-3 font-medium text-[#111827]">
                    {row.techno}
                  </td>
                  <td className="px-4 py-3 text-[#4B5563]">{row.used}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
