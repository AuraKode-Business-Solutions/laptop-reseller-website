'use client';

import React from 'react';
import Link from 'next/link';
import { Check, Heart, ShoppingBag, Video } from 'lucide-react';
import {
  formatINR,
  getMonthlyEmi,
  getSavingsPercent,
  type Product,
} from '@/data/technoCatalog';
import { useTechnoStore } from '@/store/useTechnoStore';
import { useHasHydrated } from '@/hooks/useHasHydrated';
import { HardwareStudioVisual } from './HardwareStudioVisual';

interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'mobile-full';
}

export function ProductCard({ product, variant = 'default' }: ProductCardProps) {
  const hydrated = useHasHydrated();
  const compareIds = useTechnoStore((s) => s.compareIds);
  const wishlistIds = useTechnoStore((s) => s.wishlistIds);
  const toggleCompare = useTechnoStore((s) => s.toggleCompare);
  const toggleWishlist = useTechnoStore((s) => s.toggleWishlist);
  const addToCart = useTechnoStore((s) => s.addToCart);
  const openWhatsAppPreview = useTechnoStore((s) => s.openWhatsAppPreview);

  const isCompared = hydrated && compareIds.includes(product.id);
  const isWishlisted = hydrated && wishlistIds.includes(product.id);
  const savingsPct = getSavingsPercent(product.mrp, product.technoPrice);
  const emi = getMonthlyEmi(product.technoPrice, 12);

  const cpuShort =
    product.processorTier === 'Apple M'
      ? product.processorGen
      : `${product.processorTier} ${product.processorGen}`;

  const handleQuickAdd = () => {
    addToCart({
      configKey: `${product.id}__base__6-month`,
      productId: product.id,
      slug: product.slug,
      sku: product.sku,
      name: product.name,
      shortName: product.shortName,
      visualType: product.visualType,
      imageUrl: product.imageUrl,
      ramLabel: product.ramIncluded,
      ssdLabel: product.ssdIncluded,
      warrantyTier: '6-month',
      warrantyLabel: '6-Month Store Testing Warranty',
      unitPrice: product.technoPrice,
      mrp: product.mrp,
    });
  };

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_12px_32px_rgba(15,23,42,0.09)]">
      <div>
        {/* Studio Image Canvas */}
        <div className="relative">
          <Link href={`/laptops/${product.slug}`} className="block">
            <HardwareStudioVisual
              visualType={product.visualType}
              imageUrl={product.imageUrl}
              label={product.shortName}
              tag="Showroom Display"
            />
          </Link>

          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={`Save ${product.shortName} to wishlist`}
            className={`absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 shadow-xs transition-colors ${
              isWishlisted ? 'text-[#DC2626]' : 'text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <Heart
              className="h-4 w-4"
              strokeWidth={1.75}
              fill={isWishlisted ? 'currentColor' : 'none'}
            />
          </button>
        </div>

        {/* Brand Eyebrow & Model Title */}
        <div className="mt-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
              {product.brand} · {product.screenSizeGroup}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#16A34A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
              {product.stockCount} ready today
            </span>
          </div>

          <Link href={`/laptops/${product.slug}`} className="mt-1 block">
            <h3 className="font-display text-base font-bold leading-snug text-[#0F172A] group-hover:text-[#1B2767] transition-colors line-clamp-2 min-h-[2.75rem]">
              {product.name}
            </h3>
          </Link>
        </div>

        {/* Compact Hardware Spec Chips */}
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          <span className="rounded-md bg-[#F5F5F7] px-2 py-1 text-[11px] font-medium text-[#0F172A]">
            {cpuShort}
          </span>
          <span className="rounded-md bg-[#F5F5F7] px-2 py-1 text-[11px] font-medium text-[#0F172A]">
            {product.ramIncluded.split(' ')[0]} RAM
          </span>
          <span className="rounded-md bg-[#F5F5F7] px-2 py-1 text-[11px] font-medium text-[#0F172A]">
            {product.ssdIncluded.split(' ')[0]} SSD
          </span>
          <span className="rounded-md bg-[#ECFDF3] px-2 py-1 text-[11px] font-semibold text-[#14532D]">
            {product.diagnostics.batteryHealthPct}% Battery
          </span>
        </div>
      </div>

      {/* Pricing Hierarchy & Actions */}
      <div className="mt-4 border-t border-[#E5E7EB] pt-3.5">
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="tabular-nums text-xl font-bold text-[#0F172A]">
            {formatINR(product.technoPrice)}
          </span>
          <span className="tabular-nums text-xs text-[#64748B] line-through">
            {formatINR(product.mrp)}
          </span>
          <span className="rounded-full bg-[#FEF2F2] px-2 py-0.5 text-[11px] font-bold text-[#DC2626]">
            {savingsPct}% OFF
          </span>
        </div>
        <p className="tabular-nums mt-0.5 text-[11px] text-[#475569]">
          EMI from {formatINR(emi)}/mo · GST Invoice
        </p>

        {variant === 'mobile-full' ? (
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() =>
                openWhatsAppPreview({
                  product,
                  configSummary: `${product.ramIncluded} • ${product.ssdIncluded}`,
                  finalPrice: product.technoPrice,
                })
              }
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#16A34A]/35 bg-[#ECFDF3] py-2.5 text-xs font-semibold text-[#14532D]"
            >
              <Video className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={1.75} />
              Live Video
            </button>
            <Link
              href={`/laptops/${product.slug}`}
              className="inline-flex items-center justify-center rounded-xl bg-[#1B2767] py-2.5 text-xs font-semibold text-white"
            >
              View Specs
            </Link>
          </div>
        ) : (
          <div className="mt-3.5 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => toggleCompare(product.id)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] hover:text-[#0F172A]"
            >
              <span
                className={`flex h-4 w-4 items-center justify-center rounded border ${
                  isCompared
                    ? 'border-[#1B2767] bg-[#1B2767] text-white'
                    : 'border-slate-300 bg-white'
                }`}
              >
                {isCompared && <Check className="h-3 w-3" strokeWidth={2.5} />}
              </span>
              <span>Compare</span>
            </button>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleQuickAdd}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E5E7EB] bg-[#F5F5F7] px-2.5 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#1B2767] hover:bg-white"
              >
                <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.75} />
                Quick Add
              </button>
              <Link
                href={`/laptops/${product.slug}`}
                className="inline-flex items-center rounded-lg bg-[#1B2767] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#131C4E]"
              >
                View Specs
              </Link>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
