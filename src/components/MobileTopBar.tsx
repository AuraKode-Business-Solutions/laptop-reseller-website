'use client';

import React from 'react';
import Link from 'next/link';
import { Search, Video } from 'lucide-react';
import { useTechnoStore } from '@/store/useTechnoStore';
import { TechnoLogo } from './brand/TechnoLogo';

export function MobileTopBar() {
  const setCommandSearchOpen = useTechnoStore((s) => s.setCommandSearchOpen);

  return (
    <header className="md:hidden sticky top-0 z-40 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-md px-4 py-2.5">
      <div className="flex items-center justify-between gap-2">
        <Link href="/">
          <TechnoLogo variant="compact" surface="light" />
        </Link>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setCommandSearchOpen(true)}
            aria-label="Search laptops and accessories"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F3F4F6] text-[#0F172A]"
          >
            <Search className="h-4 w-4" strokeWidth={1.75} />
          </button>

          <Link
            href="/video-demo"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF3] px-3 py-2 text-xs font-semibold text-[#14532D] whitespace-nowrap"
          >
            <Video className="h-3.5 w-3.5 text-[#16A34A]" strokeWidth={1.75} />
            <span>Live Video</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
