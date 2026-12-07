import { LINKS } from '../data'
import { Command } from './shared'
import WindField from './WindField'

const RAIL = [
  { k: 'Orchestration', v: 'LangGraph' },
  { k: 'Runtime', v: 'Python' },
  { k: 'Inference', v: 'Groq · OpenRouter' },
  { k: 'License', v: 'MIT' },
] as const

export default function Hero() {
  return (
    <section className="hero" id="top">
      <WindField />
      <div className="hero__shade" aria-hidden="true" />

      <div className="hero__inner">
        <p className="hero__intro">
          Boreas-Agent is an open-source coding-agent harness, built from scratch using LangGraph and Python SDK.
        </p>

        <div className="hero__grid">
          <h1 className="hero__title">
            One from All,
            <br />
            All from One<span className="hero__dot">.</span>
          </h1>

          <div className="hero__aside">
            <p className="hero__lede">
              An experimental harness for tool-using models. LangGraph runs the loop,
              policies bound every turn, and the provider and session can be switched
              without restarting.
            </p>

            <div className="hero__actions">
              <a className="btn btn--signal" href={LINKS.docs}>
                Read the docs
              </a>
              <a
                className="btn"
                href={LINKS.github}
                target="_blank"
                rel="noreferrer noopener"
              >
                View source <span aria-hidden="true">↗</span>
              </a>
            </div>

            <Command
              cmd="git clone https://github.com/kanaad-lims/AgentHarness.git"
              note="Then follow the quick start in Install."
            />
          </div>
        </div>

        <dl className="hero__rail">
          {RAIL.map((item) => (
            <div key={item.k}>
              <dt>{item.k}</dt>
              <dd>{item.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
