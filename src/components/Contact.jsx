import { useState } from 'react'
import { EMAIL, GITHUB, LINKEDIN, NAME, RESUME } from '../data'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch { /* clipboard blocked: the mailto link still works */ }
  }

  return (
    <section id="contact" className="wrap section contact">
      <p className="eyebrow">Contact</p>
      <h2>Hiring for SDE, AI/ML, full-stack or agentic AI?</h2>
      <p className="lede">
        I’m looking for a full-time role where I can build and ship. Email is the quickest way to
        reach me.
      </p>
      <div className="cta">
        <a className="btn btn-primary" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <button className="btn" onClick={copy}>{copied ? 'Copied ✓' : 'Copy email'}</button>
        <a className="btn" href={RESUME} target="_blank" rel="noreferrer">Resume (PDF)</a>
      </div>
      <footer className="foot">
        <span>© {new Date().getFullYear()} {NAME}</span>
        <span>
          <a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
        </span>
      </footer>
    </section>
  )
}
