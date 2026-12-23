// Lista de interesados del proyecto de IA privada (Cloudflare Worker).
// Los datos se guardan en el espacio KV enlazado como LISTA (jurisdicción UE).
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

async function leer(env) {
  if (!env.LISTA) return json({ error: 'sin configurar' }, 503)
  return json({ total: await contar(env.LISTA) })
}

const NOMBRES = {
  apoyo: 'Apoyo (10 €)',
  prueba: 'Prueba, 3 meses (29 €)',
  anual: 'Un año (59 €)',
  pionero: 'Pionero (99 €)',
  equipo: 'Equipo (249 €)',
}

async function avisar(env, email, plan) {
  if (!env.CORREO) return
  try {
    await env.CORREO.send({
      from: 'web@avisos.vyntas.com',
      to: 'ceo@vyntas.com',
      replyTo: email,
      subject: `Nuevo apuntado a la IA privada: ${email}`,
      text: [
        'Se ha apuntado una persona nueva a la lista de la IA privada.',
        '',
        `Correo: ${email}`,
        `Le interesa: ${NOMBRES[plan]}`,
        '',
        'No ha pagado nada. Si respondes a este mensaje, le escribes directamente a esa persona.',
      ].join('\n'),
    })
  } catch (e) {
    console.error('No se pudo enviar el aviso', e?.code ?? e?.message)
  }
}

async function guardar(request, env, ctx) {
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
  const nuevo = (await env.LISTA.get(`p:${email}`)) === null
  await env.LISTA.put(`p:${email}`, JSON.stringify({ plan: b.plan, idioma: b.idioma === 'en' ? 'en' : 'es', fecha: new Date().toISOString() }))
  if (nuevo) ctx.waitUntil(avisar(env, email, b.plan)) // la persona queda apuntada aunque falle el aviso
  return json({ ok: true })
}

export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url)
    if (pathname === '/api/lista') {
      if (request.method === 'GET') return leer(env)
      if (request.method === 'POST') return guardar(request, env, ctx)
      return json({ error: 'método no permitido' }, 405)
    }
    return env.ASSETS.fetch(request)
  },
}
