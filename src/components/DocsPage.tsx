import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { LINKS, VERSION } from '../data'
import { Mark } from './shared'
import { useActiveSection, useReadingProgress } from '../useDocsReading'
import '../docs.css'

const NAV = [
  ['overview', 'Overview'],
  ['architecture', 'Architecture'],
  ['providers', 'Providers & models'],
  ['tool-loop', 'Tool loop'],
  ['sessions', 'Sessions'],
  ['tools', 'Tools & limits'],
  ['policies', 'Policies'],
  ['skills', 'Skills'],
  ['quick-start', 'Quick start'],
  ['repl', 'REPL commands'],
  ['observability', 'Observability & evals'],
  ['memory', 'Memory & compaction'],
  ['project-layout', 'Project layout'],
  ['roadmap', 'Roadmap'],
  ['contributing', 'Contributing'],
] as const

const NAV_IDS = NAV.map(([id]) => id)

const TOOLS = [
  {
    name: 'bash',
    purpose: 'Run shell commands on the host (unsandboxed).',
    limit: '30 s default timeout; [y/N] approval per call',
  },
  {
    name: 'arxiv_search',
    purpose: 'Search arXiv for papers and return compact abstracts.',
    limit: '3 calls/turn; 10 results/call; abstracts ≤300 chars; output ≤1,500 chars',
  },
  {
    name: 'web_search',
    purpose: 'DuckDuckGo general web search with compact snippets.',
    limit: '3 calls/turn; 10 results/call; snippets 300 chars; output ≤1,500 chars',
  },
  {
    name: 'write_todos',
    purpose: 'Create a multi-step task plan.',
    limit: 'Exactly one in_progress item at a time',
  },
  {
    name: 'read_skill',
    purpose: 'Load a skill definition into context.',
    limit: '3 calls/turn; skill bodies ≤2,000 chars',
  },
  {
    name: '/browser',
    purpose: 'Open or search a page directly with Playwright; bypasses the model.',
    limit: 'Manual REPL command, not a model tool',
  },
] as const

const SKILLS = [
  {
    name: 'arxiv-research',
    trigger: 'paper, arxiv, literature, survey',
    guidance: 'Multi-paper arXiv workflows',
  },
  {
    name: 'web-research',
    trigger: 'search, web, browse, lookup',
    guidance: 'Iterative web search',
  },
  {
    name: 'task-planning',
    trigger: 'plan, todo, breakdown, steps',
    guidance: 'Explicit planning with write_todos',
  },
  {
    name: 'system-design',
    trigger: 'diagram, architecture, flowchart, design',
    guidance: 'ASCII system-design notation and example trace',
  },
  {
    name: 'shell-usage',
    trigger: 'bash, command, shell, terminal',
    guidance: 'Safe shell patterns and approval reminders',
  },
] as const

const ROADMAP = [
  {
    name: 'Tool-use tightening',
    status: 'Global cap removed; per-tool limits and retries active.',
  },
  {
    name: 'Slash commands',
    status: '/provider, /models, /model, and /session commands active.',
  },
  {
    name: 'Sandbox & permissions',
    status: 'Planned: filesystem, network, and process isolation with allow-lists.',
  },
  {
    name: 'Context compaction',
    status: 'Planned: summarize, prune, and re-rank history and tool output.',
  },
  {
    name: 'Memory',
    status: 'Planned: short-term session and long-term cross-session persistence.',
  },
  {
    name: 'Sub-agents',
    status: 'Planned: parallel research, refactoring, and verification.',
  },
  {
    name: 'Evals & benchmarks',
    status: 'After harness stability: BFCL → GAIA → WebArena/AssistantBench.',
  },
  {
    name: 'Packaging',
    status: 'Later: pipx package, boreas CLI, API, and UI.',
  },
] as const

const COMMANDS = [
  ['/help', 'Show available commands.'],
  ['/tools', 'List available tools with schemas.'],
  ['/model', 'Show the current model.'],
  ['/models', 'List the provider’s models in an arrow-key picker.'],
  ['/provider', 'Show the current provider.'],
  ['/provider <name>', 'Switch provider (groq | openrouter).'],
  ['/session new', 'Create a fresh conversation.'],
  ['/session list', 'List sessions and the active one.'],
  ['/session switch <session_id>', 'Restore another session.'],
  ['/browser open <url>', 'Open a page directly with Playwright.'],
  ['/bye, /exit', 'Exit the REPL.'],
] as const

function Code({ children }: { children: ReactNode }) {
  return (
    <pre className="docs-code" tabIndex={0}>
      <code>{children}</code>
    </pre>
  )
}

