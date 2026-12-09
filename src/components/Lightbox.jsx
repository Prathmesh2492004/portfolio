import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

// Full-screen image viewer: arrows / ← → to switch, Esc to close,
// click or scroll to zoom, drag to move around a zoomed image.
const Ctx = createContext(() => {})
export const useLightbox = () => useContext(Ctx)

const MAX = 4

export function LightboxProvider({ children }) {
  const [state, setState] = useState(null) // { shots: [{src, caption}], index }
  const open = useCallback((shots, index = 0) => setState({ shots, index }), [])
  return (
    <Ctx.Provider value={open}>
      {children}
      {state && <Viewer {...state} onClose={() => setState(null)} onIndex={(i) => setState((s) => ({ ...s, index: i }))} />}
    </Ctx.Provider>
  )
}

function Viewer({ shots, index, onClose, onIndex }) {
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const drag = useRef(null)
  const moved = useRef(false)
  const closeBtn = useRef(null)
  const shot = shots[index]
  const many = shots.length > 1

  const reset = () => { setZoom(1); setPan({ x: 0, y: 0 }) }
  const go = (d) => { reset(); onIndex((index + d + shots.length) % shots.length) }

  useEffect(() => {
    const prev = document.activeElement
    closeBtn.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = ''; prev?.focus?.() }
  }, [])

  useEffect(() => {
    const key = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight' && many) go(1)
      else if (e.key === 'ArrowLeft' && many) go(-1)
      else if (e.key === '+' || e.key === '=') setZoom((z) => Math.min(MAX, z + 0.5))
      else if (e.key === '-') setZoom((z) => { const n = Math.max(1, z - 0.5); if (n === 1) setPan({ x: 0, y: 0 }); return n })
      else if (e.key === '0') reset()
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  })

  const zoomAt = (e, next) => {
    // keep the point under the cursor in place while zooming
    const r = e.currentTarget.getBoundingClientRect()
    const cx = e.clientX - (r.left + r.width / 2)
    const cy = e.clientY - (r.top + r.height / 2)
    const k = next / zoom
    setPan((p) => (next === 1 ? { x: 0, y: 0 } : { x: cx - (cx - p.x) * k, y: cy - (cy - p.y) * k }))
    setZoom(next)
  }

  const onWheel = (e) => {
    const next = Math.min(MAX, Math.max(1, zoom * (e.deltaY < 0 ? 1.2 : 1 / 1.2)))
    zoomAt(e, Math.abs(next - 1) < 0.05 ? 1 : next)
  }
  const onClick = (e) => {
    if (moved.current) return
    zoomAt(e, zoom > 1 ? 1 : 2.5)
  }
  const onDown = (e) => {
    moved.current = false
    if (zoom === 1) return
    drag.current = { x: e.clientX - pan.x, y: e.clientY - pan.y }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onMove = (e) => {
    if (!drag.current) return
    moved.current = true
    setPan({ x: e.clientX - drag.current.x, y: e.clientY - drag.current.y })
  }
  const onUp = () => { drag.current = null }

  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label="Screenshot viewer" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="lb-bar">
        <span className="lb-count">{many ? `${index + 1} / ${shots.length}` : ''}</span>
        <div className="lb-tools">
          <button onClick={() => setZoom((z) => { const n = Math.max(1, z - 0.5); if (n === 1) setPan({ x: 0, y: 0 }); return n })} aria-label="Zoom out" disabled={zoom === 1}>−</button>
          <span className="lb-zoom">{Math.round(zoom * 100)}%</span>
          <button onClick={() => setZoom((z) => Math.min(MAX, z + 0.5))} aria-label="Zoom in" disabled={zoom >= MAX}>+</button>
          <button onClick={reset} disabled={zoom === 1}>Fit</button>
          <a href={shot.src} target="_blank" rel="noreferrer">Open original ↗</a>
          <button ref={closeBtn} onClick={onClose} aria-label="Close viewer" className="lb-close">✕</button>
        </div>
      </div>

      <div
        className={`lb-stage${zoom > 1 ? ' zoomed' : ''}`}
        onWheel={onWheel}
        onClick={onClick}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <img
          src={shot.src}
          alt={shot.caption}
          draggable="false"
          style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }}
        />
      </div>

      {many && <button className="lb-nav prev" onClick={() => go(-1)} aria-label="Previous screenshot">‹</button>}
      {many && <button className="lb-nav next" onClick={() => go(1)} aria-label="Next screenshot">›</button>}

      <p className="lb-cap">
        {shot.caption}
        <span className="lb-hint">Click or scroll to zoom · drag to move · ← → to switch · Esc to close</span>
      </p>
    </div>
  )
}
