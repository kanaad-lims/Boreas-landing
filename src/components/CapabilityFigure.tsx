/** Line-drawn schematics for the four architectural scopes. */
export default function CapabilityFigure({ id }: { id: string }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.2,
    strokeLinecap: 'square' as const,
    strokeLinejoin: 'miter' as const,
    vectorEffect: 'non-scaling-stroke' as const,
  }

  if (id === 'memory') {
    return (
      <svg
        className="fig"
        viewBox="0 0 420 260"
        role="img"
        aria-label="Planned memory flow: a session writes to memory and a later session resumes from it"
      >
        <text x="32" y="32" className="fig__label">
          session
        </text>
        <text x="171" y="32" className="fig__label">
          restart
        </text>
        <text x="236" y="32" className="fig__label">
          resumed
        </text>

        <rect x="32" y="40" width="116" height="68" {...common} />
        {[58, 74, 90].map((y, index) => (
          <g key={y}>
            <path d={`M44 ${y}h${[62, 88, 48][index]}`} {...common} />
            <circle cx="39" cy={y} r="1.3" fill="currentColor" stroke="none" />
          </g>
        ))}

        <path d="M192 40v84" strokeDasharray="3 5" {...common} />

        <rect x="236" y="40" width="116" height="68" {...common} />
        {[58, 74, 90].map((y, index) => (
          <g key={y} className={index === 0 ? 'fig__hot' : undefined}>
            <path d={`M248 ${y}h${[84, 58, 72][index]}`} {...common} />
            <circle cx="243" cy={y} r="1.3" fill="currentColor" stroke="none" />
          </g>
        ))}

        <path d="M124 108v38" {...common} />
        <path d="M120 146l4 6 4-6z" fill="currentColor" stroke="none" />
        <path d="M294 152v-38" className="fig__hot" {...common} />
        <path d="M290 114l4-6 4 6z" className="fig__hot" fill="currentColor" stroke="none" />

        <text x="80" y="146" className="fig__label">
          memory
        </text>
        <rect x="80" y="152" width="260" height="76" {...common} />
        <path d="M80 190h260" {...common} />
        {[
          { label: 'short-term', y: 168 },
          { label: 'long-term', y: 206 },
        ].map((layer) => (
          <g key={layer.label}>
            <text x="94" y={layer.y + 4} className="fig__label">
              {layer.label}
            </text>
            <path d={`M196 ${layer.y + 1}h126`} {...common} />
            <circle cx="326" cy={layer.y + 1} r="1.6" fill="currentColor" stroke="none" />
          </g>
        ))}
      </svg>
    )
  }

  if (id === 'sandbox') {
    return (
      <svg
        className="fig"
        viewBox="0 0 420 260"
        role="img"
        aria-label="A process confined inside a sandbox boundary on the host"
      >
        <text x="70" y="28" className="fig__label">
          host
        </text>
        <text x="112" y="62" className="fig__label">
          sandbox
        </text>
        <rect x="70" y="34" width="280" height="192" strokeDasharray="4 6" {...common} />
        <rect x="112" y="68" width="196" height="124" {...common} />
        <rect x="188" y="108" width="44" height="44" className="fig__hot" {...common} />
        <path d="M56 34v-14h14M364 34v-14h-14M56 226v14h14M364 226v14h-14" {...common} />
        <path d="M210 68v18M210 174v18M112 130h18M290 130h18" {...common} />
        <circle cx="210" cy="130" r="3" className="fig__hot" fill="currentColor" stroke="none" />
        <path d="M132 88h20M132 96h12" {...common} />
      </svg>
    )
  }

  if (id === 'subagents') {
    const agents = [
      { y: 26, budget: 0.62, widths: [44, 32, 48] },
      { y: 90, budget: 0.38, widths: [36, 48, 30], hot: true },
      { y: 154, budget: 0.74, widths: [48, 38, 42] },
    ]

    return (
      <svg
        className="fig"
        viewBox="0 0 420 260"
        role="img"
        aria-label="A parent context delegating to three sub-agents, each with its own context window and budget, returning results to the parent"
      >
        <text x="20" y="46" className="fig__label">
          parent
        </text>
        <text x="168" y="20" className="fig__label">
          sub-agents
        </text>

        {/* parent context */}
        <rect x="20" y="54" width="84" height="152" {...common} />
        <path d="M20 64h22" {...common} />
        {[70, 94, 118, 142, 166].map((y, index) => (
          <g key={y} className={index === 2 ? 'fig__hot' : undefined}>
            <path d={`M34 ${y}h${[46, 58, 40, 52, 44][index]}`} {...common} />
            <circle cx="29" cy={y} r="1.4" fill="currentColor" stroke="none" />
          </g>
        ))}
        <path d="M94 118h10" className="fig__hot" {...common} />
        <circle cx="106" cy="118" r="3" className="fig__hot" fill="currentColor" stroke="none" />

        {/* fan-out bus */}
        <path d="M106 118h20M126 54v128M126 54h42M126 118h42M126 182h42" {...common} />
        {[54, 118, 182].map((y) => (
          <g key={y}>
            <circle cx="126" cy={y} r="1.7" fill="currentColor" stroke="none" />
            <path d={`M160 ${y - 3}l6 3-6 3z`} fill="currentColor" stroke="none" />
          </g>
        ))}

        {/* isolated sub-agent contexts */}
        {agents.map((agent) => (
          <g key={agent.y}>
            <rect x="168" y={agent.y} width="164" height="56" {...common} />
            <rect x="180" y={agent.y + 10} width="58" height="36" {...common} />
            {agent.widths.map((w, index) => (
              <g key={w} className={agent.hot && index === 1 ? 'fig__hot' : undefined}>
                <path d={`M187 ${agent.y + 19 + index * 9}h${w}`} {...common} />
              </g>
            ))}
            <path d={`M250 ${agent.y + 14}h70`} {...common} />
            {[0, 1, 2, 3, 4].map((tick) => (
              <path key={tick} d={`M${250 + tick * 17.5} ${agent.y + 12}v4`} {...common} />
            ))}
            <path
              d={`M250 ${agent.y + 14}h${agent.budget * 70}`}
              className={agent.hot ? 'fig__hot' : undefined}
              {...common}
            />
            <path d={`M250 ${agent.y + 34}h62`} {...common} />
            <circle
              cx="318"
              cy={agent.y + 34}
              r="2.4"
              className={agent.hot ? 'fig__hot' : undefined}
              {...common}
            />
            <path d={`M320 ${agent.y + 34}h28`} {...common} />
          </g>
        ))}

        {/* results return to the parent */}
        <path d="M348 60v128M348 188v54H62v-36" {...common} />
        {[60, 124, 188].map((y) => (
          <circle key={y} cx="348" cy={y} r="1.8" fill="currentColor" stroke="none" />
        ))}
        <path d="M58 210l4-6 4 6z" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  if (id === 'compaction') {
    const turns = [
      [102, 74],
      [84, 112],
      [96, 68],
      [110, 86],
      [78, 100],
      [92, 72],
    ]
    const recent = [
      [104, 70],
      [88, 96],
      [96, 62],
    ]

    return (
      <svg
        className="fig"
        viewBox="0 0 420 260"
        role="img"
        aria-label="Whole turns grouped from history, summarized into a compact context block, with the original turns archived"
      >
        <text x="20" y="28" className="fig__label">
          history
        </text>
        <text x="254" y="28" className="fig__label">
          context
        </text>

        {/* history, split into whole turns */}
        <rect x="20" y="36" width="146" height="186" {...common} />
        <path d="M20 48h28" {...common} />
        {turns.map((widths, index) => {
          const y = 50 + index * 29
          return (
            <g key={y}>
              <path d={`M30 ${y}v16`} {...common} />
              <circle cx="30" cy={y} r="1.3" fill="currentColor" stroke="none" />
              <circle cx="30" cy={y + 16} r="1.3" fill="currentColor" stroke="none" />
              <path d={`M40 ${y}h${widths[0]}`} {...common} />
              <path d={`M40 ${y + 10}h${widths[1]}`} {...common} />
            </g>
          )
        })}

        {/* the oldest turns are grouped as one compaction unit */}
        <path d="M180 50v76h-8M180 50h-8M180 126h-8" className="fig__hot" {...common} />
        <path d="M180 58h22M180 88h22M180 118h22" {...common} />
        <path d="M202 58v60M202 88h20" {...common} />
        <circle cx="214" cy="88" r="1.8" fill="currentColor" stroke="none" />

        {/* summary arrow */}
        <path d="M222 88l14 44h30" {...common} />
        <path d="M260 129l6 3-6 3z" fill="currentColor" stroke="none" />

        {/* originals archived */}
        <path d="M214 88v122" strokeDasharray="3 5" {...common} />
        <text x="210" y="204" textAnchor="end" className="fig__label">
          archive
        </text>
        <rect x="188" y="210" width="62" height="28" {...common} />
        <path d="M198 220h42M198 226h42M198 232h42" {...common} />

        {/* context window after compaction */}
        <rect x="254" y="36" width="146" height="186" {...common} />
        <path d="M254 48h28" {...common} />

        {/* reclaimed space */}
        <rect x="266" y="50" width="122" height="54" strokeDasharray="4 5" {...common} />
        <text x="272" y="62" className="fig__label">
          reclaimed
        </text>
        <path d="M327 60v36" {...common} />
        <path d="M323 64l4-5 4 5M323 92l4 5 4-5" fill="currentColor" stroke="none" />
        <path d="M321 78h12" {...common} />

        {/* compacted summary */}
        <text x="266" y="114" className="fig__label">
          summary
        </text>
        <rect x="266" y="118" width="122" height="28" className="fig__hot" {...common} />
        <circle cx="273" cy="132" r="2.4" className="fig__hot" fill="currentColor" stroke="none" />
        <path d="M281 127h78M281 137h58" {...common} />

        {/* recent turns stay whole */}
        {recent.map((widths, index) => {
          const y = 158 + index * 24
          return (
            <g key={y}>
              <path d={`M272 ${y}v14`} {...common} />
              <circle cx="272" cy={y} r="1.3" fill="currentColor" stroke="none" />
              <circle cx="272" cy={y + 14} r="1.3" fill="currentColor" stroke="none" />
              <path d={`M282 ${y}h${widths[0]}`} {...common} />
              <path d={`M282 ${y + 10}h${widths[1]}`} {...common} />
            </g>
          )
        })}
      </svg>
    )
  }

  return null
}
