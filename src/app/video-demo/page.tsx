'use client';

import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  ShieldCheck,
  Video,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  formatINR,
  STORE_INFO,
  TECHNO_CATALOG,
} from '@/data/technoCatalog';
import { HardwareStudioVisual, type StudioAngle } from '@/components/HardwareStudioVisual';

const INSPECTION_ANGLES: Array<{ id: StudioAngle; label: string }> = [
  { id: 'front', label: 'Front & Lid' },
  { id: 'deck', label: 'Keyboard' },
  { id: 'thermal', label: 'Display & Battery' },
  { id: 'profile', label: 'Ports' },
];

const TIME_SLOTS = [
  '11:00 AM – 11:30 AM',
  '1:00 PM – 1:30 PM',
  '4:00 PM – 4:30 PM',
  '6:30 PM – 7:00 PM',
];

const CAMERA_CHECKS = [
  '360° body inspection (lid, corners, hinges, and underside)',
  'Live BIOS serial number and unlocked ownership verification',
  'Battery cycle count and health % inside system diagnostics',
  'Keyboard backlight, webcam, microphone, and port checks',
];

export default function VideoDemoPage() {
  const [selectedProductId, setSelectedProductId] = useState(TECHNO_CATALOG[0].id);
  const [inspectAngle, setInspectAngle] = useState<StudioAngle>('front');
  const [mode, setMode] = useState<'instant' | 'scheduled'>('instant');
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[0]);
  const [buyerName, setBuyerName] = useState('');
  const [buyerCity, setBuyerCity] = useState('');
  const [phone, setPhone] = useState('');
  const [bookedId, setBookedId] = useState<string | null>(null);

  const selectedProduct =
    TECHNO_CATALOG.find((p) => p.id === selectedProductId) ?? TECHNO_CATALOG[0];

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookedId(`TC-VID-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  const instantWaHref = buildWhatsAppUrl(
    `Hi Techno Computech Siliguri! I would like a quick WhatsApp video check for:\n• Model: ${selectedProduct.name}\n• Price: ${formatINR(selectedProduct.technoPrice)}${
      buyerCity ? `\n• City: ${buyerCity}` : ''
    }`
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 md:py-12 pb-16">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-semibold text-[#16803C]">
          Live from Hakim Para Showroom, Siliguri
        </p>
        <h1 className="font-display mt-2 text-3xl sm:text-4xl font-bold text-[#111827]">
          Inspect Your Exact Laptop Live on Video
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#4B5563]">
          Ordering from anywhere in India? Pick a unit below and inspect its body condition, serial number, and battery health on a 2-minute WhatsApp video call with our Siliguri team.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
        {/* Left: Clean Product Showcase */}
        <div className="xl:col-span-6 space-y-6">
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-6">
            <label className="block text-xs font-semibold text-[#111827] mb-2">
              1. Select a product to inspect
            </label>
            <select
              value={selectedProductId}
              onChange={(e) => setSelectedProductId(e.target.value)}
              className="w-full rounded-lg border border-[#E5E7EB] bg-[#F4F5F7] px-3.5 py-3 text-sm font-semibold text-[#111827] focus:border-[#1B2767] focus:bg-white focus:outline-none"
            >
              {TECHNO_CATALOG.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — {formatINR(p.technoPrice)} ({p.diagnostics.chargeCycles} Cycles)
                </option>
              ))}
            </select>

            <div className="mt-4">
              <HardwareStudioVisual
                visualType={selectedProduct.visualType}
                imageUrl={selectedProduct.galleryImages[inspectAngle] || selectedProduct.imageUrl}
                label={selectedProduct.shortName}
                tag={selectedProduct.conditionGrade}
                className="h-56 sm:h-64"
              />
            </div>

            <div className="mt-3 grid grid-cols-4 gap-2">
              {INSPECTION_ANGLES.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setInspectAngle(tab.id)}
                  className={`rounded-lg border py-2 px-1 text-xs font-medium transition-colors ${
                    inspectAngle === tab.id
                      ? 'border-[#1B2767] bg-[#F4F5F7] text-[#1B2767] font-semibold'
                      : 'border-[#E5E7EB] bg-white text-[#4B5563] hover:text-[#111827]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl bg-[#F4F5F7] p-4">
              <div>
                <div className="text-xs text-[#6B7280]">{selectedProduct.conditionGrade}</div>
                <div className="font-display text-base font-bold text-[#111827]">
                  {selectedProduct.shortName}
                </div>
              </div>
              <div className="text-right">
                <div className="tabular-nums text-lg font-bold text-[#111827]">
                  {formatINR(selectedProduct.technoPrice)}
                </div>
                <div className="text-xs font-medium text-[#16803C]">
                  {selectedProduct.diagnostics.batteryHealthPct}% Battery Health
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-6">
            <h2 className="font-display text-base font-bold text-[#111827]">
              What We Show Live on Camera
            </h2>
            <ul className="mt-4 space-y-3">
              {CAMERA_CHECKS.map((chk) => (
                <li key={chk} className="flex items-start gap-2.5 text-sm text-[#4B5563]">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#16803C]"
                    strokeWidth={1.75}
                  />
                  <span>{chk}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Booking Card */}
        <div className="xl:col-span-6">
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-7 space-y-5">
            <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#F4F5F7] p-1">
              <button
                type="button"
                onClick={() => setMode('instant')}
                className={`rounded-lg py-2.5 text-xs font-semibold transition-colors ${
                  mode === 'instant'
                    ? 'bg-[#1B2767] text-white'
                    : 'text-[#4B5563] hover:text-[#111827]'
                }`}
              >
                Instant WhatsApp Video
              </button>
              <button
                type="button"
                onClick={() => setMode('scheduled')}
                className={`rounded-lg py-2.5 text-xs font-semibold transition-colors ${
                  mode === 'scheduled'
                    ? 'bg-[#1B2767] text-white'
                    : 'text-[#4B5563] hover:text-[#111827]'
                }`}
              >
                Schedule 10-Min Slot
              </button>
            </div>

            {mode === 'instant' ? (
              <div className="space-y-4">
                <div className="rounded-xl bg-[#ECFDF3] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#14532D]">
                      Siliguri Showroom Desk Open
                    </span>
                    <span className="text-xs font-medium text-[#16803C]">
                      10:30 AM – 8:30 PM IST
                    </span>
                  </div>
                  <p className="tabular-nums mt-1.5 text-xs font-semibold text-[#111827]">
                    {STORE_INFO.primaryPhone} / {STORE_INFO.secondaryPhone}
                  </p>
                  <p className="mt-1 text-xs text-[#14532D]">
                    Speak directly with a technician at our Hakim Para showroom within minutes.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#111827] mb-1.5">
                    Your City (Optional)
                  </label>
                  <input
                    type="text"
                    value={buyerCity}
                    onChange={(e) => setBuyerCity(e.target.value)}
                    placeholder="e.g. Salt Lake Kolkata, Pune, Noida"
                    className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#6B7280] focus:border-[#1B2767] focus:outline-none"
                  />
                </div>

                <a
                  href={instantWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#16803C] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#14532D]"
                >
                  <Video className="h-4 w-4" strokeWidth={1.75} />
                  Start Instant WhatsApp Video Call
                  <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
                </a>
              </div>
            ) : (
              <form onSubmit={handleScheduleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#111827] mb-1">
                      Your Name
                    </label>
                    <input
                      required
                      type="text"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2.5 text-sm text-[#111827] focus:border-[#1B2767] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#111827] mb-1">
                      WhatsApp Number
                    </label>
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="tabular-nums w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2.5 text-sm text-[#111827] focus:border-[#1B2767] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#111827] mb-2">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#1B2767]" strokeWidth={1.75} />
                      Pick a 10-Minute Slot (Today / Tomorrow)
                    </span>
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`tabular-nums rounded-lg border py-2.5 px-2 text-xs font-semibold ${
                          selectedSlot === slot
                            ? 'border-[#1B2767] bg-[#1B2767] text-white'
                            : 'border-[#E5E7EB] bg-white text-[#4B5563]'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1B2767] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#131C4E]"
                >
                  <Calendar className="h-4 w-4" strokeWidth={1.75} />
                  Reserve 10-Min Video Slot
                </button>

                {bookedId && (
                  <div className="rounded-xl bg-[#ECFDF3] p-4 text-xs text-[#14532D]">
                    <div className="font-bold">Slot Reserved · {bookedId}</div>
                    <p className="mt-1">
                      Our showroom technician will call <strong>{phone}</strong> during{' '}
                      <strong>{selectedSlot}</strong> with{' '}
                      <strong>{selectedProduct.shortName}</strong> ready.
                    </p>
                  </div>
                )}
              </form>
            )}

            <div className="flex items-center gap-2 border-t border-[#E5E7EB] pt-4 text-xs text-[#6B7280]">
              <ShieldCheck className="h-4 w-4 text-[#16803C] shrink-0" strokeWidth={1.75} />
              <span>Zero obligation to purchase after your video inspection.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
