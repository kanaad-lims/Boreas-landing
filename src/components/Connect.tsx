import { LINKS } from '../data'
import { SectionHead } from './shared'

const ROWS = [
  {
    href: LINKS.docs,
    k: 'Documentation',
    title: 'How the harness works',
    body: 'Architecture, providers, the tool loop, sessions, tools, memory and compaction, setup, and the roadmap.',
    external: false,
  },
  {
    href: LINKS.github,
    k: 'Source',
    title: 'The repository',
    body: 'Read it, fork it, break it. The harness is written from scratch in Python.',
    external: true,
  },
] as const

export default function Connect() {
  return (
    <section className="section connect" id="docs">
      <SectionHead
        id="docs-title"
        title="Docs & source."
        lede="Read how the harness works, get it running locally, and see what is planned next."
      />

      <div className="linklist">
        {ROWS.map((row) => (
          <a
            className="linkrow"
            key={row.k}
            href={row.href}
            target={row.external ? '_blank' : undefined}
            rel={row.external ? 'noreferrer noopener' : undefined}
          >
            <span className="linkrow__k">{row.k}</span>
            <span className="linkrow__body">
              <span className="linkrow__title">{row.title}</span>
              <span className="linkrow__text">{row.body}</span>
            </span>
            <span className="linkrow__arrow" aria-hidden="true">
              {row.external ? '↗' : '→'}
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}
