export function onRequest({ request }) {
  return new Response(request.method === 'HEAD' ? null : 'This page has been permanently removed.\n', {
    status: 410,
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex', 'Cache-Control': 'public, max-age=300' },
  });
}
