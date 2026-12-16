import { notFound } from 'next/navigation';
import { TECHNO_CATALOG } from '@/data/technoCatalog';
import { ProductDetailClient } from '@/components/ProductDetailClient';

export function generateStaticParams() {
  return TECHNO_CATALOG.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = TECHNO_CATALOG.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailClient product={product} />;
}
