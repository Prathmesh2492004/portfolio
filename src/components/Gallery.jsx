import { useState } from 'react'
import { useLightbox } from './Lightbox'

// Main screenshot + caption + thumbnail strip. Clicking the main image opens the viewer.
export default function Gallery({ shots, name }) {
  const [i, setI] = useState(0)
  const open = useLightbox()
  const shot = shots[i]

  return (
    <figure className="gallery">
      <button className="gal-main" onClick={() => open(shots, i)} aria-label={`Enlarge screenshot: ${shot.caption}`}>
        <img src={shot.src} alt={shot.caption} loading="lazy" />
        <span className="gal-zoom" aria-hidden="true">⤢ Enlarge</span>
      </button>
      <figcaption>{shot.caption}</figcaption>
      <div className="gal-thumbs" role="tablist" aria-label={`${name} screenshots`}>
        {shots.map((s, n) => (
          <button
            key={s.src}
            role="tab"
            aria-selected={n === i}
            className={n === i ? 'on' : ''}
            onClick={() => setI(n)}
            aria-label={`Screenshot ${n + 1}: ${s.caption}`}
          >
            <img src={s.src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </figure>
  )
}
