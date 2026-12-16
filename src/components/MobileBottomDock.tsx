'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Laptop,
  Plug,
  ShoppingBag,
  Wrench,
} from 'lucide-react';
import { useTechnoStore } from '@/store/useTechnoStore';
import { useHasHydrated } from '@/hooks/useHasHydrated';

export function MobileBottomDock() {
  const pathname = usePathname();
  const hydrated = useHasHydrated();

  const cart = useTechnoStore((s) => s.cart);
  const setCartOpen = useTechnoStore((s) => s.setCartOpen);

  const cartCount = hydrated ? cart.reduce((acc, item) => acc + item.quantity, 0) : 0;

  return (
    <nav className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-[#E5E7EB] bg-white px-2 py-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
      <div className="grid grid-cols-5 items-center">
        <Link
          href="/"
          className={`flex flex-col items-center gap-0.5 rounded-lg py-1.5 text-[11px] font-medium ${
            pathname === '/' ? 'text-[#1B2767] font-semibold' : 'text-[#64748B]'
          }`}
        >
          <Home className="h-5 w-5" strokeWidth={1.75} />
          <span>Home</span>
        </Link>

        <Link
          href="/laptops"
          className={`flex flex-col items-center gap-0.5 rounded-lg py-1.5 text-[11px] font-medium ${
            pathname.startsWith('/laptops') ? 'text-[#1B2767] font-semibold' : 'text-[#64748B]'
          }`}
        >
          <Laptop className="h-5 w-5" strokeWidth={1.75} />
          <span>Laptops</span>
        </Link>

        <Link
          href="/accessories"
          className={`flex flex-col items-center gap-0.5 rounded-lg py-1.5 text-[11px] font-medium ${
            pathname === '/accessories' ? 'text-[#1B2767] font-semibold' : 'text-[#64748B]'
          }`}
        >
          <Plug className="h-5 w-5" strokeWidth={1.75} />
          <span>Accessories</span>
        </Link>

        <Link
          href="/service-warranty"
          className={`flex flex-col items-center gap-0.5 rounded-lg py-1.5 text-[11px] font-medium ${
            pathname === '/service-warranty' ? 'text-[#16A34A] font-semibold' : 'text-[#64748B]'
          }`}
        >
          <Wrench className="h-5 w-5" strokeWidth={1.75} />
          <span>Repair</span>
        </Link>

        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="relative flex flex-col items-center gap-0.5 rounded-lg py-1.5 text-[11px] font-medium text-[#0F172A]"
        >
          <div className="relative">
            <ShoppingBag className="h-5 w-5 text-[#1B2767]" strokeWidth={1.75} />
            {cartCount > 0 && (
              <span className="tabular-nums absolute -top-1.5 -right-2.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#1B2767] px-1 text-[9px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </div>
          <span>Bag</span>
        </button>
      </div>
    </nav>
  );
}
