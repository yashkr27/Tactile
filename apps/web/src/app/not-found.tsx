import { NotFoundRoute } from '@/routes';
import { PublicSurfaceShell } from '@/shell';
export default function Missing() {
  return (
    <PublicSurfaceShell>
      <NotFoundRoute />
    </PublicSurfaceShell>
  );
}
