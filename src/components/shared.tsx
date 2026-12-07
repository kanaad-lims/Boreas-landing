import { useEffect, useState } from 'react'

/** The north-wind mark: a four-point compass star, drawn as a line. */
export function Mark({ size = 22, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      className={`mark${className ? ` ${className}` : ''}`}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M16 1.6 18.7 13.3 30.4 16 18.7 18.7 16 30.4 13.3 18.7 1.6 16 13.3 13.3Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="16" r="1.9" fill="currentColor" />
    </svg>
  )
}

export function Wordmark() {
  return (
    <span className="brand">
      <Mark className="brand__mark" />
      <span className="brand__word">
        BOREAS<span className="brand__suffix">-AGENT</span>
      </span>
    </span>
  )
}

export function Copy({ value, label = 'copy' }: { value: string; label?: string }) {
  const [hit, setHit] = useState(false)

  useEffect(() => {
    if (!hit) return undefined
    const id = window.setTimeout(() => setHit(false), 1600)
    return () => window.clearTimeout(id)
  }, [hit])

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setHit(true)
    } catch {
      /* clipboard blocked — the command stays visible on screen */
    }
  }

  return (
    <button
      type="button"
      className={`copy${hit ? ' is-hit' : ''}`}
      onClick={onCopy}
      aria-label={hit ? 'Copied' : `Copy ${value}`}
    >
      <span className="copy__label">{hit ? 'copied' : label}</span>
      <span className="copy__glyph" aria-hidden="true">
        {hit ? '✓' : '[ ]'}
      </span>
    </button>
  )
}

/** A command shown with a copy affordance and an honest note. */
export function Command({ cmd, note }: { cmd: string; note?: string }) {
  return (
    <div className="command">
      <div className="command__line">
        <span className="command__sigil" aria-hidden="true">
          $
        </span>
        <code>{cmd}</code>
      </div>
      <div className="command__meta">
        <span>{note}</span>
        <Copy value={cmd} />
      </div>
    </div>
  )
}

export function SectionHead({
  title,
  lede,
  id,
}: {
  title: string
  lede: string
  id?: string
}) {
  return (
    <div className="section-head">
      <h2 id={id}>{title}</h2>
      <p className="section-head__lede">{lede}</p>
    </div>
  )
}
