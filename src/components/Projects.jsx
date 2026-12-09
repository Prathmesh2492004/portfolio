import { projects, openSource } from '../data'
import Links from './Links'
import { useLightbox } from './Lightbox'
import { LiveTag } from './Live'

export default function Projects({ focus }) {
  const open = useLightbox()
  return (
    <section className="wrap section" aria-labelledby="more-h">
      <div className="sec-head">
        <p className="eyebrow">More projects</p>
        <h2 id="more-h">Backend, full-stack and ML</h2>
      </div>

      <div className="grid">
        {projects.map((p) => (
          <article key={p.id} className={`card${focus && !focus.has(p.id) ? ' dim' : ''}`}>
            {p.image ? (
              <button className="thumb thumb-btn" onClick={() => open(p.shots || [{ src: p.image, caption: `${p.name}: ${p.desc}` }])} aria-label={`Enlarge ${p.name} screenshot`}>
                <img src={p.image} alt="" loading="lazy" />
                <span className="gal-zoom" aria-hidden="true">⤢ {p.shots ? `${p.shots.length} screenshots` : 'Enlarge'}</span>
              </button>
            ) : p.flow && (
              <div className="thumb thumb-flow">
                <ol className="flow" aria-label="How it works">
                  {p.flow.map((s) => <li key={s}>{s}</li>)}
                </ol>
              </div>
            )}
            <div className="card-body">
              <p className="kicker">{p.tag}</p>
              <h3>{p.name}<LiveTag links={p.links} /></h3>
              <p>{p.desc}</p>
              <p className="detail">{p.detail}</p>
              <ul className="chips">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
              <Links links={p.links} note={p.note} />
            </div>
          </article>
        ))}
      </div>

      <div className="oss">
        <p className="eyebrow">Open source</p>
        {openSource.map((o) => (
          <a key={o.href} className="oss-row" href={o.href} target="_blank" rel="noreferrer">
            <span className="oss-repo">{o.repo}</span>
            <span className="oss-title">{o.title}</span>
            <span className="oss-desc">{o.desc}</span>
            <span className="badge">{o.status}</span>
          </a>
        ))}
      </div>
    </section>
  )
}
