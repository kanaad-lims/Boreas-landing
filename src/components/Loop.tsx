import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { STEPS } from '../data'
import { SectionHead } from './shared'

const CX = 220
const CY = 220
const R = 132
const rad = (degrees: number) => (degrees * Math.PI) / 180
const px = (angle: number) => CX + R * Math.cos(rad(angle))
const py = (angle: number) => CY + R * Math.sin(rad(angle))

const NODES = [
  { label: 'PLAN', angle: -90, lx: 220, ly: 54, anchor: 'middle' as const },
  { label: 'ACT', angle: 0, lx: 374, ly: 224, anchor: 'start' as const },
  { label: 'OBSERVE', angle: 90, lx: 220, ly: 392, anchor: 'middle' as const },
  { label: 'REPEAT', angle: 180, lx: 66, ly: 224, anchor: 'end' as const },
]

const CHEVRONS = [-45, 45, 135, 225]

function Diagram({ active, reduce }: { active: number; reduce: boolean }) {
  const packet = NODES[active] ?? NODES[0]

  return (
    <svg
      className="loop__svg"
      viewBox="0 0 440 440"
      role="img"
      aria-label="A four-stage loop: plan, act, observe, repeat."
    >
      <circle cx={CX} cy={CY} r={R} className="loop__orbit" />
      <circle cx={CX} cy={CY} r={R - 22} className="loop__orbit loop__orbit--inner" />
      <path d={`M${CX - 8} ${CY}H${CX + 8}M${CX} ${CY - 8}V${CY + 8}`} className="loop__cross" />

      {CHEVRONS.map((angle) => (
        <path
          key={angle}
          d="M-4 -5 2 0 -4 5"
          className="loop__chevron"
          transform={`translate(${px(angle)} ${py(angle)}) rotate(${angle + 90})`}
        />
      ))}

      <circle cx={CX} cy={CY} r="54" className="loop__core" />
      <text x={CX} y={CY - 4} textAnchor="middle" className="loop__core-a">
        LANGGRAPH
      </text>
      <text x={CX} y={CY + 13} textAnchor="middle" className="loop__core-b">
        TOOL LOOP
      </text>

      {NODES.map((node, index) => {
        const on = index === active
        return (
          <g key={node.label} transform={`translate(${px(node.angle)} ${py(node.angle)})`}>
            <circle r="16" className={`loop__halo${on ? ' is-on' : ''}`} />
            <circle r="7" className={`loop__node${on ? ' is-on' : ''}`} />
            <text
              x={node.lx - px(node.angle)}
              y={node.ly - py(node.angle)}
              textAnchor={node.anchor}
              className={`loop__label${on ? ' is-on' : ''}`}
            >
              {node.label}
            </text>
          </g>
        )
      })}

      <motion.circle
        r="4"
        className="loop__packet"
        initial={false}
        animate={{ cx: px(packet.angle), cy: py(packet.angle) }}
        transition={{ duration: reduce ? 0 : 0.72, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  )
}

export default function Loop() {
  const reduce = useReducedMotion() ?? false
  const [active, setActive] = useState(0)
  const [manual, setManual] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (reduce || manual || paused) return undefined
    const id = window.setInterval(() => {
      setActive((value) => (value + 1) % STEPS.length)
    }, 1500)
    return () => window.clearInterval(id)
  }, [reduce, manual, paused])

  return (
    <section className="section loop" id="loop">
      <SectionHead
        id="loop-title"
        title="Plan. Act. Observe. Repeat."
        lede="Everything happens inside one LangGraph turn. The model proposes, a tool answers, the answer comes back clipped, and the graph routes round again until the model answers without tool calls or the limits say stop."
      />

      <div
        className="loop__grid"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        <div className="loop__viz">
          <Diagram active={active} reduce={reduce} />
          <div className="loop__viz-foot">
            <span className="loop__viz-note">
              Stage {active + 1} of {STEPS.length}
            </span>
            {manual && !reduce && (
              <button
                type="button"
                className="loop__resume"
                onClick={() => {
                  setManual(false)
                  setPaused(false)
                }}
              >
                Resume auto-advance
              </button>
            )}
          </div>
        </div>

        <ol className="loop__steps">
          {STEPS.map((step, index) => {
            const on = index === active
            return (
              <li key={step.title}>
                <button
                  type="button"
                  className={`loop__step${on ? ' is-on' : ''}`}
                  aria-pressed={on}
                  onClick={() => {
                    setActive(index)
                    setManual(true)
                  }}
                >
                  <span className="loop__step-n">{String(index + 1).padStart(2, '0')}</span>
                  <span className="loop__step-body">
                    <span className="loop__step-title">{step.title}</span>
                    <span className="loop__step-text">{step.body}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
