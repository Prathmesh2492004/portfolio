import { EMAIL, GITHUB, LINKEDIN, LOCATION, RESUME, proof, roles } from '../data'

export default function Hero({ role, roleKey, onRole }) {
  return (
    <section id="top" className="hero wrap">
      <p className="status">
        <span className="dot" aria-hidden="true" />
        Open to full-time roles · B.Tech CSE 2026 · {LOCATION}
      </p>

      <h1>
        I build AI systems<br />
        <span className="muted-h">and the software that ships them.</span>
      </h1>

      <p className="lede">
        I’m Prathmesh, a software engineer working across backend, full-stack and applied AI.
        My recent work: a code assistant that reviews every pull request on its own, AI agents
        that diagnose machine faults, and a multilingual RAG app that real farmers can use today.
      </p>

      <div className="cta">
        <a className="btn btn-primary" href="#work">See the work</a>
        <a className="btn" href={RESUME} target="_blank" rel="noreferrer">Resume (PDF)</a>
        <a className="link" href={GITHUB} target="_blank" rel="noreferrer">GitHub ↗</a>
        <a className="link" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn ↗</a>
        <a className="link" href={`mailto:${EMAIL}`}>Email</a>
      </div>

      <ul className="proof" aria-label="Highlights">
        {proof.map((p) => (
          <li key={p.v + p.l}>
            <strong>{p.v}</strong>
            <span>{p.l}</span>
          </li>
        ))}
      </ul>

      <div className="roles" id="hiring">
        <p className="eyebrow">Hiring for</p>
        <div className="tabs" role="tablist" aria-label="Filter work by role">
          {roles.map((r) => (
            <button
              key={r.key}
              role="tab"
              aria-selected={roleKey === r.key}
              className={roleKey === r.key ? 'tab on' : 'tab'}
              onClick={() => onRole(r.key)}
            >
              {r.label}
            </button>
          ))}
        </div>
        <p className="pitch" aria-live="polite">
          {role.pitch}
          {role.ids && <> <a href="#work" className="link">Matching projects are highlighted below ↓</a></>}
        </p>
      </div>
    </section>
  )
}
