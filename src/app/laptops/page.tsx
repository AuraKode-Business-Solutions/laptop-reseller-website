import { Suspense } from 'react';
import { CatalogClient } from '@/components/CatalogClient';

export default function LaptopsCatalogPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1400px] px-6 py-12 text-sm text-[#525D6D]">
          Loading Siliguri showroom inventory...
        </div>
      }
    >
      <CatalogClient />
    </Suspense>
  );
}
