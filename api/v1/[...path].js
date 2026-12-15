// ตัวกลางส่งต่อคำขอไป NVIDIA (ไม่มี API key อยู่ในไฟล์นี้)
export const config = { runtime: 'edge' };

export default async function handler(req) {
  const u = new URL(req.url);
  const path = u.pathname.replace(/^\/api/, '');
  const upstream = await fetch('https://integrate.api.nvidia.com' + path + u.search, {
    method: req.method,
    headers: {
      'content-type': 'application/json',
      'authorization': req.headers.get('authorization') || '',
    },
    body: req.method === 'GET' ? undefined : await req.text(),
  });
  return new Response(upstream.body, {
    status: upstream.status,
    headers: { 'content-type': upstream.headers.get('content-type') || 'application/json' },
  });
}
