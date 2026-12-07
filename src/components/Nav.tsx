import { useEffect, useState } from 'react'
import { LINKS, VERSION } from '../data'
import { Wordmark } from './shared'
import { useScrolled } from '../useScrolled'

const NAV = [
  { href: '#features', label: 'Features' },
  { href: '#loop', label: 'How it works' },
  { href: '#install', label: 'Install' },
  { href: LINKS.docs, label: 'Docs' },
] as const

export default function Nav() {
  const stuck = useScrolled(14)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return undefined

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 901px)')
    const onChange = () => {
      if (desktop.matches) setOpen(false)
    }

    desktop.addEventListener('change', onChange)
    return () => desktop.removeEventListener('change', onChange)
  }, [])

  return (
    <header className={`nav${stuck ? ' is-stuck' : ''}${open ? ' is-open' : ''}`}>
      <a className="nav__brand" href="#top" aria-label="BOREAS-AGENT home">
        <Wordmark />
      </a>

      <nav className="nav__links" aria-label="Sections">
        {NAV.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <div className="nav__meta">
        <span className="nav__status">
          <i className="nav__dot" aria-hidden="true" />
          under development
        </span>
        <span className="nav__version">{VERSION}</span>
        <a
          className="nav__gh"
          href={LINKS.github}
          target="_blank"
          rel="noreferrer noopener"
        >
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>

      <button
        type="button"
        className={`nav__toggle${open ? ' is-open' : ''}`}
        aria-expanded={open}
        aria-controls="nav-sheet"
        onClick={() => setOpen((value) => !value)}
      >
        <span>{open ? 'Close' : 'Menu'}</span>
        <span className="nav__bars" aria-hidden="true">
          <i />
          <i />
        </span>
      </button>

      {open && (
        <div className="nav__sheet" id="nav-sheet">
          <nav aria-label="Sections">
            {NAV.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                style={{ animationDelay: `${index * 40}ms` }}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="nav__sheet-foot">
            <span>
              {VERSION} · under development
            </span>
            <a
              href={LINKS.github}
              target="_blank"
              rel="noreferrer noopener"
              onClick={() => setOpen(false)}
            >
              GitHub ↗
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
