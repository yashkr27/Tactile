import { HistoryRoute } from '@tactile/admin/routes';
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  return <HistoryRoute id={(await params).id} />;
}
