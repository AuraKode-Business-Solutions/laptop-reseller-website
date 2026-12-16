'use client';

import React from 'react';
import Image from 'next/image';
import type { ChassisVisualType } from '@/data/technoCatalog';

export type StudioAngle = 'front' | 'profile' | 'deck' | 'thermal';

const FALLBACK_PHOTO_BY_TYPE: Record<ChassisVisualType, string> = {
  'thinkpad-x1': 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=1200&q=85',
  'thinkpad-t14': 'https://images.unsplash.com/photo-1548092390-991d752538dc?auto=format&fit=crop&w=1200&q=85',
  'macbook-air': 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=1200&q=85',
  'macbook-pro': 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=85',
  latitude: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1200&q=85',
  xps: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1200&q=85',
  elitebook: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=85',
  zbook: 'https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&w=1200&q=85',
  zenbook: 'https://images.unsplash.com/photo-1504707748692-419802cf939d?auto=format&fit=crop&w=1200&q=85',
  probook: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=85',
};

interface HardwareStudioVisualProps {
  visualType?: ChassisVisualType;
  imageUrl?: string;
  label?: string;
  tag?: string;
  compact?: boolean;
  className?: string;
}

export function HardwareStudioVisual({
  visualType = 'thinkpad-x1',
  imageUrl,
  label,
  tag,
  compact = false,
  className = '',
}: HardwareStudioVisualProps) {
  const src = imageUrl || FALLBACK_PHOTO_BY_TYPE[visualType];

  return (
    <div
      className={`relative overflow-hidden bg-[#F5F5F7] ${
        compact ? 'h-18 w-22 rounded-lg' : 'aspect-[4/3] w-full rounded-xl'
      } ${className}`}
    >
      <Image
        src={src}
        alt={label || 'Techno Computech showroom laptop'}
        fill
        sizes={compact ? '88px' : '(max-width: 768px) 100vw, 480px'}
        className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
      />

      {!compact && tag && (
        <span className="absolute top-3 left-3 z-10 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#0F172A] shadow-xs">
          {tag}
        </span>
      )}
    </div>
  );
}
