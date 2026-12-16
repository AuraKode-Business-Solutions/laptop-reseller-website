'use client';

import React, { useState } from 'react';
import {
  Camera,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  PlayCircle,
  Send,
  Star,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CUSTOMER_REVIEWS,
  STORE_INFO,
} from '@/data/technoCatalog';
import { TechnoLogo } from '@/components/brand/TechnoLogo';

export default function VisitStorePage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 md:py-12 pb-16 space-y-10">
      <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
        <div className="xl:col-span-7 rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8 space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <TechnoLogo variant="full" surface="light" showTagline />
              <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#F4F5F7] px-3 py-1.5 text-xs font-semibold text-[#111827]">
                <Star className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]" />
                {STORE_INFO.googleRating} Google ({STORE_INFO.googleReviewsCount} reviews) ·{' '}
                {STORE_INFO.justdialRating} Justdial
              </div>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#111827]">
              Hakim Para Showroom, Siliguri
            </h1>
            <p className="text-sm text-[#4B5563]">
              Walk into our Siliguri retail store and service center to test laptops, MacBooks, Open-Box iPhones, Business Desktops, and Smart LED TVs in person.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-[#F4F5F7] p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1B2767]">
                <MapPin className="h-4 w-4" strokeWidth={1.75} />
                Store Address
              </div>
              <p className="text-sm font-semibold text-[#111827]">
                {STORE_INFO.addressLine1}
              </p>
              <p className="text-xs text-[#4B5563]">{STORE_INFO.addressLine2}</p>
            </div>

            <div className="rounded-xl bg-[#F4F5F7] p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#16803C]">
                <Phone className="h-4 w-4" strokeWidth={1.75} />
                Phone &amp; WhatsApp Desk
              </div>
              <p className="tabular-nums text-sm font-bold text-[#111827]">
                {STORE_INFO.primaryPhone}
              </p>
              <p className="tabular-nums text-sm font-bold text-[#111827]">
                {STORE_INFO.secondaryPhone}
              </p>
              <p className="flex items-center gap-1.5 text-xs text-[#4B5563] pt-1">
                <Clock className="h-3.5 w-3.5 text-[#16803C]" strokeWidth={1.75} />
                {STORE_INFO.hours}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={STORE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1B2767] px-5 py-3 text-xs font-semibold text-white hover:bg-[#131C4E]"
            >
              Get Google Maps Directions
              <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
            </a>
            <a
              href={buildWhatsAppUrl('Hi Techno Computech Siliguri, I want to visit the Hakim Para showroom today.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#16803C] bg-[#ECFDF3] px-5 py-3 text-xs font-semibold text-[#14532D] hover:bg-[#D1FAE5]"
            >
              Message on WhatsApp
              <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 pt-2">
            <a
              href={STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-[#F4F5F7] p-4 hover:border-[#1B2767]"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#C81E1E] ring-1 ring-[#E5E7EB]">
                  <Camera className="h-4 w-4" strokeWidth={1.75} />
                </div>
                <div>
                  <div className="font-display text-xs font-bold text-[#111827]">
                    Daily Stock Reels
                  </div>
                  <div className="text-xs text-[#4B5563]">{STORE_INFO.instagramHandle}</div>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-[#6B7280]" strokeWidth={1.5} />
            </a>

            <a
              href={STORE_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-[#F4F5F7] p-4 hover:border-[#1B2767]"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#C81E1E] ring-1 ring-[#E5E7EB]">
                  <PlayCircle className="h-4 w-4" strokeWidth={1.75} />
                </div>
                <div>
                  <div className="font-display text-xs font-bold text-[#111827]">
                    YouTube Channel
                  </div>
                  <div className="text-xs text-[#4B5563]">{STORE_INFO.youtubeHandle}</div>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-[#6B7280]" strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div className="xl:col-span-5 rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-[#111827]">
            Ask About Stock or Reserve a Visit
          </h2>
          <p className="mt-1 text-xs text-[#6B7280]">
            Looking for a specific model before visiting Hakim Para or ordering online? Send a quick message below.
          </p>

          <form onSubmit={handleInquiry} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#111827] mb-1">
                Your Name
              </label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#1B2767] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#111827] mb-1">
                Mobile / WhatsApp Number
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
                Requirement / Model / Budget
              </label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="e.g. Visiting around 5 PM to check ThinkPad X1 Carbon Gen 10 or MacBook Air M2..."
                className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#1B2767] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1B2767] py-3 text-sm font-semibold text-white hover:bg-[#131C4E]"
            >
              <Send className="h-4 w-4" strokeWidth={1.75} />
              Send Message
            </button>
          </form>

          {sent && (
            <div className="mt-4 rounded-xl bg-[#ECFDF3] p-3.5 text-xs text-[#14532D]">
              Thank you, <strong>{name}</strong>. Our Hakim Para showroom team will reply to{' '}
              <strong>{phone}</strong> shortly.
            </div>
          )}
        </div>
      </div>

      <section className="space-y-5">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#111827]">
            Customer Reviews ({STORE_INFO.googleRating} on Google)
          </h2>
          <p className="mt-1 text-sm text-[#4B5563]">
            Feedback from Siliguri showroom visitors and pan-India buyers.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {CUSTOMER_REVIEWS.map((review) => (
            <div
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-[#16803C]">
                    {review.verifiedType}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#111827]">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>
              <div className="mt-4 border-t border-[#E5E7EB] pt-3 text-xs text-[#6B7280]">
                <span className="font-semibold text-[#111827]">{review.name}</span> ·{' '}
                {review.city} · {review.productPurchased}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
