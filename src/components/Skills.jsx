import { skills } from '../data'

export default function Skills() {
  return (
    <section id="skills" className="wrap section">
      <div className="sec-head">
        <p className="eyebrow">Skills</p>
        <h2>What I work with</h2>
      </div>
      <dl className="skills">
        {skills.map((g) => (
          <div key={g.label}>
            <dt>{g.label}</dt>
            <dd><ul className="chips">{g.items.map((s) => <li key={s}>{s}</li>)}</ul></dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
