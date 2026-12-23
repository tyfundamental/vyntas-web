import { mailto, type Lang } from './content'
import Newsletter from './Newsletter'

const es = {
  back: 'Volver al inicio',
  kicker: 'Proyecto en preparación',
  title: 'Una IA potente que no guarda tus conversaciones',
  lead: 'Modelos abiertos con muchas menos restricciones que los asistentes habituales, en un chat sencillo y en servidores en España. Hablas con libertad y lo que dices se queda contigo.',
  cta: 'Quiero ser de los primeros',
  subject: 'Quiero probar la IA privada de Vyntas',
  pathTitle: 'Privada por diseño',
  path: [
    { h: 'Preguntas', p: 'Tu historial se queda en tu dispositivo, no en el nuestro.' },
    { h: 'Responde', p: 'Un modelo abierto trabaja para ti en un servidor en España.' },
    { h: 'Se borra', p: 'Al terminar, la conversación desaparece del servidor.' },
  ],
  whyTitle: 'Qué la hace distinta',
  why: [
    { h: 'Conversaciones que no se guardan', p: 'Ni para leerlas ni para entrenar modelos. Solo se conserva lo necesario para llevar tu cuenta: tus datos de acceso, los pagos y cuánto usas el servicio.' },
    { h: 'Muchas menos restricciones', p: 'Usará modelos abiertos que responden donde otros se niegan: novela negra, temas polémicos, preguntas incómodas. Sin sermones y sin rodeos.' },
    { h: 'Tú eliges el modelo', p: 'Varios modelos abiertos en un mismo sitio, para no depender de una sola empresa.' },
    { h: 'Hecha en España', p: 'Servidores aquí, atención en español y las garantías de privacidad europeas.' },
  ],
  stateTitle: 'Ayuda a ponerla en marcha',
  state: [
    'El diseño y el presupuesto están hechos, y lo siguiente es el prototipo. Para pagar los servidores preparo una campaña de financiación colectiva: quien participe recibirá acceso al servicio.',
    'Déjame tu correo y te aviso el día que abra.',
  ],
  who: 'Detrás está Daniel Malagón, físico y doctor en Ingeniería Electrónica, que ha investigado en el CSIC, el CERN y la Universidad de Oporto.',
  whoLink: 'Ver trayectoria',
  small: 'Servicio en preparación, para mayores de 18 años y sujeto a condiciones de uso.',
}

const en: typeof es = {
  back: 'Back to home',
  kicker: 'Project in preparation',
  title: 'A powerful AI that doesn’t store your conversations',
  lead: 'Open models with far fewer restrictions than the usual assistants, in a simple chat on servers in Spain. You speak freely, and what you say stays with you.',
  cta: 'I want to be among the first',
  subject: 'I want to try the Vyntas private AI',
  pathTitle: 'Private by design',
  path: [
    { h: 'You ask', p: 'Your history stays on your device, not ours.' },
    { h: 'It answers', p: 'An open model works for you on a server in Spain.' },
    { h: 'It’s erased', p: 'When it finishes, the conversation is gone from the server.' },
  ],
  whyTitle: 'What makes it different',
  why: [
    { h: 'Conversations that aren’t stored', p: 'Not to read them, not to train models. Only what’s needed to run your account is kept: your login details, payments and how much you use the service.' },
    { h: 'Far fewer restrictions', p: 'It will use open models that answer where others refuse: dark fiction, controversial topics, uncomfortable questions. No lecturing, no dodging.' },
    { h: 'You choose the model', p: 'Several open models in one place, so you don’t depend on a single company.' },
    { h: 'Made in Spain', p: 'Servers here, and European privacy safeguards.' },
  ],
  stateTitle: 'Help get it started',
  state: [
    'The design and the budget are done, and the prototype comes next. To pay for the servers I’m preparing a crowdfunding campaign: everyone who takes part will get access to the service.',
    'Leave me your email and I’ll let you know the day it opens.',
  ],
  who: 'Behind it is Daniel Malagón, a physicist with a PhD in Electronic Engineering who has done research at CSIC, CERN and the University of Porto.',
  whoLink: 'See background',
  small: 'Service in preparation, for adults over 18 and subject to terms of use.',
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
        </section>

        <section className="article-sec">
          <h2>{t.whyTitle}</h2>
          <div className="pai-data">
            {t.why.map((w) => (
              <div key={w.h}>
                <h3>{w.h}</h3>
                <p>{w.p}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="article-sec">
          <h2>{t.stateTitle}</h2>
          {t.state.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p>
            {t.who} <a href="#fundador">{t.whoLink}</a>.
          </p>
          <div className="actions">
            <a className="btn btn-primary" href={mailto(t.subject)}>
              {t.cta}
            </a>
          </div>
          <p className="article-small">{t.small}</p>
        </section>
      </article>
      <Newsletter lang={lang} />
    </>
  )
}
