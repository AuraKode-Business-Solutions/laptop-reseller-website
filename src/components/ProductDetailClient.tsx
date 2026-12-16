'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Check,
  CheckCircle2,
  GitCompareArrows,
  MapPin,
  ShoppingBag,
  Video,
} from 'lucide-react';
import {
  ACCESSORIES_CATALOG,
  checkPinCodeDelivery,
  formatINR,
  getMonthlyEmi,
  getSavingsPercent,
  INSPECTION_CHECKLIST,
  type Product,
} from '@/data/technoCatalog';
import { useTechnoStore } from '@/store/useTechnoStore';
import { useHasHydrated } from '@/hooks/useHasHydrated';
import { HardwareStudioVisual, type StudioAngle } from './HardwareStudioVisual';

const GALLERY_ANGLES: Array<{ id: StudioAngle; label: string }> = [
  { id: 'front', label: 'Front View' },
  { id: 'profile', label: 'Ports & Side' },
  { id: 'deck', label: 'Keyboard' },
  { id: 'thermal', label: 'Display & Check' },
];

type DetailTab = 'specs' | 'box' | 'qc' | 'shipping';

const BUNDLE_ACCESSORIES = ACCESSORIES_CATALOG.filter((a) =>
  ['acc-usbc-65w', 'acc-sleeve-14', 'acc-stand-alu'].includes(a.id)
);

