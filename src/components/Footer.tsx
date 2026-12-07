import { LINKS, VERSION } from '../data'
import { Mark } from './shared'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <Mark size={26} />
          <p>
            A modular, from-scratch coding-agent harness built with LangGraph and
            Python. Designed for tool-use loops, enforced policies, compact formatting,
            and a clean terminal experience.
          </p>
        </div>

        <nav className="footer__col" aria-label="Page">
          <p className="footer__k">Page</p>
          <a href="#features">Features</a>
          <a href="#loop">How it works</a>
          <a href="#install">Install</a>
        </nav>

        <nav className="footer__col" aria-label="Elsewhere">
          <p className="footer__k">Elsewhere</p>
          <a href={LINKS.docs}>Documentation</a>
          <a href={LINKS.github} target="_blank" rel="noreferrer noopener">
            GitHub ↗
          </a>
        </nav>
      </div>

      <div className="footer__mark" aria-hidden="true">
        BOREAS-AGENT
      </div>

      <div className="footer__base">
        <span>{VERSION} · under development</span>
        <span>© 2026 Kanaad Limaye · MIT licensed</span>
      </div>
    </footer>
  )
}
