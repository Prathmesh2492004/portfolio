import { featured } from '../data'
import Links from './Links'
import Gallery from './Gallery'
import { LiveTag } from './Live'

export default function Featured({ focus }) {
  return (
    <section id="work" className="wrap section">
      <div className="sec-head">
        <p className="eyebrow">Selected work</p>
        <h2>Three projects I’d walk you through first</h2>
      </div>

      {featured.map((p, i) => (
        <article
          key={p.id}
          className={`case${i % 2 ? ' flip' : ''}${focus && !focus.has(p.id) ? ' dim' : ''}`}
        >
          <div className="case-text">
            <p className="kicker">{p.kicker}</p>
            <h3>{p.name}<LiveTag links={p.links} /></h3>
            <p className="one">{p.oneLiner}</p>

            <ol className="flow" aria-label="How it works">
              {p.flow.map((s) => <li key={s}>{s}</li>)}
            </ol>

            <ul className="points">
              {p.points.map((t) => <li key={t}>{t}</li>)}
            </ul>

            <dl className="metrics">
              {p.metrics.map((m) => (
                <div key={m.l}><dt>{m.v}</dt><dd>{m.l}</dd></div>
              ))}
            </dl>

            <ul className="chips">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
            <Links links={p.links} />
          </div>

          <div className="shot-col">
            <Gallery shots={p.shots} name={p.name} />
          </div>
        </article>
      ))}
    </section>
  )
}
