import { EditorRoute } from '@tactile/admin/routes';
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  return <EditorRoute id={(await params).id} />;
}
