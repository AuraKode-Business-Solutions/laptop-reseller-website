'use client';

import React, { useState } from 'react';
import { CheckCircle2, Search, ShieldCheck } from 'lucide-react';
import {
  DEMO_WARRANTY_RECORDS,
  STORE_INFO,
  type WarrantyRecord,
} from '@/data/technoCatalog';

const SERVICE_MENU = [
  {
    title: 'DDR4 / DDR5 RAM & NVMe SSD Upgrade',
    rate: 'Starts ₹2,200',
    turnaround: '30 mins same-day',
    desc: 'Crucial & Samsung OEM memory and Gen4 NVMe installation with OS cloning.',
  },
  {
    title: 'Thermal Repasting & Fan Deep-Clean',
    rate: '₹999',
    turnaround: '45 mins',
    desc: 'High-conductivity thermal compound + ultrasonic cooling fin cleaning.',
  },
  {
    title: 'OEM Display & Hinge Repair',
    rate: 'Quote on model',
    turnaround: 'Same-day / 24 hr',
    desc: 'Original zero-dead-pixel panels and precision hinge reinforcement.',
  },
  {
    title: 'Motherboard & Power Diagnostics',
    rate: 'Free initial check',
    turnaround: '24 – 48 hrs',
    desc: 'Component-level power-rail diagnostics at our Hakim Para service bay.',
  },
];

