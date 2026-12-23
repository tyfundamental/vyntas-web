import { useEffect, useState, type FormEvent } from 'react'
import { EMAIL, type Lang } from './content'

const GOAL_PEOPLE = 950
const PLANS = ['apoyo', 'prueba', 'anual', 'pionero', 'equipo'] as const
type Plan = (typeof PLANS)[number]
type Row = { h: string; p: string }

const es = {
  back: 'Volver al inicio',
  kicker: 'Proyecto en preparación',
  title: 'Una IA sin censura que no guarda lo que le cuentas',
  lead: 'Modelos abiertos, en servidores en España. Preguntas lo que quieras saber y te contesta. Después lo olvida.',
  facts: [
    { h: '57.000 €', p: 'para ponerla en marcha y mantenerla un año' },
    { h: '950 personas', p: 'hacen falta para conseguirlo' },
  ] as Row[],
  joined: (n: number) => `${n.toLocaleString('es-ES')} de ${GOAL_PEOPLE} personas apuntadas`,
  cta: 'Apuntarme',
  ctaNote: 'Ahora no se paga nada.',
  rows: [
    {
      t: 'El proyecto',
      text: [
        'Le preguntas algo a una IA y te contesta con un sermón. O te dice que mejor hables de otra cosa. Y la conversación se queda guardada en los servidores de una gran empresa.',
        'Quiero hacer lo contrario. Una IA que hable como habla la gente cuando hay confianza: de sexo, de política, de religión, de la muerte, de lo que te quita el sueño. Que escriba un villano que dé miedo de verdad. Que te lleve la contraria si te equivocas. Y que, cuando cierres, no recuerde nada.',
      ],
    },
    {
      t: 'Cómo funciona',
      list: [
        { h: 'Preguntas', p: 'Desde el navegador del móvil o del ordenador. Tu historial se queda en tu dispositivo.' },
        { h: 'Responde', p: 'Un modelo abierto trabaja en un servidor en España.' },
        { h: 'Se borra', p: 'Al terminar, la conversación desaparece del servidor.' },
      ],
    },
    {
      t: 'Qué incluye',
      list: [
        { h: 'Conversaciones que no se guardan', p: 'Ni para leerlas ni para entrenar modelos. Solo se conservan tus datos de acceso, los pagos y cuánto usas el servicio.' },
        { h: 'Modelos sin censura', p: 'Versiones a las que se les ha quitado la costumbre de negarse, dar rodeos y moralizar. Responden donde otros cambian de tema.' },
        { h: 'Modelos abiertos', p: 'Publicados para que cualquiera los descargue y los examine. Podrás elegir entre varios, y se añadirán otros más potentes según crezca el proyecto.' },
      ],
    },
  ] as { t: string; text?: string[]; list?: Row[] }[],
  growTitle: 'Hasta dónde puede llegar',
  grow: [
    { h: '57.000 €', p: 'Un servidor dedicado con una GPU, alquilado durante un año.' },
    { h: '135.000 €', p: 'Cuatro GPU, para modelos bastante más potentes.' },
    { h: '200.000 €', p: 'Servidor propio con cuatro GPU.' },
    { h: '325.000 €', p: 'Servidor propio con ocho GPU, para los modelos abiertos más grandes.' },
  ] as Row[],
  moneyTitle: 'En qué se gasta',
  moneyIntro: 'Reparto previsto de los primeros 57.000 €.',
  money: [
    ['Servidor, alta y 12 meses', 19885],
    ['IVA', 9893],
    ['Abogado, protección de datos y gestoría', 6000],
    ['Comisiones de la plataforma y de cobro', 5700],
    ['Vídeo y promoción', 5000],
    ['Imprevistos', 4222],
    ['Auditoría de seguridad', 3000],
    ['Web, dominio y copias', 1800],
    ['Seguro', 1500],
  ] as [string, number][],
  whoTitle: 'Quién está detrás',
  who: 'Daniel Malagón, físico y doctor en Ingeniería Electrónica. Ha investigado la fiabilidad de circuitos en el CSIC, con una estancia en el CERN, y dispositivos médicos implantables en la Universidad de Oporto.',
  whoLink: 'Ver trayectoria',
  joinTitle: 'Apúntate',
  joinIntro: 'Elige qué te interesaría. No pagas nada ni te comprometes: te aviso cuando se abra la campaña y decides entonces. Los precios son los previstos, con IVA.',
  legend: 'Qué te interesa',
  plans: {
    apoyo: { n: 'Apoyo', e: '10 €', p: 'Tu nombre en los agradecimientos y las novedades del proyecto' },
    prueba: { n: 'Prueba', e: '29 €', p: '3 meses de acceso' },
    anual: { n: 'Un año', e: '59 €', p: '12 meses de acceso' },
    pionero: { n: 'Pionero', e: '99 €', p: '12 meses, entrada antes que nadie y API' },
    equipo: { n: 'Equipo', e: '249 €', p: '12 meses para 5 personas, con API' },
  } as Record<Plan, { n: string; e: string; p: string }>,
  email: 'Tu correo electrónico',
  consent: 'Soy mayor de 18 años y acepto que me aviséis sobre este proyecto. He leído la',
  privacy: 'política de privacidad',
  submit: 'Apuntarme',
  sending: 'Enviando…',
  ok: 'Apuntado. Te aviso cuando se abra la campaña.',
  invalid: 'Escribe un correo válido, por ejemplo nombre@correo.com.',
  needConsent: 'Marca la casilla para poder apuntarte.',
  error: `No se ha podido guardar. Inténtalo de nuevo o escribe a ${EMAIL}.`,
  faqTitle: 'Preguntas',
  faq: [
    { h: '¿Qué quiere decir sin censura?', p: 'Que ninguna empresa decide qué temas son incómodos para ti. El único límite es la ley, no la opinión de nadie.' },
    { h: '¿En qué punto está?', p: 'Están hechos el diseño y el presupuesto. Lo siguiente es el prototipo.' },
    { h: '¿Pago algo ahora?', p: 'No. Esto es una lista de interesados. Si no hay gente suficiente, el proyecto no arranca y no debes nada.' },
    { h: '¿Cuándo estaría disponible?', p: 'Unos cuatro meses después de cerrar la campaña, según la previsión actual.' },
    { h: '¿Es ilimitado?', p: 'Cada cuenta tendrá un uso mensual máximo, que se dirá antes de pagar, junto con las condiciones de uso.' },
    { h: '¿Será tan buena como las grandes?', p: 'Al principio el modelo será más pequeño, y puede equivocarse. Lo que cambia es la privacidad y la libertad para preguntar.' },
  ] as Row[],
}

