import { NAME, RESUME } from '../data'

export default function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a href="#top" className="brand">{NAME}</a>
        <nav aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
          <a href={RESUME} className="btn btn-sm" target="_blank" rel="noreferrer">Resume</a>
        </nav>
      </div>
    </header>
  )
}
