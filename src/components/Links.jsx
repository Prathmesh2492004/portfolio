import { LiveUrl } from './Live'

export default function Links({ links, note }) {
  if (!links.length && !note) return null
  return (
    <>
    <div className="links">
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          className={l.primary ? 'btn btn-primary btn-sm' : 'btn btn-sm'}
          target="_blank"
          rel="noreferrer"
        >
          {l.label} ↗
        </a>
      ))}
      {note && <span className="note">{note}</span>}
    </div>
    <LiveUrl links={links} />
    </>
  )
}
