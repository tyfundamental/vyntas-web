import { mailto, type Lang } from './content'
import Newsletter from './Newsletter'

const es = {
  back: 'Volver al inicio',
  kicker: 'Proyecto en preparación',
  title: 'Una IA abierta y privada, en servidores en España',
  lead: 'Quiero montar un chat con modelos de inteligencia artificial abiertos, alojado en España y pensado desde el principio para no guardar tus conversaciones.',
  cta: 'Quiero probarla cuando salga',
  subject: 'Quiero probar la IA privada de Vyntas',
  pathTitle: 'Qué pasa con lo que escribes',
  path: [
    { h: 'Escribes', p: 'El historial, si lo quieres, se queda en tu dispositivo.' },
    { h: 'Se filtra', p: 'Un filtro automático bloquea en el momento lo que es ilegal.' },
    { h: 'Responde', p: 'Un modelo abierto genera la respuesta en un servidor en España.' },
    { h: 'Se borra', p: 'Al terminar, el texto desaparece del servidor. No queda copia que leer después.' },
  ],
  pathNote: 'Así está diseñado el servicio. Todavía no está en marcha.',
  whyTitle: 'Por qué hacerla',
  why: [
    'Cuando usas un asistente de IA en la nube, le cuentas cosas de tu trabajo, de tu salud o de tu familia a una empresa que decide cuánto tiempo las guarda. Los modelos abiertos permiten otra cosa: instalarlos en máquinas propias y decidir uno mismo qué se conserva.',
    'También quiero que trate al usuario como a un adulto: que hable de temas polémicos o incómodos sin dar sermones, con el límite puesto en la ley.',
  ],
  dataTitle: 'Qué se guardará y qué no',
  noH: 'No se guardará',
  no: ['Lo que escribes', 'Lo que responde la IA', 'Ninguna conversación para entrenar modelos'],
  yesH: 'Sí se guardará',
  yes: ['Los datos de tu cuenta', 'Los pagos', 'Cuánto has usado el servicio, sin el contenido'],
  limitsTitle: 'Límites',
  limits: [
    'Solo para mayores de 18 años.',
    'Empezará solo con texto, sin generar imágenes ni vídeo.',
    'No ayudará con nada ilegal. Que sea privada no significa que valga todo.',
    'Se equivocará a veces, como cualquier IA. Siempre sabrás que hablas con una máquina.',
  ],
  stateTitle: 'En qué punto está',
  state: [
    'Ahora mismo hay un diseño y un presupuesto. Lo siguiente es un prototipo que se pueda enseñar funcionando.',
    'Para pagar los servidores preparo una campaña de financiación colectiva. Quien aporte recibirá uso del servicio. Aún no hay fecha, y no se admite dinero por ninguna otra vía.',
  ],
  who: 'Detrás está Daniel Malagón, físico y doctor en Ingeniería Electrónica.',
  whoLink: 'Ver trayectoria',
}

const en: typeof es = {
  back: 'Back to home',
  kicker: 'Project in preparation',
  title: 'An open, private AI on servers in Spain',
  lead: 'I want to build a chat with open artificial intelligence models, hosted in Spain and designed from the start not to store your conversations.',
  cta: 'I want to try it when it’s out',
  subject: 'I want to try the Vyntas private AI',
  pathTitle: 'What happens to what you write',
  path: [
    { h: 'You write', p: 'Your history, if you want one, stays on your device.' },
    { h: 'It’s filtered', p: 'An automatic filter blocks illegal requests on the spot.' },
    { h: 'It answers', p: 'An open model generates the reply on a server in Spain.' },
    { h: 'It’s erased', p: 'When it finishes, the text is gone from the server. No copy is left to read later.' },
  ],
  pathNote: 'This is how the service is designed. It is not running yet.',
  whyTitle: 'Why build it',
  why: [
    'When you use a cloud AI assistant, you tell things about your work, your health or your family to a company that decides how long to keep them. Open models allow something else: running them on your own machines and deciding what is kept.',
    'I also want it to treat users as adults: to discuss controversial or uncomfortable topics without lecturing, with the limit set by the law.',
  ],
  dataTitle: 'What will and won’t be stored',
  noH: 'Won’t be stored',
  no: ['What you write', 'What the AI answers', 'Any conversation to train models'],
  yesH: 'Will be stored',
  yes: ['Your account details', 'Payments', 'How much you used the service, without the content'],
  limitsTitle: 'Limits',
  limits: [
    'Adults over 18 only.',
    'It will start with text only, with no image or video generation.',
    'It won’t help with anything illegal. Private doesn’t mean anything goes.',
    'It will sometimes be wrong, like any AI. You will always know you’re talking to a machine.',
  ],
  stateTitle: 'Where it stands',
  state: [
    'Right now there is a design and a budget. Next comes a prototype that can be shown working.',
    'To pay for the servers I’m preparing a crowdfunding campaign. Backers will receive use of the service. There is no date yet, and no money is accepted any other way.',
  ],
  who: 'Behind it is Daniel Malagón, physicist with a PhD in Electronic Engineering.',
  whoLink: 'See background',
}

export default function PrivateAI({ lang }: { lang: Lang }) {
  const t = lang === 'es' ? es : en
  return (
    <>
      <article className="article pai wrap">
        <a className="back" href="#top">
          {t.back}
        </a>
        <header className="article-head">
          <p className="article-kicker">{t.kicker}</p>
          <h1>{t.title}</h1>
          <p className="article-lead">{t.lead}</p>
          <div className="actions">
            <a className="btn btn-primary" href={mailto(t.subject)}>
              {t.cta}
            </a>
          </div>
        </header>

        <section className="article-sec">
          <h2>{t.pathTitle}</h2>
          <ol className="pai-path">
            {t.path.map((s) => (
              <li key={s.h}>
                <h3>{s.h}</h3>
                <p>{s.p}</p>
              </li>
            ))}
          </ol>
          <p className="article-small">{t.pathNote}</p>
        </section>

        <section className="article-sec">
          <h2>{t.whyTitle}</h2>
          {t.why.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>

        <section className="article-sec">
          <h2>{t.dataTitle}</h2>
          <div className="pai-data">
            <div>
              <h3>{t.noH}</h3>
              <ul>
                {t.no.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>{t.yesH}</h3>
              <ul>
                {t.yes.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="article-sec">
          <h2>{t.limitsTitle}</h2>
          <ul>
            {t.limits.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>

        <section className="article-sec">
          <h2>{t.stateTitle}</h2>
          {t.state.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p>
            {t.who} <a href="#fundador">{t.whoLink}</a>.
          </p>
        </section>
      </article>
      <Newsletter lang={lang} />
    </>
  )
}
