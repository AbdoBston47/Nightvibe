import { createHash, timingSafeEqual } from 'node:crypto';

export function GET(request: Request) {
  const password = process.env.FLOOR_PLAN_ADMIN_PASSWORD;
  const hash = (value: string) => createHash('sha256').update(value).digest();
  if (password && timingSafeEqual(
    hash(request.headers.get('authorization') ?? ''),
    hash('Basic ' + Buffer.from('admin:' + password).toString('base64')),
  )) {
    const session = hash('night-vibe-floor-admin:' + password).toString('hex');
    return new Response(null, { status: 303, headers: {
      Location: '/admin/ritning',
      'Cache-Control': 'no-store',
      'Set-Cookie': `nv_floor_admin=${session}; Path=/admin/ritning; HttpOnly; Secure; SameSite=Strict; Max-Age=28800`,
    } });
  }
  return new Response(password ? 'Logga in som admin.' : 'Personalåtkomst är inte aktiverad.', {
    status: password ? 401 : 503,
    headers: password
      ? { 'WWW-Authenticate': 'Basic realm="Night Vibe"', 'Cache-Control': 'no-store' }
      : { 'Cache-Control': 'no-store' },
  });
}