const en: typeof es = {
  back: 'Back to home',
  kicker: 'Project in preparation',
  title: 'An uncensored AI that doesn’t keep what you tell it',
  lead: 'Open models, on servers in Spain. You ask what you want to know and it answers. Then it forgets.',
  facts: [
    { h: '€57,000', p: 'to launch it and run it for a year' },
    { h: '950 people', p: 'are needed to get there' },
  ],
  joined: (n: number) => `${n.toLocaleString('en-GB')} of ${GOAL_PEOPLE} people signed up`,
  cta: 'Sign me up',
  ctaNote: 'There’s nothing to pay now.',
  rows: [
    {
      t: 'The project',
      text: [
        'You ask an AI something and it answers with a lecture. Or it suggests talking about something else. And the conversation stays on a big company’s servers.',
        'I want to do the opposite. An AI that talks the way people do when they trust each other: about sex, politics, religion, death, whatever keeps you up at night. One that writes a villain who is actually frightening. That disagrees when you’re wrong. And that remembers nothing once you close it.',
      ],
    },
    {
      t: 'How it works',
      list: [
        { h: 'You ask', p: 'From your phone or computer browser. Your history stays on your device.' },
        { h: 'It answers', p: 'An open model runs on a server in Spain.' },
        { h: 'It’s erased', p: 'When it ends, the conversation is gone from the server.' },
      ],
    },
    {
      t: 'What you get',
      list: [
        { h: 'Conversations that aren’t stored', p: 'Not to read them, not to train models. Only your login details, payments and how much you use the service are kept.' },
        { h: 'Uncensored models', p: 'Versions with the habit of refusing, dodging and moralising removed. They answer where others change the subject.' },
        { h: 'Open models', p: 'Published so anyone can download and examine them. You’ll choose from several, with more powerful ones added as the project grows.' },
      ],
    },
  ],
  growTitle: 'How far it can go',
  grow: [
    { h: '€57,000', p: 'A dedicated server with one GPU, rented for a year.' },
    { h: '€135,000', p: 'Four GPUs, for considerably more powerful models.' },
    { h: '€200,000', p: 'Our own server with four GPUs.' },
    { h: '€325,000', p: 'Our own server with eight GPUs, for the largest open models.' },
  ],
  moneyTitle: 'Where the money goes',
  moneyIntro: 'Planned split of the first €57,000.',
  money: [
    ['Server, setup and 12 months', 19885],
    ['VAT', 9893],
    ['Lawyer, data protection and accounting', 6000],
    ['Platform and payment fees', 5700],
    ['Video and promotion', 5000],
    ['Contingency', 4222],
    ['Security audit', 3000],
    ['Website, domain and backups', 1800],
    ['Insurance', 1500],
  ],
  whoTitle: 'Who’s behind it',
  who: 'Daniel Malagón, a physicist with a PhD in Electronic Engineering. He has researched circuit reliability at CSIC, with a stay at CERN, and implantable medical devices at the University of Porto.',
  whoLink: 'See background',
  joinTitle: 'Sign up',
  joinIntro: 'Choose what would interest you. You pay nothing and commit to nothing: I’ll let you know when the campaign opens and you decide then. Prices are the planned ones, including VAT.',
  legend: 'What interests you',
  plans: {
    apoyo: { n: 'Support', e: '€10', p: 'Your name in the credits and project news' },
    prueba: { n: 'Trial', e: '€29', p: '3 months of access' },
    anual: { n: 'One year', e: '€59', p: '12 months of access' },
    pionero: { n: 'Pioneer', e: '€99', p: '12 months, first access and API' },
    equipo: { n: 'Team', e: '€249', p: '12 months for 5 people, with API' },
  },
  email: 'Your email',
  consent: 'I’m over 18 and agree to be contacted about this project. I’ve read the',
  privacy: 'privacy policy',
  submit: 'Sign me up',
  sending: 'Sending…',
  ok: 'You’re on the list. I’ll let you know when the campaign opens.',
  invalid: 'Enter a valid email, for example name@mail.com.',
  needConsent: 'Tick the box to sign up.',
  error: `It couldn’t be saved. Try again or write to ${EMAIL}.`,
  faqTitle: 'Questions',
  faq: [
    { h: 'What does uncensored mean?', p: 'That no company decides which topics are too uncomfortable for you. The only limit is the law, not anyone’s opinion.' },
    { h: 'Where does it stand?', p: 'The design and the budget are done. The prototype comes next.' },
    { h: 'Do I pay anything now?', p: 'No. This is a list of interested people. If there aren’t enough, the project doesn’t start and you owe nothing.' },
    { h: 'When would it be available?', p: 'About four months after the campaign closes, on the current plan.' },
    { h: 'Is it unlimited?', p: 'Each account will have a monthly usage cap, stated before you pay, along with the terms of use.' },
    { h: 'Will it be as good as the big ones?', p: 'The model will be smaller at first, and it can be wrong. What changes is the privacy and the freedom to ask.' },
  ],
}

