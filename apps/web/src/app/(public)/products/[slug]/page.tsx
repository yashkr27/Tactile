import { ProductDetailRoute } from '@/routes';
export const metadata = { title: 'Product Detail | Tactile' };
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <ProductDetailRoute slug={(await params).slug} />;
}
