import { PreviewRoute } from '@tactile/admin/routes';
export default async function Page({ params }: { params: Promise<{ revision: string }> }) {
  return <PreviewRoute id={(await params).revision} />;
}