function Rows({ items }: { items: Row[] }) {
  return (
    <ul className="pai-rows">
      {items.map((x) => (
        <li key={x.h}>
          <h3>{x.h}</h3>
          <p>{x.p}</p>
        </li>
      ))}
    </ul>
  )
}

export default function PrivateAI({ lang }: { lang: Lang }) {
  const t = lang === 'es' ? es : en
  const [total, setTotal] = useState<number | null>(null)
  const [plan, setPlan] = useState<Plan>('anual')
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [trap, setTrap] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'invalid' | 'needConsent' | 'error'>('idle')

  // El recuento solo aparece si el servidor lo da: nunca se muestra una cifra inventada.
  useEffect(() => {
    fetch('/api/lista')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => typeof d?.total === 'number' && d.total > 0 && setTotal(d.total))
      .catch(() => {})
  }, [])

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    const value = email.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return setStatus('invalid')
    if (!consent) return setStatus('needConsent')
    setStatus('sending')
    try {
      const r = await fetch('/api/lista', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email: value, plan, acepta: true, idioma: lang, web: trap }),
      })
      const d = r.ok ? await r.json() : null
      setStatus(d?.ok ? 'ok' : 'error')
    } catch {
      setStatus('error')
    }
  }

  const goJoin = () => document.getElementById('apuntarse')?.scrollIntoView({ behavior: 'smooth' })
  const euros = (n: number) => (lang === 'es' ? `${String(n).replace(/\B(?=(\d{3})+$)/g, '.')} €` : `€${n.toLocaleString('en-GB')}`)
  const msg = status === 'idle' || status === 'sending' ? '' : t[status]

  return (
    <div className="pai-page">
      <article className="article pai wrap">
        <a className="back" href="#top">
          {t.back}
        </a>
        <header className="article-head pai-head">
          <div className="pai-intro">
            <p className="article-kicker">{t.kicker}</p>
            <h1>{t.title}</h1>
            <p className="article-lead">{t.lead}</p>
          </div>
          <div className="pai-panel">
            <dl>
              {t.facts.map((f) => (
                <div key={f.h}>
                  <dt>{f.h}</dt>
                  <dd>{f.p}</dd>
                </div>
              ))}
            </dl>
            {total !== null && (
              <div className="pai-count">
                <p>{t.joined(total)}</p>
                <div className="pai-bar">
                  <span style={{ width: `${Math.min(100, (total / GOAL_PEOPLE) * 100)}%` }} />
                </div>
              </div>
            )}
            <button type="button" className="btn btn-primary" onClick={goJoin}>
              {t.cta}
            </button>
            <p className="article-small">{t.ctaNote}</p>
          </div>
        </header>

        {t.rows.map((s) => (
          <section className="article-sec" key={s.t}>
            <h2>{s.t}</h2>
            {s.text && (
              <div className="pai-text">
                {s.text.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            )}
            {s.list && <Rows items={s.list} />}
          </section>
        ))}

        <section className="article-sec">
          <h2>{t.growTitle}</h2>
          <Rows items={t.grow} />
        </section>

        <section className="article-sec">
          <h2>{t.moneyTitle}</h2>
          <div>
            <p>{t.moneyIntro}</p>
            <dl className="pai-money">
              {t.money.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{euros(v)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="article-sec">
          <h2>{t.whoTitle}</h2>
          <p>
            {t.who} <a href="#fundador">{t.whoLink}</a>.
          </p>
        </section>

        <section className="article-sec" id="apuntarse">
          <h2>{t.joinTitle}</h2>
          <form className="pai-form" onSubmit={onSubmit} noValidate>
            <p>{t.joinIntro}</p>
            <fieldset>
              <legend>{t.legend}</legend>
              {PLANS.map((k) => (
                <label className="pai-plan" key={k}>
                  <input type="radio" name="plan" value={k} checked={plan === k} onChange={() => setPlan(k)} />
                  <span className="pai-plan-n">{t.plans[k].n}</span>
                  <span className="pai-plan-p">{t.plans[k].p}</span>
                  <span className="pai-plan-e">{t.plans[k].e}</span>
                </label>
              ))}
            </fieldset>
            <label className="pai-label" htmlFor="pai-email">
              {t.email}
            </label>
            <input id="pai-email" className="pai-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={status === 'invalid'} aria-describedby="pai-status" />
            <input className="pai-trap" type="text" name="web" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} />
            <div className="pai-consent">
              <input id="pai-consent" type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
              <label htmlFor="pai-consent">
                {t.consent} <a href="#privacidad">{t.privacy}</a>.
              </label>
            </div>
            <button type="submit" className="btn btn-primary" disabled={status === 'sending' || status === 'ok'}>
              {status === 'sending' ? t.sending : t.submit}
            </button>
            <p id="pai-status" className="pai-status" role="status" aria-live="polite">
              {msg}
            </p>
          </form>
        </section>

        <section className="article-sec">
          <h2>{t.faqTitle}</h2>
          <Rows items={t.faq} />
        </section>
      </article>
    </div>
  )
}