export default function DocsPage() {
  const active = useActiveSection(NAV_IDS)
  const progress = useReadingProgress()
  const sidebarRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const previous = document.title
    document.title = 'Documentation — BOREAS-AGENT'
    return () => {
      document.title = previous
    }
  }, [])

  useEffect(() => {
    const sidebar = sidebarRef.current
    if (!sidebar) return

    const link = sidebar.querySelector<HTMLAnchorElement>('nav a.is-active')
    if (!link) return
    if (sidebar.scrollWidth <= sidebar.clientWidth + 1) return

    const side = sidebar.getBoundingClientRect()
    const item = link.getBoundingClientRect()
    if (item.left >= side.left && item.right <= side.right) return

    sidebar.scrollTo({
      left: sidebar.scrollLeft + item.left - side.left - 12,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })
  }, [active])

  return (
    <div className="docs-page">
      <a className="docs-skip" href="#docs-content">
        Skip to documentation
      </a>

      <header className="docs-topbar">
        <a className="docs-wordmark" href="/" aria-label="BOREAS-AGENT home">
          <Mark size={20} />
          <span>BOREAS-AGENT</span>
          <span className="docs-wordmark__slash">/</span>
          <span className="docs-wordmark__sub">docs</span>
        </a>
        <div className="docs-topbar__right">
          <span className="docs-version">{VERSION}</span>
          <a className="docs-home" href="/">
            Back to site
          </a>
        </div>
        <span
          className="docs-progress"
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />
      </header>

      <div className="docs-layout">
        <aside className="docs-sidebar" ref={sidebarRef}>
          <p className="docs-sidebar__label">On this page</p>
          <nav aria-label="Documentation sections">
            {NAV.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className={active === id ? 'is-active' : undefined}
                aria-current={active === id ? 'true' : undefined}
              >
                {label}
              </a>
            ))}
          </nav>
          <a
            className="docs-sidebar__source"
            href={LINKS.github}
            target="_blank"
            rel="noreferrer noopener"
          >
            Source
          </a>
        </aside>

        <main className="docs-content" id="docs-content" tabIndex={-1}>
          <section className="docs-intro" id="overview">
            <p className="docs-meta">
              Documentation <span aria-hidden="true">/</span> {VERSION}
            </p>
            <h1>Documentation</h1>
            <p className="docs-lede">
              An experimental, from-scratch coding-agent harness built with Python and
              LangGraph. This guide describes the current implementation and marks
              planned work separately.
            </p>
            <div className="docs-callout">
              <strong>Current status</strong>
              <span>
                Version {VERSION} is a working foundation, not a polished product. Groq is
                the default provider; OpenRouter and any OpenAI-compatible endpoint are
                supported.
              </span>
            </div>
          </section>

          <section className="docs-section" id="architecture">
            <h2>Architecture</h2>
            <p>
              LangGraph’s StateGraph drives the model–tool loop. Provider access, tool
              registration, policy checks, compact presenters, and observability are kept
              in separate modules.
            </p>
            <div className="docs-architecture">
              <span>USER MESSAGE</span>
              <b>↓</b>
              <span>agent.py · LangGraph StateGraph</span>
              <b>↓</b>
              <div>
                <span>llm.py · provider layer</span>
                <i>↔</i>
                <span>tools/registry.py · tools</span>
              </div>
              <b>↓</b>
              <span>policies/checks.py · presenters/</span>
              <b>↓</b>
              <span>FINAL ANSWER</span>
            </div>
            <p>
              Groq is the default provider. OpenRouter and any OpenAI-compatible endpoint
              are supported through <code>llm.py</code>, and <code>runtime.py</code> handles
              live provider and model selection.
            </p>
          </section>

          <section className="docs-section" id="providers">
            <h2>Providers & models</h2>
            <p>
              Groq is the default and uses the native SDK. OpenRouter is supported through
              the OpenAI-compatible client, and any OpenAI-compatible endpoint works by
              setting <code>PROVIDER_BASE_URL</code> (vLLM, Ollama, OpenCode inference, and
              others).
            </p>
            <p>
              Provider and model can be switched at runtime from the REPL with{' '}
              <code>/provider</code> and <code>/models</code> / <code>/model</code> — no
              restart and no source edits.
            </p>
            <Code>
              {[
                'BOREAS_PROVIDER=groq              # or openrouter',
                'BOREAS_MODEL=qwen/qwen3.8-27b     # falls back to GROQ_MODEL',
                'GROQ_API_KEY=your_key_here',
                'OPENROUTER_API_KEY=your_key_here  # only needed for openrouter',
                'PROVIDER_BASE_URL=               # optional: any OpenAI-compatible endpoint',
              ].join('\n')}
            </Code>
          </section>

          <section className="docs-section" id="tool-loop">
            <h2>The tool loop</h2>
            <ol className="docs-steps">
              <li>
                <strong>Start a turn.</strong> The user message enters the graph with fresh
                turn state.
              </li>
              <li>
                <strong>Request a model response.</strong> The model answers directly or
                returns tool calls.
              </li>
              <li>
                <strong>Check and execute.</strong> <code>run_tools</code> applies policy
                checks, dispatches registered tools, formats results, and returns tool
                messages.
              </li>
              <li>
                <strong>Continue or finish.</strong> The graph returns to the model until
                it answers without tool calls or a limit is reached.
              </li>
              <li>
                <strong>Record the turn.</strong> LangSmith and local JSONL record activity
                without affecting the answer.
              </li>
            </ol>
          </section>

          <section className="docs-section" id="sessions">
            <h2>Sessions</h2>
            <p>
              A session is a conversation container. The REPL can create a new one, list
              existing sessions, and switch back to a previous conversation.
            </p>
            <dl className="docs-commands">
              <div>
                <dt>
                  <code>/session new</code>
                </dt>
                <dd>Create a fresh conversation.</dd>
              </div>
              <div>
                <dt>
                  <code>/session list</code>
                </dt>
                <dd>List sessions and mark the active one.</dd>
              </div>
              <div>
                <dt>
                  <code>/session switch &lt;session_id&gt;</code>
                </dt>
                <dd>
                  Restore another session instead of carrying over the active context.
                </dd>
              </div>
            </dl>
            <p>
              Session commands are part of the active slash-command phase. Cross-session
              memory is a separate, planned phase.
            </p>
          </section>

          <section className="docs-section" id="tools">
            <h2>Tools & limits</h2>
            <p>
              These are the tools and limits documented for the current build. Bash
              executes on the host and is not sandboxed.
            </p>
            <div
              className="docs-table-wrap"
              role="region"
              aria-label="Tools and limits"
              tabIndex={0}
            >
              <table className="docs-table">
                <thead>
                  <tr>
                    <th>Tool</th>
                    <th>Purpose / behavior</th>
                    <th>Documented limit</th>
                  </tr>
                </thead>
                <tbody>
                  {TOOLS.map((tool) => (
                    <tr key={tool.name}>
                      <th scope="row">
                        <code>{tool.name}</code>
                      </th>
                      <td>{tool.purpose}</td>
                      <td>{tool.limit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="docs-section" id="policies">
            <h2>Policies & safeguards</h2>
            <ul className="docs-list">
              <li>There is no global tool-call cap; individual tools have their own limits.</li>
              <li>A turn stops after at most 8 model calls, with a graceful message.</li>
              <li>
                Identical failed calls are retried at most 3 times; after that, arguments
                must change.
              </li>
              <li>Successful duplicate calls are blocked and the earlier result is reused.</li>
              <li>
                Every tool response is clipped to 5,000 characters before it returns to the
                model.
              </li>
              <li>
                Each bash call asks for <code>[y/N]</code> approval; execution is currently
                unsandboxed.
              </li>
            </ul>
          </section>

          <section className="docs-section" id="skills">
            <h2>Skills</h2>
            <p>
              Skills are Markdown files with front matter. When a trigger matches, the
              loader adds the skill’s guidance to the system prompt. Skills provide
              instructions, not tools.
            </p>
            <div
              className="docs-table-wrap"
              role="region"
              aria-label="Skills and triggers"
              tabIndex={0}
            >
              <table className="docs-table">
                <thead>
                  <tr>
                    <th>Skill</th>
                    <th>Trigger examples</th>
                    <th>Guidance</th>
                  </tr>
                </thead>
                <tbody>
                  {SKILLS.map((skill) => (
                    <tr key={skill.name}>
                      <th scope="row">
                        <code>{skill.name}</code>
                      </th>
                      <td>{skill.trigger}</td>
                      <td>{skill.guidance}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              Skill files live at <code>skills/&lt;name&gt;/SKILL.md</code>.
            </p>
          </section>

          <section className="docs-section" id="quick-start">
            <h2>Quick start</h2>
            <p>
              Python 3.10 or newer is required. The README recommends Conda for the
              virtual environment.
            </p>
            <Code>
              {[
                'git clone https://github.com/kanaad-lims/AgentHarness.git',
                'cd AgentHarness',
                '',
                'conda create -n boreas python=3.10 -y',
                'conda activate boreas',
                'pip install -r requirements.txt',
                '',
                '# Only needed for /browser',
                'playwright install',
                '',
                'cp .env.example .env',
                '# Add GROQ_API_KEY to .env',
                '# Optional: BOREAS_PROVIDER=openrouter',
                '# Optional: BOREAS_MODEL=qwen/qwen3.8-27b',
                '# Optional: OPENROUTER_API_KEY for OpenRouter',
                '# Optional: PROVIDER_BASE_URL for any OpenAI-compatible endpoint',
                '',
                'python agent.py',
              ].join('\n')}
            </Code>
            <p>
              Set <code>GROQ_API_KEY</code>. Provider and model are configurable through{' '}
              <code>BOREAS_PROVIDER</code> and <code>BOREAS_MODEL</code>, and can also be
              switched at runtime with <code>/provider</code> and <code>/model</code>.
            </p>
          </section>

          <section className="docs-section" id="repl">
            <h2>REPL commands</h2>
            <p>Type a request naturally; the agent decides whether to call tools.</p>
            <dl className="docs-commands">
              {COMMANDS.map(([command, description]) => (
                <div key={command}>
                  <dt>
                    <code>{command}</code>
                  </dt>
                  <dd>{description}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="docs-section" id="observability">
            <h2>Observability & evals</h2>
            <h3>Tracing</h3>
            <p>
              The local JSONL sink is always on and appends turn envelopes to{' '}
              <code>runs/turns.jsonl</code>. Optional LangSmith tracing uses{' '}
              <code>LANGSMITH_API_KEY</code> and <code>LANGSMITH_PROJECT</code>; the
              project defaults to <code>boreas-agent</code>.
            </p>
            <h3>Deterministic evaluations</h3>
            <p>Run the evaluator against a recorded session:</p>
            <Code>python -m evals.run runs/turns.jsonl</Code>
            <p>
              Metrics cover budget compliance, unknown tool calls, source URLs in factual
              search-backed answers, and whether failures are recovered or declared. Output
              includes pass rates and p50/p95 token, latency, and verdict distributions.
            </p>
          </section>

          <section className="docs-section" id="memory">
            <h2>Memory & compaction</h2>
            <div className="docs-callout">
              <strong>Planned</strong>
              <span>
                Memory and context compaction are roadmap phases, not current behavior.
              </span>
            </div>
            <p>
              <strong>Memory.</strong> Short-term session memory and long-term
              cross-session persistence are planned. Sessions can already be created,
              listed, and switched from the REPL.
            </p>
            <p>
              <strong>Compaction.</strong> Context compaction is planned to summarize,
              prune, and re-rank history and tool output before the window fills.
            </p>
            <p>
              See the <a href="#roadmap">roadmap</a> for the current phase status.
            </p>
          </section>

          <section className="docs-section" id="project-layout">
            <h2>Project layout</h2>
            <Code>
              {[
                'agent.py                 graph loop and entry point',
                'llm.py                   provider layer (Groq / OpenAI-compatible)',
                'runtime.py               live provider and model selection',
                'config.py                settings and defaults',
                'tools/                   registry and tool implementations',
                'presenters/              compact tool-result formatting',
                'policies/                policy checks',
                'prompts/                 control strings and limit messages',
                'cli/                     Rich UI, prompt_toolkit, model picker',
                'skills/                  skill loader and definitions',
                'observability/           LangSmith + JSONL recording',
                'evals/                   deterministic evaluation runner',
                'tests/                   unit and golden-turn tests',
              ].join('\n')}
            </Code>
          </section>

          <section className="docs-section" id="roadmap">
            <h2>Roadmap</h2>
            <p>The following items are plans, not claims about current functionality.</p>
            <ul className="docs-roadmap">
              {ROADMAP.map((item) => (
                <li key={item.name}>
                  <strong>{item.name}</strong>
                  <span>{item.status}</span>
                </li>
              ))}
            </ul>
            <p>
              OpenRouter and any OpenAI-compatible endpoint — including local models via
              Ollama or vLLM — can be selected today by setting the provider and base URL.
            </p>
          </section>

          <section className="docs-section" id="contributing">
            <h2>Contributing</h2>
            <p>
              Issues and pull requests are welcome. The README highlights provider
              implementations, new skills, tool additions, policy refinements, and
              evaluation metrics.
            </p>
            <p>Run tests before submitting:</p>
            <Code>python -m pytest -q</Code>
            <p>
              License: MIT. The repository is available on{' '}
              <a href={LINKS.github} target="_blank" rel="noreferrer noopener">
                GitHub
              </a>
              .
            </p>
          </section>

          <footer className="docs-footer">
            <span>
              BOREAS-AGENT · {VERSION}
            </span>
            <a href="/">Return to the landing page</a>
          </footer>
        </main>
      </div>
    </div>
  )
}
