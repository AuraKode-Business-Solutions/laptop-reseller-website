'use client';

import React, { useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { BULK_PACKAGES, formatINR } from '@/data/technoCatalog';

export default function BulkCorporatePage() {
  const [qty, setQty] = useState(12);
  const [tierId, setTierId] = useState(BULK_PACKAGES[0].id);
  const [orgName, setOrgName] = useState('');
  const [city, setCity] = useState('');
  const [gstin, setGstin] = useState('');
  const [phone, setPhone] = useState('');
  const [quoteId, setQuoteId] = useState<string | null>(null);

  const activeTier =
    BULK_PACKAGES.find((b) => b.id === tierId) ?? BULK_PACKAGES[0];

  const estimate = useMemo(() => {
    const discountMultiplier = qty >= 50 ? 0.92 : qty >= 25 ? 0.95 : 1;
    const perUnit = Math.round(activeTier.perUnitRate * discountMultiplier);
    const total = perUnit * qty;
    const mrpTotal = activeTier.retailMrp * qty;
    const savings = mrpTotal - total;
    const gstInputCredit = Math.round(total - total / 1.18);
    return { perUnit, total, savings, gstInputCredit };
  }, [activeTier, qty]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteId(`TC-B2B-${Math.floor(10000 + Math.random() * 89999)}`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 md:py-12 pb-16 space-y-10">
      <section className="rounded-2xl border border-[#E5E7EB] bg-[#F4F5F7] p-6 sm:p-10">
        <p className="text-xs font-semibold text-[#16803C]">
          Startups, Colleges, Coaching Labs &amp; Offices
        </p>
        <h1 className="font-display mt-2 max-w-3xl text-3xl sm:text-4xl font-bold text-[#111827]">
          Equip 5 to 100+ Desks with Matched Showroom ThinkPads &amp; Latitudes
        </h1>
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#4B5563]">
          Save up to 65% compared to new corporate quotes, with full 18% GST Tax Invoice for Input Credit and insured pan-India delivery from Siliguri.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {BULK_PACKAGES.map((pkg) => {
          const selected = pkg.id === tierId;
          return (
            <div
              key={pkg.id}
              onClick={() => setTierId(pkg.id)}
              className={`cursor-pointer rounded-2xl border p-6 transition-colors ${
                selected
                  ? 'border-[#1B2767] bg-white ring-1 ring-[#1B2767]'
                  : 'border-[#E5E7EB] bg-white hover:border-[#D1D5DB]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded bg-[#F4F5F7] px-2.5 py-0.5 text-xs font-semibold text-[#111827]">
                  Min {pkg.minQty} units
                </span>
                <span className="tabular-nums text-xs font-bold text-[#1B2767]">
                  From {formatINR(pkg.perUnitRate)}/unit
                </span>
              </div>
              <h2 className="font-display mt-3 text-lg font-bold text-[#111827]">
                {pkg.name}
              </h2>
              <p className="mt-1 text-xs text-[#4B5563]">{pkg.idealFor}</p>
              <p className="mt-3 rounded-lg bg-[#F4F5F7] px-3 py-2 text-xs font-medium text-[#111827]">
                {pkg.specsSummary}
              </p>
              <ul className="mt-4 space-y-2 text-xs text-[#4B5563]">
                {pkg.includes.map((inc) => (
                  <li key={inc} className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-[#16803C] shrink-0" strokeWidth={2} />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </section>

      <section className="grid grid-cols-1 gap-8 xl:grid-cols-12">
        <div className="xl:col-span-5 rounded-2xl border border-[#E5E7EB] bg-white p-6 space-y-5">
          <div>
            <h2 className="font-display text-xl font-bold text-[#111827]">
              Fleet &amp; GST Savings Calculator
            </h2>
            <p className="mt-1 text-xs text-[#6B7280]">
              Adjust quantity to preview volume pricing and 18% GST input credit.
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-semibold text-[#111827]">Fleet Quantity</span>
              <span className="tabular-nums text-base font-bold text-[#1B2767]">
                {qty} units
              </span>
            </div>
            <input
              type="range"
              min={5}
              max={100}
              step={1}
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="w-full accent-[#1B2767]"
            />
            <div className="tabular-nums mt-1 flex justify-between text-[11px] text-[#6B7280]">
              <span>5 units</span>
              <span>25+ (5% off)</span>
              <span>50+ (8% off)</span>
            </div>
          </div>

          <div className="space-y-2.5 rounded-xl bg-[#F4F5F7] p-4 text-xs">
            <div className="flex justify-between">
              <span className="text-[#4B5563]">Selected Tier</span>
              <span className="font-semibold text-[#111827]">{activeTier.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#4B5563]">Volume Rate / Unit</span>
              <span className="tabular-nums font-bold text-[#111827]">
                {formatINR(estimate.perUnit)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#4B5563]">Est. 18% GST Input Credit</span>
              <span className="tabular-nums font-bold text-[#16803C]">
                {formatINR(estimate.gstInputCredit)}
              </span>
            </div>
            <div className="flex justify-between border-t border-[#E5E7EB] pt-2.5">
              <span className="font-semibold text-[#111827]">Total Estimate</span>
              <span className="tabular-nums text-lg font-bold text-[#1B2767]">
                {formatINR(estimate.total)}
              </span>
            </div>
            <div className="tabular-nums text-[11px] font-semibold text-[#C81E1E] text-right">
              Savings vs. Retail MRP: {formatINR(estimate.savings)}
            </div>
          </div>
        </div>

        <div className="xl:col-span-7 rounded-2xl border border-[#E5E7EB] bg-white p-6">
          <h3 className="font-display text-xl font-bold text-[#111827]">
            Request Formal Proforma &amp; GST Quotation
          </h3>
          <p className="mt-1 text-xs text-[#6B7280]">
            Receive a batch inventory sheet and live video walkthrough within 2 business hours.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#111827] mb-1">
                Company / Institute Name
              </label>
              <input
                required
                type="text"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                placeholder="e.g. North Bengal Tech Labs Pvt Ltd"
                className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#1B2767] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#111827] mb-1">
                Delivery City
              </label>
              <input
                required
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Siliguri, Kolkata, Bengaluru"
                className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#1B2767] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#111827] mb-1">
                Phone / WhatsApp
              </label>
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="tabular-nums w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#1B2767] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#111827] mb-1">
                GSTIN (Optional)
              </label>
              <input
                type="text"
                value={gstin}
                onChange={(e) => setGstin(e.target.value.toUpperCase())}
                placeholder="19ABCDE1234F1Z5"
                className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm uppercase text-[#111827] focus:border-[#1B2767] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                className="w-full rounded-lg bg-[#1B2767] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#131C4E]"
              >
                Request Quote for {qty} Units ({formatINR(estimate.total)})
              </button>
            </div>
          </form>

          {quoteId && (
            <div className="mt-5 rounded-xl bg-[#ECFDF3] p-4 text-xs text-[#14532D]">
              <div className="font-bold">Quote Request Received · {quoteId}</div>
              <p className="mt-1">
                Prepared for <strong>{orgName}</strong> ({qty}× {activeTier.unitSample}, est.{' '}
                <strong>{formatINR(estimate.total)}</strong>) for delivery to <strong>{city}</strong>. Our B2B desk will contact <strong>{phone}</strong>.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