export function ProductDetailClient({ product }: { product: Product }) {
  const router = useRouter();
  const hydrated = useHasHydrated();
  const [angle, setAngle] = useState<StudioAngle>('front');
  const [selectedRamId, setSelectedRamId] = useState(product.ramUpgrades[0].id);
  const [selectedSsdId, setSelectedSsdId] = useState(product.ssdUpgrades[0].id);
  const [warrantyTier, setWarrantyTier] = useState<'6-month' | '1-year'>('6-month');
  const [pinCode, setPinCode] = useState('734001');
  const [activeTab, setActiveTab] = useState<DetailTab>('specs');
  const [selectedBundleIds, setSelectedBundleIds] = useState<string[]>([
    'acc-sleeve-14',
    'acc-stand-alu',
  ]);

  const addToCart = useTechnoStore((s) => s.addToCart);
  const setCartOpen = useTechnoStore((s) => s.setCartOpen);
  const compareIds = useTechnoStore((s) => s.compareIds);
  const toggleCompare = useTechnoStore((s) => s.toggleCompare);
  const openWhatsAppPreview = useTechnoStore((s) => s.openWhatsAppPreview);

  const selectedRam =
    product.ramUpgrades.find((r) => r.id === selectedRamId) ?? product.ramUpgrades[0];
  const selectedSsd =
    product.ssdUpgrades.find((s) => s.id === selectedSsdId) ?? product.ssdUpgrades[0];

  const warrantyDelta = warrantyTier === '1-year' ? 2499 : 0;
  const finalPrice =
    product.technoPrice + selectedRam.priceDelta + selectedSsd.priceDelta + warrantyDelta;
  const savingsVsMrp = Math.max(0, product.mrp - finalPrice);
  const savingsPct = getSavingsPercent(product.mrp, finalPrice);
  const monthlyEmi = getMonthlyEmi(finalPrice, 12);

  const bundleItems = BUNDLE_ACCESSORIES.filter((a) => selectedBundleIds.includes(a.id));
  const bundleDiscount = bundleItems.length >= 2 ? 300 : 0;
  const bundleAccessoriesTotal = Math.max(
    0,
    bundleItems.reduce((acc, i) => acc + i.price, 0) - bundleDiscount
  );

  const pinStatus = useMemo(() => checkPinCodeDelivery(pinCode), [pinCode]);
  const isCompared = hydrated && compareIds.includes(product.id);

  const configSummary = `${selectedRam.specValue} • ${selectedSsd.specValue} • ${
    warrantyTier === '1-year' ? '1-Yr Extended Warranty' : '6-Mo Store Warranty'
  }`;

  const buildCartPayload = () => ({
    configKey: `${product.id}__${selectedRam.id}__${selectedSsd.id}__${warrantyTier}`,
    productId: product.id,
    slug: product.slug,
    sku: product.sku,
    name: product.name,
    shortName: product.shortName,
    visualType: product.visualType,
    imageUrl: product.imageUrl,
    ramLabel: selectedRam.specValue,
    ssdLabel: selectedSsd.specValue,
    warrantyTier,
    warrantyLabel:
      warrantyTier === '1-year'
        ? '1-Year Extended Comprehensive Warranty'
        : '6-Month Store Testing Warranty',
    unitPrice: finalPrice,
    mrp: product.mrp,
  });

  const handleAddToBag = () => {
    addToCart(buildCartPayload());
  };

  const handleBuyNow = () => {
    addToCart(buildCartPayload());
    setCartOpen(false);
    router.push('/checkout');
  };

  const handleAddBundle = () => {
    addToCart(buildCartPayload());
    bundleItems.forEach((acc, index) => {
      const discountApplied = index === 0 ? bundleDiscount : 0;
      addToCart({
        configKey: `acc__${acc.id}${discountApplied > 0 ? '__bundle' : ''}`,
        productId: acc.id,
        slug: acc.id,
        sku: acc.sku,
        name: acc.name,
        shortName: acc.shortName,
        imageUrl: acc.imageUrl,
        ramLabel: acc.category,
        ssdLabel: discountApplied > 0 ? 'Bundle Discount Applied' : acc.specLine.split('·')[0].trim(),
        warrantyTier: 'accessory',
        warrantyLabel: acc.warranty,
        unitPrice: Math.max(100, acc.price - discountApplied),
        mrp: acc.mrp,
        isAccessory: true,
      });
    });
  };

  const toggleBundleItem = (id: string) => {
    setSelectedBundleIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activePhotoUrl = product.galleryImages[angle] || product.imageUrl;

  return (
    <div className="mx-auto max-w-[1400px] px-4 sm:px-6 py-6 md:py-10 pb-28 md:pb-14">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#64748B]">
        <div className="flex items-center gap-1.5">
          <Link href="/" className="hover:text-[#0F172A]">
            Home
          </Link>
          <span>/</span>
          <Link href="/laptops" className="hover:text-[#0F172A]">
            Laptops
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#0F172A]">{product.brand}</span>
        </div>

        <button
          type="button"
          onClick={() => toggleCompare(product.id)}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
            isCompared
              ? 'border-[#1B2767] bg-[#1B2767] text-white'
              : 'border-[#E5E7EB] bg-white text-[#475569] hover:text-[#0F172A]'
          }`}
        >
          {isCompared ? (
            <Check className="h-3.5 w-3.5" strokeWidth={2} />
          ) : (
            <GitCompareArrows className="h-3.5 w-3.5" strokeWidth={1.5} />
          )}
          {isCompared ? 'Comparing' : 'Compare'}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
        {/* LEFT COLUMN */}
        <div className="xl:col-span-7 space-y-6">
          <div className="space-y-3">
            <HardwareStudioVisual
              visualType={product.visualType}
              imageUrl={activePhotoUrl}
              label={product.shortName}
              tag="Showroom Display"
              className="aspect-[16/10] rounded-2xl shadow-xs"
            />

            <div className="grid grid-cols-4 gap-2.5">
              {GALLERY_ANGLES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setAngle(item.id)}
                  className={`rounded-xl border py-2.5 px-2 text-xs font-medium transition-colors ${
                    angle === item.id
                      ? 'border-[#1B2767] bg-[#F5F5F7] text-[#1B2767] font-semibold'
                      : 'border-[#E5E7EB] bg-white text-[#475569] hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* 40-Point Hardware Health Card */}
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-6 shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E5E7EB]">
              <div>
                <h2 className="font-display text-base font-bold text-[#0F172A]">
                  40-Point Hardware Health Card
                </h2>
                <p className="text-xs text-[#64748B]">
                  Verified by our Hakim Para, Siliguri engineering team
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF3] px-3 py-1 text-xs font-semibold text-[#14532D]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={1.75} />
                40/40 Passed
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              <div className="flex justify-between py-2 border-b border-[#E5E7EB]">
                <span className="text-[#64748B]">Battery Health</span>
                <span className="font-semibold text-[#0F172A] tabular-nums">
                  {product.diagnostics.batteryHealthPct}%
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#E5E7EB]">
                <span className="text-[#64748B]">Charge Cycles</span>
                <span className="font-semibold text-[#0F172A] tabular-nums">
                  {product.diagnostics.chargeCycles} Cycles
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#E5E7EB]">
                <span className="text-[#64748B]">SSD Health</span>
                <span className="font-semibold text-[#0F172A] tabular-nums">
                  {product.diagnostics.ssdHealthPct}%
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#E5E7EB]">
                <span className="text-[#64748B]">Motherboard</span>
                <span className="font-semibold text-[#16A34A]">100% Untouched</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#E5E7EB]">
                <span className="text-[#64748B]">Original Charger</span>
                <span className="font-semibold text-[#0F172A]">Included</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[#E5E7EB]">
                <span className="text-[#64748B]">Warranty</span>
                <span className="font-semibold text-[#0F172A]">
                  {warrantyTier === '1-year' ? '1 Year Extended' : '6 Months Included'}
                </span>
              </div>
            </div>
          </div>

          {/* Frequently Bought Together Accessory Bundle Box */}
          <div className="rounded-2xl border border-[#E5E7EB] bg-[#F5F5F7] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="font-display text-base font-bold text-[#0F172A]">
                  Frequently Bought Together
                </h2>
                <p className="text-xs text-[#475569]">
                  Select 2 or more accessories below to unlock an instant ₹300 bundle discount.
                </p>
              </div>
              {bundleDiscount > 0 && (
                <span className="rounded-full bg-[#ECFDF3] px-2.5 py-1 text-xs font-bold text-[#14532D]">
                  ₹300 Bundle Savings Active
                </span>
              )}
            </div>

            <div className="space-y-2.5">
              {BUNDLE_ACCESSORIES.map((acc) => {
                const checked = selectedBundleIds.includes(acc.id);
                return (
                  <label
                    key={acc.id}
                    className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-3 transition-colors ${
                      checked
                        ? 'border-[#1B2767] bg-white'
                        : 'border-[#E5E7EB] bg-white/60'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleBundleItem(acc.id)}
                        className="h-4 w-4 accent-[#1B2767]"
                      />
                      <HardwareStudioVisual
                        imageUrl={acc.imageUrl}
                        label={acc.shortName}
                        compact
                        className="h-11 w-12 shrink-0 rounded-lg"
                      />
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-[#0F172A]">
                          {acc.name}
                        </div>
                        <div className="truncate text-xs text-[#64748B]">{acc.specLine}</div>
                      </div>
                    </div>

                    <span className="tabular-nums text-sm font-bold text-[#0F172A] shrink-0">
                      +{formatINR(acc.price)}
                    </span>
                  </label>
                );
              })}
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#E5E7EB] pt-4">
              <div>
                <span className="text-xs text-[#475569]">
                  Combined Total ({1 + bundleItems.length} items):{' '}
                </span>
                <span className="tabular-nums text-lg font-extrabold text-[#0F172A]">
                  {formatINR(finalPrice + bundleAccessoriesTotal)}
                </span>
              </div>
              <button
                type="button"
                onClick={handleAddBundle}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B2767] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#131C4E]"
              >
                <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.75} />
                Add Bundle to Bag
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (STICKY) */}
        <div className="xl:col-span-5">
          <div className="xl:sticky xl:top-28 rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-6 space-y-5 shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
            <div>
              <p className="text-xs font-semibold text-[#16A34A]">
                Imported Showroom Display · {product.diagnostics.cosmeticGrade}
              </p>
              <h1 className="font-display mt-1 text-2xl font-extrabold text-[#0F172A]">
                {product.name}
              </h1>
              <p className="mt-1 text-xs text-[#64748B]">{product.originNote}</p>
            </div>

            <div className="rounded-xl bg-[#F5F5F7] p-4 space-y-1">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span className="tabular-nums text-3xl font-extrabold text-[#0F172A]">
                  {formatINR(finalPrice)}
                </span>
                <span className="tabular-nums text-sm text-[#64748B] line-through">
                  {formatINR(product.mrp)}
                </span>
                <span className="rounded-full bg-[#FEF2F2] px-2.5 py-0.5 text-xs font-bold text-[#DC2626]">
                  {savingsPct}% OFF
                </span>
              </div>
              <p className="text-xs font-semibold text-[#16A34A] tabular-nums">
                Save {formatINR(savingsVsMrp)} vs. retail MRP
              </p>
              <p className="text-xs text-[#475569] tabular-nums pt-0.5">
                EMI starts at {formatINR(monthlyEmi)}/mo · GST Invoice available
              </p>
            </div>

            {/* RAM Selector */}
            <div>
              <span className="block text-xs font-semibold text-[#0F172A] mb-2">
                Memory (RAM)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {product.ramUpgrades.map((opt) => {
                  const active = selectedRam.id === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedRamId(opt.id)}
                      className={`rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                        active
                          ? 'border-[#1B2767] bg-[#1B2767]/5 text-[#1B2767]'
                          : 'border-[#E5E7EB] bg-white text-[#0F172A] hover:border-slate-300'
                      }`}
                    >
                      <span className="block text-xs font-semibold">{opt.specValue}</span>
                      <span className="tabular-nums text-[11px] text-[#64748B]">
                        {opt.priceDelta === 0 ? 'Included' : `+${formatINR(opt.priceDelta)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* SSD Selector */}
            <div>
              <span className="block text-xs font-semibold text-[#0F172A] mb-2">
                NVMe Storage
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {product.ssdUpgrades.map((opt) => {
                  const active = selectedSsd.id === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedSsdId(opt.id)}
                      className={`rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                        active
                          ? 'border-[#1B2767] bg-[#1B2767]/5 text-[#1B2767]'
                          : 'border-[#E5E7EB] bg-white text-[#0F172A] hover:border-slate-300'
                      }`}
                    >
                      <span className="block text-xs font-semibold">{opt.specValue}</span>
                      <span className="tabular-nums text-[11px] text-[#64748B]">
                        {opt.priceDelta === 0 ? 'Included' : `+${formatINR(opt.priceDelta)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Warranty */}
            <div>
              <span className="block text-xs font-semibold text-[#0F172A] mb-2">
                Warranty Plan
              </span>
              <div className="grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => setWarrantyTier('6-month')}
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs ${
                    warrantyTier === '6-month'
                      ? 'border-[#1B2767] bg-[#1B2767]/5 text-[#1B2767]'
                      : 'border-[#E5E7EB] bg-white text-[#0F172A]'
                  }`}
                >
                  <span className="font-semibold">6-Month Store Testing Warranty</span>
                  <span className="font-semibold text-[#16A34A]">Included</span>
                </button>
                <button
                  type="button"
                  onClick={() => setWarrantyTier('1-year')}
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs ${
                    warrantyTier === '1-year'
                      ? 'border-[#1B2767] bg-[#1B2767]/5 text-[#1B2767]'
                      : 'border-[#E5E7EB] bg-white text-[#0F172A]'
                  }`}
                >
                  <span className="font-semibold">1-Year Extended Comprehensive Warranty</span>
                  <span className="tabular-nums font-semibold">+₹2,499</span>
                </button>
              </div>
            </div>

            {/* Pan-India Delivery Estimator */}
            <div className="rounded-xl border border-[#E5E7EB] bg-[#F5F5F7] p-3.5">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]">
                  <MapPin className="h-3.5 w-3.5 text-[#1B2767]" strokeWidth={1.75} />
                  Pan-India Delivery Estimator
                </span>
                <div className="flex gap-1">
                  {['734001', '700001', '560001', '110001'].map((sample) => (
                    <button
                      key={sample}
                      type="button"
                      onClick={() => setPinCode(sample)}
                      className={`tabular-nums rounded px-1.5 py-0.5 text-[10px] font-medium ${
                        pinCode === sample
                          ? 'bg-[#1B2767] text-white'
                          : 'bg-white text-[#475569] ring-1 ring-[#E5E7EB]'
                      }`}
                    >
                      {sample}
                    </button>
                  ))}
                </div>
              </div>

              <input
                type="text"
                maxLength={6}
                value={pinCode}
                onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ''))}
                placeholder="Enter 6-digit PIN"
                className="tabular-nums w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#0F172A] focus:border-[#1B2767] focus:outline-none"
              />

              <div className="mt-2.5 text-xs">
                {pinStatus.valid ? (
                  <div className="space-y-0.5">
                    <div className="font-semibold text-[#14532D]">
                      {pinStatus.cityLabel} · {pinStatus.eta}
                    </div>
                    <p className="text-[11px] text-[#475569]">{pinStatus.courierNote}</p>
                  </div>
                ) : (
                  <p className="text-[11px] text-[#DC2626]">{pinStatus.eta}</p>
                )}
              </div>
            </div>

            {/* Dual CTAs & Payment Strip */}
            <div className="hidden md:grid grid-cols-1 gap-2.5">
              <div className="grid grid-cols-5 gap-2">
                <button
                  type="button"
                  onClick={handleAddToBag}
                  className="col-span-3 flex items-center justify-center gap-2 rounded-xl bg-[#1B2767] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#131C4E]"
                >
                  <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
                  Add to Bag
                </button>
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="col-span-2 flex items-center justify-center rounded-xl border border-[#1B2767] bg-white px-4 py-3 text-sm font-semibold text-[#1B2767] transition-colors hover:bg-[#F5F5F7]"
                >
                  Buy Now
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  openWhatsAppPreview({
                    product,
                    configSummary,
                    finalPrice,
                  })
                }
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#16A34A] bg-white px-4 py-2.5 text-xs font-semibold text-[#16A34A] transition-colors hover:bg-[#ECFDF3]"
              >
                <Video className="h-4 w-4" strokeWidth={1.75} />
                See Exact Unit on WhatsApp Video
              </button>

              <p className="text-center text-[11px] text-[#64748B] pt-1">
                UPI · Cards · EMI · NetBanking · GST Invoice
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* BELOW THE FOLD: Clean Underline Tabs */}
      <section className="mt-12 rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-8 shadow-[0_1px_3px_rgba(15,23,42,0.06)]">
        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar border-b border-[#E5E7EB]">
          {(
            [
              { id: 'specs', label: 'Specifications' },
              { id: 'box', label: "What's in the Box" },
              { id: 'qc', label: '40-Point Check' },
              { id: 'shipping', label: 'Shipping & Warranty' },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative shrink-0 pb-3 text-sm font-semibold transition-colors ${
                  active ? 'text-[#1B2767]' : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                {tab.label}
                {active && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#1B2767]" />
                )}
              </button>
            );
          })}
        </div>

        <div className="pt-6">
          {activeTab === 'specs' && (
            <div className="grid grid-cols-1 gap-x-8 md:grid-cols-2 text-sm">
              {[
                ['Processor', product.processor],
                ['Performance Tier', product.cpuBenchmarkTier],
                ['Memory (RAM)', selectedRam.specValue],
                ['Storage', selectedSsd.specValue],
                ['Display', product.display],
                ['Graphics', product.graphics],
                ['Ports', product.ports],
                ['Weight & Chassis', product.weight],
                ['Operating System', product.os],
                ['Best Suited For', product.recommendedUseCase],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-[#E5E7EB] py-3"
                >
                  <span className="text-[#64748B]">{k}</span>
                  <span className="font-medium text-[#0F172A] sm:text-right">{v}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'box' && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {product.boxContents.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl bg-[#F5F5F7] p-4 text-sm font-medium text-[#0F172A]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0" strokeWidth={1.75} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'qc' && (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {INSPECTION_CHECKLIST.slice(0, 6).map((chk) => (
                <div
                  key={chk.id}
                  className="rounded-xl border border-[#E5E7EB] bg-[#F5F5F7] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#1B2767]">{chk.category}</span>
                    <span className="rounded-full bg-[#ECFDF3] px-2 py-0.5 text-[11px] font-semibold text-[#14532D]">
                      Passed
                    </span>
                  </div>
                  <p className="mt-1 font-display text-sm font-bold text-[#0F172A]">
                    {chk.title}
                  </p>
                  <p className="mt-1 text-xs text-[#475569]">{chk.passCriteria}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 text-sm">
              <div className="rounded-xl bg-[#F5F5F7] p-4">
                <h4 className="font-display font-bold text-[#0F172A]">
                  Insured Pan-India Delivery
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                  Shipped across 19,000+ Indian PIN codes in air-column protective packaging via Bluedart and Delhivery Air.
                </p>
              </div>
              <div className="rounded-xl bg-[#F5F5F7] p-4">
                <h4 className="font-display font-bold text-[#0F172A]">
                  Pre-Dispatch Video Check
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                  Review your laptop&apos;s serial number, cosmetic finish, and battery report on WhatsApp video before dispatch.
                </p>
              </div>
              <div className="rounded-xl bg-[#F5F5F7] p-4">
                <h4 className="font-display font-bold text-[#0F172A]">
                  7-Day Swap &amp; Store Warranty
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                  Backed by a 7-day replacement guarantee plus 6-month (or 1-year extended) warranty from our Hakim Para lab.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="md:hidden fixed inset-x-0 bottom-[60px] z-30 border-t border-[#E5E7EB] bg-white px-4 py-2.5">
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() =>
              openWhatsAppPreview({
                product,
                configSummary,
                finalPrice,
              })
            }
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#16A34A] bg-white py-2.5 text-xs font-semibold text-[#16A34A]"
          >
            <Video className="h-4 w-4" strokeWidth={1.75} />
            WhatsApp Video
          </button>
          <button
            type="button"
            onClick={handleBuyNow}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1B2767] py-2.5 text-xs font-semibold text-white"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
            Buy Now · {formatINR(finalPrice)}
          </button>
        </div>
      </div>
    </div>
  );
}
