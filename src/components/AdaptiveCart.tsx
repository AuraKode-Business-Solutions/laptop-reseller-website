'use client';

import React from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { ACCESSORIES_CATALOG, formatINR } from '@/data/technoCatalog';
import { useTechnoStore } from '@/store/useTechnoStore';
import { useHasHydrated } from '@/hooks/useHasHydrated';
import { useViewportMode } from '@/hooks/useViewportMode';
import { HardwareStudioVisual } from './HardwareStudioVisual';

const BAG_UPSELLS = ACCESSORIES_CATALOG.filter((a) =>
  ['acc-usbc-65w', 'acc-sleeve-14', 'acc-stand-alu'].includes(a.id)
);

export function AdaptiveCart() {
  const hydrated = useHasHydrated();
  const mode = useViewportMode();

  const cartOpen = useTechnoStore((s) => s.cartOpen);
  const setCartOpen = useTechnoStore((s) => s.setCartOpen);
  const cart = useTechnoStore((s) => s.cart);
  const addToCart = useTechnoStore((s) => s.addToCart);
  const updateCartQty = useTechnoStore((s) => s.updateCartQty);
  const removeFromCart = useTechnoStore((s) => s.removeFromCart);

  const safeCart = hydrated ? cart : [];
  const totalAmount = safeCart.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
  const totalMrp = safeCart.reduce((acc, item) => acc + item.mrp * item.quantity, 0);
  const totalSavings = Math.max(0, totalMrp - totalAmount);

  const cartProductIds = new Set(safeCart.map((c) => c.productId));
  const availableUpsells = BAG_UPSELLS.filter((u) => !cartProductIds.has(u.id));

  const CartBody = (
    <div className="flex h-full flex-col text-[#0F172A]">
      <div className="flex items-center justify-between border-b border-[#E5E7EB] px-5 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5F5F7] text-[#1B2767]">
            <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-[#0F172A]">
              Your Shopping Bag
            </h2>
            <p className="text-xs text-[#64748B]">
              {safeCart.reduce((acc, i) => acc + i.quantity, 0)} item(s) · 24×7 Express Dispatch
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setCartOpen(false)}
          aria-label="Close bag"
          className="rounded-lg border border-[#E5E7EB] p-2 text-[#64748B] hover:bg-[#F5F5F7] hover:text-[#0F172A]"
        >
          <X className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
        {safeCart.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E5E7EB] bg-[#F5F5F7] px-6 py-12 text-center">
            <ShoppingBag className="h-8 w-8 text-[#64748B]" strokeWidth={1.5} />
            <p className="font-display mt-3 text-base font-bold text-[#0F172A]">
              Your bag is empty
            </p>
            <p className="mt-1 text-xs text-[#475569]">
              Browse imported showroom laptops and genuine laptop accessories.
            </p>
            <Link
              href="/laptops"
              onClick={() => setCartOpen(false)}
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#1B2767] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#131C4E]"
            >
              Shop Laptops
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {safeCart.map((item) => (
              <div
                key={item.configKey}
                className="flex gap-3 rounded-xl border border-[#E5E7EB] bg-white p-3.5"
              >
                <HardwareStudioVisual
                  visualType={item.visualType}
                  imageUrl={item.imageUrl}
                  label={item.shortName}
                  compact
                  className="shrink-0"
                />
                <div className="flex flex-1 flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={item.isAccessory ? '/accessories' : `/laptops/${item.slug}`}
                        onClick={() => setCartOpen(false)}
                        className="font-display truncate text-sm font-semibold text-[#0F172A] hover:text-[#1B2767]"
                      >
                        {item.shortName}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.configKey)}
                        aria-label={`Remove ${item.shortName}`}
                        className="text-[#64748B] hover:text-[#DC2626]"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                    </div>
                    <p className="mt-0.5 text-xs text-[#475569]">
                      {item.ramLabel} {item.ssdLabel ? `· ${item.ssdLabel}` : ''}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-[#16A34A]">
                      {item.warrantyLabel}
                    </p>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-lg border border-[#E5E7EB] bg-[#F5F5F7]">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.configKey, -1)}
                        aria-label="Decrease quantity"
                        className="p-1.5 text-[#475569] hover:text-[#0F172A]"
                      >
                        <Minus className="h-3 w-3" strokeWidth={1.75} />
                      </button>
                      <span className="tabular-nums px-2 text-xs font-semibold text-[#0F172A]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.configKey, 1)}
                        aria-label="Increase quantity"
                        className="p-1.5 text-[#475569] hover:text-[#0F172A]"
                      >
                        <Plus className="h-3 w-3" strokeWidth={1.75} />
                      </button>
                    </div>

                    <div className="tabular-nums text-sm font-bold text-[#0F172A]">
                      {formatINR(item.unitPrice * item.quantity)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* In-Drawer Accessory Upsells */}
        {availableUpsells.length > 0 && (
          <div className="border-t border-[#E5E7EB] pt-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-2.5">
              Essential Laptop Add-Ons
            </p>
            <div className="space-y-2">
              {availableUpsells.map((acc) => (
                <div
                  key={acc.id}
                  className="flex items-center justify-between gap-2.5 rounded-xl border border-[#E5E7EB] bg-[#F5F5F7] p-2.5"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <HardwareStudioVisual
                      imageUrl={acc.imageUrl}
                      label={acc.shortName}
                      compact
                      className="h-11 w-12 shrink-0 rounded-lg"
                    />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold text-[#0F172A]">
                        {acc.shortName}
                      </div>
                      <div className="tabular-nums text-[11px] font-bold text-[#1B2767]">
                        {formatINR(acc.price)}
                      </div>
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
                    className="shrink-0 rounded-lg border border-[#1B2767] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#1B2767] hover:bg-[#1B2767] hover:text-white transition-colors"
                  >
                    + Add
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {safeCart.length > 0 && (
        <div className="border-t border-[#E5E7EB] bg-[#F5F5F7] px-5 py-4 space-y-3">
          <div className="flex items-center justify-between rounded-lg bg-[#ECFDF3] px-3 py-2 text-xs text-[#14532D]">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <ShieldCheck className="h-4 w-4 text-[#16A34A]" strokeWidth={1.75} />
              Total Savings vs. MRP
            </span>
            <span className="tabular-nums font-bold">{formatINR(totalSavings)}</span>
          </div>

          <div className="flex items-baseline justify-between">
            <span className="text-sm font-medium text-[#475569]">Subtotal (GST Included)</span>
            <span className="tabular-nums text-xl font-bold text-[#0F172A]">
              {formatINR(totalAmount)}
            </span>
          </div>

          <Link
            href="/checkout"
            onClick={() => setCartOpen(false)}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1B2767] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#131C4E]"
          >
            Proceed to 24×7 Checkout
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </div>
      )}
    </div>
  );

  return (
    <AnimatePresence>
      {cartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#0A0F1F]/45 backdrop-blur-[2px]"
          onClick={() => setCartOpen(false)}
        >
          {mode === 'mobile' ? (
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 34 }}
              drag="y"
              dragConstraints={{ top: 0 }}
              dragElastic={0.15}
              onDragEnd={(_, info) => {
                if (info.offset.y > 120 || info.velocity.y > 500) {
                  setCartOpen(false);
                }
              }}
              onClick={(e) => e.stopPropagation()}
              className="fixed inset-x-0 bottom-0 flex max-h-[88vh] flex-col rounded-t-2xl border-t border-[#E5E7EB] bg-white shadow-2xl"
            >
              <div className="flex justify-center pt-3 pb-1">
                <span className="h-1.5 w-12 rounded-full bg-slate-300" />
              </div>
              {CartBody}
            </motion.div>
          ) : mode === 'tablet' ? (
            <div className="flex h-full items-center justify-center p-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                onClick={(e) => e.stopPropagation()}
                className="flex max-h-[82vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl"
              >
                {CartBody}
              </motion.div>
            </div>
          ) : (
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="fixed inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-[#E5E7EB] bg-white shadow-2xl"
            >
              {CartBody}
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
