// Lista de interesados del proyecto de IA privada (Cloudflare Pages Function).
// Necesita un espacio KV enlazado al proyecto con el nombre LISTA.
const PLANES = ['apoyo', 'prueba', 'anual', 'pionero', 'equipo']
const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } })

async function contar(kv) {
  let n = 0
  let cursor
  do {
    const r = await kv.list({ prefix: 'p:', cursor })
    n += r.keys.length
    cursor = r.list_complete ? undefined : r.cursor
  } while (cursor)
  return n
}

export async function onRequestGet({ env }) {
  if (!env.LISTA) return json({ error: 'sin configurar' }, 503)
  return json({ total: await contar(env.LISTA) })
}

export async function onRequestPost({ request, env }) {
  if (!env.LISTA) return json({ error: 'sin configurar' }, 503)
  let b
  try {
    b = await request.json()
  } catch {
    return json({ error: 'datos no válidos' }, 400)
  }
  const email = String(b?.email ?? '').trim().toLowerCase()
  if (b?.web) return json({ ok: true }) // trampa para robots
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !PLANES.includes(b?.plan) || b?.acepta !== true)
    return json({ error: 'datos no válidos' }, 400)
  await env.LISTA.put(`p:${email}`, JSON.stringify({ plan: b.plan, idioma: b.idioma === 'en' ? 'en' : 'es', fecha: new Date().toISOString() }))
  return json({ ok: true })
}
