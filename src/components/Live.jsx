// A project with a deployed site gets a "Live" badge and its address shown in full.
export const liveLink = (links = []) => links.find((l) => l.live)

const pretty = (href) => href.replace(/^https?:\/\//, '').replace(/\/$/, '')

export function LiveTag({ links }) {
  if (!liveLink(links)) return null
  return <span className="live-tag"><span className="live-dot" aria-hidden="true" />Live</span>
}

export function LiveUrl({ links }) {
  const l = liveLink(links)
  if (!l) return null
  return (
    <a className="live-url" href={l.href} target="_blank" rel="noreferrer">
      <span aria-hidden="true">🌐</span> {pretty(l.href)}
    </a>
  )
}
