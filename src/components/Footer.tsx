import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Star } from 'lucide-react';
import { STORE_INFO } from '@/data/technoCatalog';
import { TechnoLogo } from './brand/TechnoLogo';

export function Footer() {
  return (
    <footer className="border-t border-[#E5E7EB] bg-[#F5F5F7] text-[#0F172A] pb-20 md:pb-10">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <TechnoLogo variant="full" surface="light" showTagline />

            <p className="text-sm leading-relaxed text-[#475569] max-w-md">
              24×7 online laptop store for imported showroom-condition MacBooks, ThinkPads, Dell Latitude &amp; XPS, HP EliteBooks, genuine laptop accessories, and chip-level service—backed by our flagship lab in Hakim Para, Siliguri.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF3] px-3 py-1 text-xs font-semibold text-[#14532D]">
                Online Store Open 24×7
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#0F172A] ring-1 ring-[#E5E7EB]">
                <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                {STORE_INFO.googleRating} Google ({STORE_INFO.googleReviewsCount} reviews)
              </span>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#64748B]">
              Laptops &amp; Store
            </h4>
            <ul className="space-y-2 text-sm text-[#475569]">
              <li>
                <Link href="/laptops" className="hover:text-[#1B2767] transition-colors">
                  All Showroom Laptops
                </Link>
              </li>
              <li>
                <Link href="/accessories" className="hover:text-[#1B2767] transition-colors">
                  Laptop Accessories &amp; Upgrades
                </Link>
              </li>
              <li>
                <Link href="/service-warranty" className="hover:text-[#1B2767] transition-colors">
                  Laptop Repair &amp; Warranty Lab
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-[#1B2767] transition-colors">
                  Compare 3 Laptops
                </Link>
              </li>
              <li>
                <Link href="/track-order" className="hover:text-[#1B2767] transition-colors">
                  Track Your Order
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#64748B]">
              Hakim Para Showroom &amp; Lab
            </h4>
            <div className="space-y-2.5 text-sm text-[#475569]">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1B2767]" strokeWidth={1.75} />
                <span>{STORE_INFO.fullAddress}</span>
              </p>
              <p className="flex items-center gap-2 text-xs font-semibold text-[#0F172A] tabular-nums">
                <Phone className="h-4 w-4 shrink-0 text-[#16A34A]" strokeWidth={1.75} />
                <span>
                  {STORE_INFO.primaryPhone} / {STORE_INFO.secondaryPhone}
                </span>
              </p>
              <p className="text-xs text-[#64748B]">{STORE_INFO.hours}</p>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              <Link
                href="/why-open-box"
                className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:border-[#1B2767]"
              >
                Why Showroom Display?
              </Link>
              <Link
                href="/bulk-corporate"
                className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:border-[#1B2767]"
              >
                Bulk &amp; GST Orders
              </Link>
              <Link
                href="/visit-store"
                className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:border-[#1B2767]"
              >
                Siliguri Store Map
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-[#E5E7EB] pt-6 text-xs text-[#64748B]">
          <p>
            © 2026 Techno Computech · The Best Deal Point · Hakim Para, Siliguri. All prices inclusive of GST.
          </p>
          <p className="font-medium text-[#475569]">
            UPI · Credit &amp; Debit Cards · Easy EMI · NetBanking · Store Pickup
          </p>
        </div>
      </div>
    </footer>
  );
}