export default function ServiceWarrantyPage() {
  const [serialInput, setSerialInput] = useState(DEMO_WARRANTY_RECORDS[0].serial);
  const [lookupResult, setLookupResult] = useState<WarrantyRecord | 'not-found' | null>(
    DEMO_WARRANTY_RECORDS[0]
  );

  const [deviceModel, setDeviceModel] = useState('');
  const [serviceType, setServiceType] = useState('RAM / NVMe SSD Upgrade');
  const [customerPhone, setCustomerPhone] = useState('');
  const [ticketId, setTicketId] = useState<string | null>(null);

  const handleCheckWarranty = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const q = serialInput.trim().toUpperCase();
    const match = DEMO_WARRANTY_RECORDS.find((r) => r.serial.toUpperCase() === q);
    setLookupResult(match ?? 'not-found');
  };

  const handleBookService = (e: React.FormEvent) => {
    e.preventDefault();
    setTicketId(`TC-SRV-${Math.floor(1000 + Math.random() * 8999)}`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 md:py-12 pb-16 space-y-10">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold text-[#16803C]">
          Hakim Para Service Center · Siliguri
        </p>
        <h1 className="font-display mt-2 text-3xl sm:text-4xl font-bold text-[#111827]">
          Service Center &amp; Warranty Verification
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#4B5563]">
          Every Techno Computech device is supported by our in-house engineering bay in Siliguri, with pan-India pickup support for warranty claims and upgrades.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
        <div className="xl:col-span-6 rounded-2xl border border-[#E5E7EB] bg-white p-6 space-y-5">
          <div>
            <h2 className="font-display text-xl font-bold text-[#111827]">
              Serial Number Warranty Checker
            </h2>
            <p className="mt-1 text-xs text-[#6B7280]">
              Verify active 6-month or 1-year Techno Computech warranty coverage.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-[#6B7280] mr-1">Sample Serials:</span>
            {DEMO_WARRANTY_RECORDS.map((rec) => (
              <button
                key={rec.serial}
                type="button"
                onClick={() => {
                  setSerialInput(rec.serial);
                  setLookupResult(rec);
                }}
                className={`rounded-md border px-2 py-1 text-xs font-medium ${
                  serialInput === rec.serial
                    ? 'border-[#1B2767] bg-[#1B2767] text-white'
                    : 'border-[#E5E7EB] bg-[#F4F5F7] text-[#111827]'
                }`}
              >
                {rec.serial}
              </button>
            ))}
          </div>

          <form onSubmit={handleCheckWarranty} className="flex gap-2">
            <input
              type="text"
              value={serialInput}
              onChange={(e) => setSerialInput(e.target.value)}
              placeholder="Enter Serial Number (e.g. TC-SIL-2026-X1C10)"
              className="flex-1 rounded-lg border border-[#E5E7EB] bg-[#F4F5F7] px-3.5 py-2.5 text-xs sm:text-sm uppercase text-[#111827] focus:border-[#1B2767] focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1B2767] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#131C4E]"
            >
              <Search className="h-4 w-4" strokeWidth={1.75} />
              Check
            </button>
          </form>

          {lookupResult && lookupResult !== 'not-found' ? (
            <div className="rounded-xl bg-[#ECFDF3] p-4 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#14532D] inline-flex items-center gap-1">
                  <ShieldCheck className="h-4 w-4 text-[#16803C]" strokeWidth={1.75} />
                  {lookupResult.status}
                </span>
                <span className="font-medium text-[#16803C]">
                  Valid till {lookupResult.validUntil}
                </span>
              </div>
              <div className="font-display text-sm font-bold text-[#111827]">
                {lookupResult.model}
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] text-[#4B5563]">
                <div>
                  Plan: <strong className="text-[#111827]">{lookupResult.plan}</strong>
                </div>
                <div>
                  City: <strong className="text-[#111827]">{lookupResult.buyerCity}</strong>
                </div>
                <div>
                  Purchased: <strong className="text-[#111827]">{lookupResult.purchaseDate}</strong>
                </div>
                <div>
                  Checked By: <strong className="text-[#111827]">{lookupResult.qcEngineer}</strong>
                </div>
              </div>
            </div>
          ) : lookupResult === 'not-found' ? (
            <div className="rounded-xl bg-[#FEF2F2] p-4 text-xs text-[#C81E1E]">
              No matching serial found. Call {STORE_INFO.primaryPhone} with your invoice number for manual lookup.
            </div>
          ) : null}
        </div>

        <div className="xl:col-span-6 rounded-2xl border border-[#E5E7EB] bg-white p-6">
          <h2 className="font-display text-xl font-bold text-[#111827]">
            Book RAM/SSD Upgrade or Repair
          </h2>
          <p className="mt-1 text-xs text-[#6B7280]">
            Same-day service available for all laptop &amp; desktop owners in Siliguri.
          </p>

          <form onSubmit={handleBookService} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#111827] mb-1">
                Laptop / Desktop Model
              </label>
              <input
                required
                type="text"
                value={deviceModel}
                onChange={(e) => setDeviceModel(e.target.value)}
                placeholder="e.g. Lenovo ThinkPad T14 / MacBook Pro / HP Pavilion"
                className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#1B2767] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-[#111827] mb-1">
                  Service / Upgrade Required
                </label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2.5 text-sm text-[#111827] focus:border-[#1B2767] focus:outline-none"
                >
                  <option>RAM / NVMe SSD Upgrade</option>
                  <option>Thermal Repasting &amp; Cleaning</option>
                  <option>Screen / Battery Replacement</option>
                  <option>Motherboard / Charging IC Repair</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111827] mb-1">
                  Your Mobile Number
                </label>
                <input
                  required
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="tabular-nums w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#1B2767] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-[#1B2767] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#131C4E]"
            >
              Book Siliguri Service Appointment
            </button>
          </form>

          {ticketId && (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-[#ECFDF3] p-4 text-xs text-[#14532D]">
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#16803C]" strokeWidth={1.75} />
              <div>
                <span className="font-bold">Appointment Confirmed · {ticketId}</span>
                <p className="mt-0.5">
                  Booked for <strong>{deviceModel}</strong> ({serviceType}). Visit Hakim Para before 8:30 PM or call {STORE_INFO.primaryPhone}.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {SERVICE_MENU.map((srv) => (
          <div
            key={srv.title}
            className="rounded-2xl border border-[#E5E7EB] bg-white p-5 flex flex-col justify-between"
          >
            <div>
              <span className="inline-block rounded bg-[#ECFDF3] px-2 py-0.5 text-[11px] font-semibold text-[#14532D]">
                {srv.turnaround}
              </span>
              <h3 className="font-display mt-3 text-base font-bold text-[#111827]">
                {srv.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">{srv.desc}</p>
            </div>
            <div className="tabular-nums mt-4 border-t border-[#E5E7EB] pt-3 text-sm font-bold text-[#1B2767]">
              {srv.rate}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
