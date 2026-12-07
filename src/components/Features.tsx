import { useState } from 'react'
import { CAPABILITIES, GUARANTEES } from '../data'
import CapabilityFigure from './CapabilityFigure'
import { SectionHead } from './shared'

export default function Features() {
  const [activeId, setActiveId] = useState<string>(CAPABILITIES[0]?.id ?? 'memory')
  const active = CAPABILITIES.find((item) => item.id === activeId) ?? CAPABILITIES[0]

  if (!active) return null

  return (
    <section className="section features" id="features">
      <SectionHead
        id="features-title"
        title="Architecture over tool lists."
        lede="Four scopes define how the harness remembers, executes, delegates, and compacts. Tools move inside them; the boundaries stay."
      />

      <div className="cap">
        <div className="cap__tabs" role="group" aria-label="Architectural scopes">
          {CAPABILITIES.map((item) => {
            const on = item.id === active.id
            return (
              <button
                key={item.id}
                type="button"
                className={`cap__tab${on ? ' is-on' : ''}`}
                aria-pressed={on}
                onClick={() => setActiveId(item.id)}
              >
                <span className="cap__scope">{item.scope}</span>
                <span className="cap__title">{item.title}</span>
                <span className={`cap__state cap__state--${item.state}`}>{item.state}</span>
              </button>
            )
          })}
        </div>

        <div className="cap__panel" key={active.id}>
          <div className="cap__figure">
            <CapabilityFigure id={active.id} />
          </div>
          <div className="cap__copy">
            <p>{active.body}</p>
          </div>
        </div>
      </div>

      <div className="limits">
        <p className="limits__title">Every turn is bounded.</p>
        <div className="limits__grid">
          {GUARANTEES.map((item) => (
            <div className="limits__item" key={item.k}>
              <p className="limits__k">{item.k}</p>
              <p className="limits__v">{item.v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
