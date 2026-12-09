import { experience, education, certifications } from '../data'

export default function Experience() {
  return (
    <section id="experience" className="wrap section">
      <div className="sec-head">
        <p className="eyebrow">Experience</p>
        <h2>Where I’ve worked</h2>
      </div>

      <ol className="timeline">
        {experience.map((e) => (
          <li key={e.org}>
            <div className="when">{e.when}<br /><span>{e.where}</span></div>
            <div>
              <h3>{e.role}</h3>
              <p className="org">{e.org}</p>
              <ul className="points">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>

      <div className="edu">
        <div>
          <p className="eyebrow">Education</p>
          <ul className="plain">
            {education.map((e) => (
              <li key={e.title}><strong>{e.title}</strong><span>{e.school} · {e.year}</span></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow">Certifications</p>
          <ul className="plain">
            {certifications.map((c) => <li key={c}><span>{c}</span></li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
