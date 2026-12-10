import { cookies } from 'next/headers';
import { createHash, timingSafeEqual } from 'node:crypto';
import Booking from '../../boka/booking';

export default async function AdminRitning() {
  const password = process.env.FLOOR_PLAN_ADMIN_PASSWORD;
  const session = (await cookies()).get('nv_floor_admin')?.value ?? '';
  const hash = (value: string) => createHash('sha256').update(value).digest();
  const allowed = password && timingSafeEqual(
    hash(session),
    hash(hash('night-vibe-floor-admin:' + password).toString('hex')),
  );
  if (!allowed) return <main><p>Personalåtkomst krävs.</p><a href="/admin/ritning/login">Logga in</a></main>;
  return <main><Booking edit /></main>;
}
