import { ServiceDetailRoute } from '@/routes';
export const metadata = { title: 'Service Detail | Tactile' };
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <ServiceDetailRoute slug={(await params).slug} />;
}
