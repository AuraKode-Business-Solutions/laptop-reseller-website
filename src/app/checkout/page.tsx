'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  CalendarClock,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  Landmark,
  MapPin,
  Printer,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Store,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  checkPinCodeDelivery,
  formatINR,
  getMonthlyEmi,
  STORE_INFO,
  TECHNO_CATALOG,
} from '@/data/technoCatalog';
import { useTechnoStore } from '@/store/useTechnoStore';
import { useHasHydrated } from '@/hooks/useHasHydrated';
import { HardwareStudioVisual } from '@/components/HardwareStudioVisual';
import { TechnoLogo } from '@/components/brand/TechnoLogo';

type PaymentMethod = 'upi' | 'card' | 'emi' | 'netbanking' | 'pickup';

function createOrderId(phone: string, total: number): string {
  const digits = phone.replace(/\D/g, '').slice(-4) || '7340';
  const suffix = String((total % 90) + 10);
  return `TC-${digits}${suffix}`;
}

export default function CheckoutPage() {
  const hydrated = useHasHydrated();
  const cart = useTechnoStore((s) => s.cart);
  const addToCart = useTechnoStore((s) => s.addToCart);
  const clearCart = useTechnoStore((s) => s.clearCart);
  const setCartOpen = useTechnoStore((s) => s.setCartOpen);

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [upiApp, setUpiApp] = useState<'GPay' | 'PhonePe' | 'Paytm' | 'BHIM'>('GPay');
  const [emiTenure, setEmiTenure] = useState<3 | 6 | 9 | 12>(12);
  const [gstin, setGstin] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [pinCode, setPinCode] = useState('700091');
  const [address, setAddress] = useState('');
  const [cityState, setCityState] = useState('Kolkata, West Bengal');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderId: string;
    total: number;
    methodLabel: string;
    itemsSummary: string;
    buyerName: string;
    buyerPhone: string;
    gstinUsed: string;
  } | null>(null);

  const safeCart = hydrated ? cart : [];
  const subtotal = safeCart.reduce((acc, i) => acc + i.unitPrice * i.quantity, 0);
  const pinStatus = useMemo(() => checkPinCodeDelivery(pinCode), [pinCode]);
  const emiPerMonth = getMonthlyEmi(subtotal, emiTenure);

  const handleLoadDemoUnit = () => {
    const sample = TECHNO_CATALOG[2];
    addToCart({
      configKey: `${sample.id}__base__6-month`,
      productId: sample.id,
      slug: sample.slug,
      sku: sample.sku,
      name: sample.name,
      shortName: sample.shortName,
      visualType: sample.visualType,
      imageUrl: sample.imageUrl,
      ramLabel: sample.ramIncluded,
      ssdLabel: sample.ssdIncluded,
      warrantyTier: '6-month',
      warrantyLabel: '6-Month Store Testing Warranty',
      unitPrice: sample.technoPrice,
      mrp: sample.mrp,
    });
    setCartOpen(false);
  };

  const getMethodSummary = () => {
    if (paymentMethod === 'upi') return `UPI Instant Pay (${upiApp})`;
    if (paymentMethod === 'card') return 'Credit / Debit Card';
    if (paymentMethod === 'emi')
      return `Easy Monthly EMI (${emiTenure} mos × ${formatINR(emiPerMonth)}/mo)`;
    if (paymentMethod === 'netbanking') return 'NetBanking / Bank Transfer';
    return 'Reserve & Pay at Siliguri Showroom';
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const orderId = createOrderId(phone, subtotal);
    const itemsSummary = safeCart
      .map((i) => `${i.quantity}× ${i.shortName} (${i.ramLabel} / ${i.ssdLabel})`)
      .join(', ');

    setConfirmedOrder({
      orderId,
      total: subtotal,
      methodLabel: getMethodSummary(),
      itemsSummary,
      buyerName: fullName,
      buyerPhone: phone,
      gstinUsed: gstin.trim(),
    });
    clearCart();
  };

  if (confirmedOrder) {
    const updatesHref = buildWhatsAppUrl(
      `Hi Techno Computech! My order ${confirmedOrder.orderId} is confirmed.\n• Items: ${confirmedOrder.itemsSummary}\n• Payment: ${confirmedOrder.methodLabel}\n• Total: ${formatINR(confirmedOrder.total)}\nPlease share dispatch updates & serial check.`
    );

    return (
      <div className="mx-auto max-w-2xl px-4 sm:px-6 py-10 pb-16">
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E7EB] pb-4">
            <TechnoLogo variant="full" surface="light" showTagline />
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-[#F4F5F7] px-3 py-1.5 text-xs font-semibold text-[#111827] hover:bg-white print:hidden"
            >
              <Printer className="h-3.5 w-3.5" strokeWidth={1.75} />
              Print Receipt
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ECFDF3] text-[#16803C]">
              <CheckCircle2 className="h-6 w-6" strokeWidth={1.75} />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#16803C]">
                Order #{confirmedOrder.orderId} Confirmed
              </p>
              <h1 className="font-display text-2xl font-bold text-[#111827]">
                Thank you, {confirmedOrder.buyerName}
              </h1>
            </div>
          </div>

          <div className="rounded-xl border border-[#E5E7EB] bg-[#F4F5F7] p-4 space-y-2.5 text-xs sm:text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-[#6B7280]">Items</span>
              <span className="font-semibold text-[#111827] text-right">
                {confirmedOrder.itemsSummary}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Payment Option</span>
              <span className="font-semibold text-[#1B2767]">
                {confirmedOrder.methodLabel}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Contact</span>
              <span className="tabular-nums font-medium text-[#111827]">
                {confirmedOrder.buyerPhone}
              </span>
            </div>
            {confirmedOrder.gstinUsed && (
              <div className="flex justify-between">
                <span className="text-[#6B7280]">GSTIN (Tax Invoice)</span>
                <span className="tabular-nums font-semibold text-[#111827]">
                  {confirmedOrder.gstinUsed}
                </span>
              </div>
            )}
            <div className="flex justify-between border-t border-[#E5E7EB] pt-2.5">
              <span className="font-semibold text-[#111827]">Total (GST Included)</span>
              <span className="tabular-nums text-base font-bold text-[#111827]">
                {formatINR(confirmedOrder.total)}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 print:hidden">
            <a
              href={updatesHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#16803C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#14532D]"
            >
              Get WhatsApp Order Updates
              <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
            </a>
            <Link
              href="/laptops"
              className="inline-flex items-center justify-center rounded-lg border border-[#E5E7EB] px-5 py-3 text-sm font-semibold text-[#111827] hover:bg-[#F4F5F7]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 md:py-12 pb-16">
      <div className="mb-8">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#111827]">
          Checkout
        </h1>
        <p className="mt-1 text-sm text-[#4B5563]">
          Pay via UPI, Credit &amp; Debit Cards, Easy Monthly EMI, NetBanking with GST billing, or reserve for Siliguri showroom pickup.
        </p>
      </div>

      {safeCart.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#E5E7EB] bg-[#F4F5F7] p-10 text-center max-w-xl mx-auto">
          <ShoppingBag className="mx-auto h-10 w-10 text-[#6B7280]" strokeWidth={1.5} />
          <h2 className="font-display mt-3 text-lg font-bold text-[#111827]">
            Your bag is empty
          </h2>
          <p className="mt-1 text-sm text-[#4B5563]">
            Add a product from the catalog or load a sample laptop to preview our checkout options.
          </p>
          <div className="mt-5 flex flex-col sm:flex-row justify-center gap-3">
            <Link
              href="/laptops"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1B2767] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#131C4E]"
            >
              Browse Showroom Stock
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
            <button
              type="button"
              onClick={handleLoadDemoUnit}
              className="rounded-lg border border-[#E5E7EB] bg-white px-5 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#1B2767]"
            >
              Load Sample Latitude 7430 (₹41,900)
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
          {/* Left Column: 5 Flexible Payment Options + Shipping Form */}
          <form onSubmit={handlePlaceOrder} className="xl:col-span-7 space-y-6">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#111827]">
                1. Choose Payment Method
              </h2>

              <div className="space-y-3">
                {/* 1. UPI Instant Pay */}
                <div
                  className={`rounded-xl border p-4 transition-colors ${
                    paymentMethod === 'upi'
                      ? 'border-[#1B2767] bg-[#F4F5F7]'
                      : 'border-[#E5E7EB] bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className="flex w-full items-start gap-3 text-left"
                  >
                    <Smartphone className="mt-0.5 h-5 w-5 text-[#1B2767] shrink-0" strokeWidth={1.75} />
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-[#111827]">
                          UPI Instant Pay
                        </span>
                        <span className="rounded bg-[#ECFDF3] px-2 py-0.5 text-[11px] font-semibold text-[#14532D]">
                          Zero convenience fee
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#4B5563]">
                        Google Pay, PhonePe, Paytm, or BHIM UPI
                      </p>
                    </div>
                  </button>

                  {paymentMethod === 'upi' && (
                    <div className="mt-3 flex flex-wrap gap-2 pl-8">
                      {(['GPay', 'PhonePe', 'Paytm', 'BHIM'] as const).map((app) => (
                        <button
                          key={app}
                          type="button"
                          onClick={() => setUpiApp(app)}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                            upiApp === app
                              ? 'border-[#1B2767] bg-[#1B2767] text-white'
                              : 'border-[#E5E7EB] bg-white text-[#111827]'
                          }`}
                        >
                          {app}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* 2. Credit & Debit Cards */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-colors ${
                    paymentMethod === 'card'
                      ? 'border-[#1B2767] bg-[#F4F5F7]'
                      : 'border-[#E5E7EB] bg-white hover:border-[#D1D5DB]'
                  }`}
                >
                  <CreditCard className="mt-0.5 h-5 w-5 text-[#1B2767] shrink-0" strokeWidth={1.75} />
                  <div className="flex-1">
                    <span className="font-display block text-sm font-bold text-[#111827]">
                      Credit &amp; Debit Cards
                    </span>
                    <p className="mt-0.5 text-xs text-[#4B5563]">
                      Visa, Mastercard, and RuPay supported with 256-bit bank authentication
                    </p>
                  </div>
                </button>

                {/* 3. Easy Monthly EMI */}
                <div
                  className={`rounded-xl border p-4 transition-colors ${
                    paymentMethod === 'emi'
                      ? 'border-[#1B2767] bg-[#F4F5F7]'
                      : 'border-[#E5E7EB] bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('emi')}
                    className="flex w-full items-start gap-3 text-left"
                  >
                    <CalendarClock className="mt-0.5 h-5 w-5 text-[#1B2767] shrink-0" strokeWidth={1.75} />
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-[#111827]">
                          Easy Monthly EMI
                        </span>
                        <span className="tabular-nums text-xs font-semibold text-[#1B2767]">
                          From {formatINR(getMonthlyEmi(subtotal, 12))}/mo
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#4B5563]">
                        Split across 3, 6, 9, or 12 months on major Indian credit cards
                      </p>
                    </div>
                  </button>

                  {paymentMethod === 'emi' && (
                    <div className="mt-3 pl-8 space-y-2">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {([3, 6, 9, 12] as const).map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setEmiTenure(m)}
                            className={`rounded-lg border p-2 text-left text-xs ${
                              emiTenure === m
                                ? 'border-[#1B2767] bg-[#1B2767] text-white'
                                : 'border-[#E5E7EB] bg-white text-[#111827]'
                            }`}
                          >
                            <span className="block font-bold">{m} Months</span>
                            <span className="tabular-nums text-[11px] opacity-90">
                              {formatINR(getMonthlyEmi(subtotal, m))}/mo
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* 4. NetBanking / Bank Transfer + GSTIN */}
                <div
                  className={`rounded-xl border p-4 transition-colors ${
                    paymentMethod === 'netbanking'
                      ? 'border-[#1B2767] bg-[#F4F5F7]'
                      : 'border-[#E5E7EB] bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('netbanking')}
                    className="flex w-full items-start gap-3 text-left"
                  >
                    <Landmark className="mt-0.5 h-5 w-5 text-[#1B2767] shrink-0" strokeWidth={1.75} />
                    <div className="flex-1">
                      <span className="font-display block text-sm font-bold text-[#111827]">
                        NetBanking / Bank Transfer
                      </span>
                      <p className="mt-0.5 text-xs text-[#4B5563]">
                        HDFC, ICICI, SBI, Axis, Kotak &amp; NEFT/RTGS corporate transfers
                      </p>
                    </div>
                  </button>

                  <div className="mt-3 pl-8">
                    <label className="flex items-center gap-1.5 text-[11px] font-semibold text-[#4B5563] mb-1">
                      <Building2 className="h-3.5 w-3.5 text-[#1B2767]" strokeWidth={1.5} />
                      Optional GSTIN for Business Tax Invoice
                    </label>
                    <input
                      type="text"
                      value={gstin}
                      onChange={(e) => setGstin(e.target.value.toUpperCase())}
                      placeholder="e.g. 19ABCDE1234F1Z5"
                      className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs uppercase text-[#111827] focus:border-[#1B2767] focus:outline-none"
                    />
                  </div>
                </div>

                {/* 5. Reserve & Pay at Siliguri Showroom */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('pickup')}
                  className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-colors ${
                    paymentMethod === 'pickup'
                      ? 'border-[#1B2767] bg-[#F4F5F7]'
                      : 'border-[#E5E7EB] bg-white hover:border-[#D1D5DB]'
                  }`}
                >
                  <Store className="mt-0.5 h-5 w-5 text-[#16803C] shrink-0" strokeWidth={1.75} />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-[#111827]">
                        Reserve &amp; Pay at Siliguri Showroom
                      </span>
                      <span className="rounded bg-[#ECFDF3] px-2 py-0.5 text-[11px] font-semibold text-[#14532D]">
                        24-hour free hold
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#4B5563]">
                      Inspect in person and pay via UPI, Card, or Cash at {STORE_INFO.addressLine1}, Hakim Para.
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* Shipping / Pickup Contact Details */}
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#111827]">
                2. {paymentMethod === 'pickup' ? 'Pickup Reservation Details' : 'Delivery Address'}
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#111827] mb-1">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Receiver's Full Name"
                    className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#1B2767] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#111827] mb-1">
                    Phone / WhatsApp Number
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

                {paymentMethod !== 'pickup' && (
                  <>
                    <div>
                      <label className="block text-xs font-semibold text-[#111827] mb-1">
                        6-Digit PIN Code
                      </label>
                      <input
                        required
                        type="text"
                        maxLength={6}
                        value={pinCode}
                        onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ''))}
                        className="tabular-nums w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#1B2767] focus:outline-none"
                      />
                      {pinStatus.valid && (
                        <p className="mt-1 text-[11px] font-medium text-[#16803C]">
                          {pinStatus.cityLabel} · {pinStatus.eta}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#111827] mb-1">
                        City &amp; State
                      </label>
                      <input
                        required
                        type="text"
                        value={cityState}
                        onChange={(e) => setCityState(e.target.value)}
                        className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#1B2767] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-[#111827] mb-1">
                        Street / Apartment / Landmark
                      </label>
                      <input
                        required
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="House / Flat No., Building, Locality"
                        className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#1B2767] focus:outline-none"
                      />
                    </div>
                  </>
                )}
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#1B2767] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#131C4E]"
              >
                {paymentMethod === 'pickup'
                  ? `Reserve Unit for 24 Hours (${formatINR(subtotal)} at Showroom)`
                  : paymentMethod === 'emi'
                    ? `Confirm Order on ${emiTenure}-Mo EMI (${formatINR(emiPerMonth)}/mo)`
                    : `Complete Order · ${formatINR(subtotal)}`}
              </button>
            </div>
          </form>

          {/* Right Column: Summary */}
          <div className="xl:col-span-5">
            <div className="xl:sticky xl:top-28 rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#111827]">
                Order Summary
              </h2>

              <div className="divide-y divide-[#E5E7EB]">
                {safeCart.map((item) => (
                  <div key={item.configKey} className="flex gap-3 py-3">
                    <HardwareStudioVisual
                      visualType={item.visualType}
                      imageUrl={item.imageUrl}
                      label={item.shortName}
                      compact
                      className="shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-display text-sm font-semibold text-[#111827] truncate">
                        {item.shortName} × {item.quantity}
                      </div>
                      <div className="text-xs text-[#4B5563]">
                        {item.ramLabel} · {item.ssdLabel}
                      </div>
                      <div className="text-[11px] font-medium text-[#16803C]">
                        {item.warrantyLabel}
                      </div>
                      <div className="tabular-nums mt-1 text-sm font-bold text-[#111827]">
                        {formatINR(item.unitPrice * item.quantity)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2 border-t border-[#E5E7EB] pt-4 text-sm">
                <div className="flex justify-between text-[#4B5563]">
                  <span>Subtotal (GST Included)</span>
                  <span className="tabular-nums font-semibold text-[#111827]">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-[#4B5563]">
                  <span>Insured Air Shipping</span>
                  <span className="font-semibold text-[#16803C]">Free</span>
                </div>
                <div className="flex justify-between border-t border-[#E5E7EB] pt-3 text-base font-bold text-[#111827]">
                  <span>Total Payable</span>
                  <span className="tabular-nums text-xl">{formatINR(subtotal)}</span>
                </div>
              </div>

              <div className="flex items-start gap-2 rounded-xl bg-[#ECFDF3] p-3.5 text-xs text-[#14532D]">
                <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5 text-[#16803C]" strokeWidth={1.75} />
                <span>
                  Includes signed 40-point inspection sheet, original charger, and pre-dispatch WhatsApp video proof.
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                <MapPin className="h-3.5 w-3.5 text-[#1B2767] shrink-0" strokeWidth={1.75} />
                <span>Dispatched from {STORE_INFO.fullAddress}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
