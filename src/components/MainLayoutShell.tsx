'use client';

import React from 'react';
import { useTechnoStore } from '@/store/useTechnoStore';
import { useHasHydrated } from '@/hooks/useHasHydrated';

export function MainLayoutShell({ children }: { children: React.ReactNode }) {
  const hydrated = useHasHydrated();
  const compareIds = useTechnoStore((s) => s.compareIds);
  const hasCompareBar = hydrated && compareIds.length > 0;

  return (
    <div
      className={`flex-1 md:pl-[72px] xl:pl-0 transition-[padding] duration-200 ${
        hasCompareBar ? 'pb-28 md:pb-24' : 'pb-16 md:pb-0'
      }`}
    >
      {children}
    </div>
  );
}
