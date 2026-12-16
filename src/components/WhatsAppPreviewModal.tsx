'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, ExternalLink, ShieldCheck, Video, X } from 'lucide-react';
import { buildWhatsAppUrl, formatINR, STORE_INFO } from '@/data/technoCatalog';
import { useTechnoStore } from '@/store/useTechnoStore';

export function WhatsAppPreviewModal() {
  const ctx = useTechnoStore((s) => s.whatsAppPreview);
  const close = useTechnoStore((s) => s.closeWhatsAppPreview);
  const [city, setCity] = useState('');
  const [copied, setCopied] = useState(false);

  if (!ctx) return null;

  const { product, configSummary, finalPrice } = ctx;
  const messageText = `Hi Techno Computech Siliguri, I want a 2-minute live WhatsApp video check for:\n• Unit: ${product.name}\n• Configuration: ${configSummary}\n• Price: ${formatINR(finalPrice)}${
    city.trim() ? `\n• Delivery City: ${city.trim()}` : ''
  }\nPlease show physical condition, serial number & battery health.`;

  const whatsappHref = buildWhatsAppUrl(messageText);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(messageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-[#111827]/40 p-0 md:p-6 backdrop-blur-[2px]"
        onClick={close}
      >
        <motion.div
          initial={{ y: 40, opacity: 0, scale: 0.98 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 40, opacity: 0, scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-lg rounded-t-2xl md:rounded-2xl border border-[#E5E7EB] bg-white p-5 md:p-6 text-[#111827] shadow-2xl"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFDF3] text-[#16803C]">
                <Video className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#111827]">
                  Live Showroom Video Check
                </h3>
                <p className="text-xs text-[#6B7280]">
                  Hakim Para Showroom · {STORE_INFO.primaryPhone}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={close}
              className="rounded-lg border border-[#E5E7EB] p-2 text-[#6B7280] hover:bg-[#F4F5F7] hover:text-[#111827]"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          <div className="mt-4 rounded-xl bg-[#F4F5F7] p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-sm font-semibold text-[#111827]">
                {product.name}
              </span>
              <span className="tabular-nums text-sm font-bold text-[#1B2767]">
                {formatINR(finalPrice)}
              </span>
            </div>
            <div className="mt-1 text-xs text-[#4B5563]">{configSummary}</div>
          </div>

          <div className="mt-4">
            <label className="block text-xs font-medium text-[#111827]">
              Your City or PIN Code (Optional)
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g. Kolkata 700091, Bengaluru, Delhi"
              className="mt-1.5 w-full rounded-lg border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#6B7280] focus:border-[#1B2767] focus:outline-none"
            />
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#6B7280]">
                WhatsApp Message Preview
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B2767] hover:underline"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <pre className="mt-1.5 whitespace-pre-wrap rounded-xl border border-[#E5E7EB] bg-[#F4F5F7] p-3 font-sans text-xs leading-relaxed text-[#111827]">
              {messageText}
            </pre>
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-lg bg-[#ECFDF3] px-3 py-2 text-xs text-[#14532D]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#16803C]" strokeWidth={1.75} />
            <span>
              Inspect chassis, hinges, BIOS serial &amp; battery health live on camera before ordering.
            </span>
          </div>

          <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#16803C] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#14532D]"
            >
              Start WhatsApp Video Check
              <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
            </a>
            <button
              type="button"
              onClick={close}
              className="rounded-lg border border-[#E5E7EB] bg-white px-4 py-3 text-sm font-medium text-[#4B5563] hover:bg-[#F4F5F7]"
            >
              Close
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
