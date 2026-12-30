import { getStore } from '@netlify/blobs';
export default async (req) => {
  if (req.headers.get('x-hyb') !== 'hybride-2027') return new Response('nope', { status: 401 });
  const store = await getStore('hybride');
  if (req.method === 'GET') {
    const data = await store.get('backup');
    return new Response(data || 'null', { status: 200, headers: { 'content-type': 'application/json' } });
  }
  if (req.method === 'POST') {
    const body = await req.text();
    await store.set('backup', body);
    await store.set('backup-' + new Date().toISOString().slice(0, 10), body);
    return new Response('{"ok":true}', { status: 200, headers: { 'content-type': 'application/json' } });
  }
  return new Response('method?', { status: 405 });
};
