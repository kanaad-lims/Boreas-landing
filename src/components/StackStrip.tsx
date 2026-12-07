import { STACK } from '../data'

/** A quiet, factual strip. No marquee, no invented status lamps. */
export default function StackStrip() {
  return (
    <div className="stack">
      <div className="stack__inner">
        <span className="stack__label">Built with</span>
        <ul className="stack__list" aria-label="Project stack">
          {STACK.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
