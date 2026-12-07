import { Command, SectionHead } from './shared'

const COMMANDS = [
  {
    cmd: 'git clone https://github.com/kanaad-lims/AgentHarness.git',
    note: 'clone the repository',
  },
  {
    cmd: 'cd AgentHarness',
    note: 'enter the checkout',
  },
  {
    cmd: 'conda create -n boreas python=3.10 -y',
    note: 'create the environment (conda recommended)',
  },
  {
    cmd: 'conda activate boreas',
    note: 'activate it',
  },
  {
    cmd: 'pip install -r requirements.txt',
    note: 'install dependencies · playwright install for /browser',
  },
  {
    cmd: 'python agent.py',
    note: 'start the REPL',
  },
] as const

const ENV = [
  'GROQ_API_KEY=your_key_here',
  'BOREAS_PROVIDER=groq',
  'BOREAS_MODEL=qwen/qwen3.8-27b',
  'OPENROUTER_API_KEY=your_key_here',
  'PROVIDER_BASE_URL=',
  '',
  '# optional tracing',
  'LANGSMITH_API_KEY=your_key_here',
  'LANGSMITH_PROJECT=boreas-agent',
] as const

const SPEC = [
  { k: 'Runtime', v: 'Python 3.10+' },
  { k: 'Provider', v: 'Groq (default) · OpenRouter · OpenAI-compatible' },
  { k: 'Interface', v: 'Rich + prompt_toolkit' },
] as const

export default function Install() {
  return (
    <section className="section install" id="install">
      <SectionHead
        id="install-title"
        title="Run it locally."
        lede="Clone, install, launch. The harness runs in a terminal and records every turn, model call, and tool execution."
      />

      <div className="install__grid">
        <div className="install__main">
          <p className="install__label">From a checkout</p>
          <div className="install__commands">
            {COMMANDS.map((item) => (
              <Command key={item.cmd} cmd={item.cmd} note={item.note} />
            ))}
          </div>
          <p className="install__note">
            A pipx package is planned. Until then, run from a checkout.
          </p>
        </div>

        <aside className="install__side">
          <p className="install__label">Configure</p>
          <pre className="install__env">
            <code>
              {ENV.map((line, index) => (
                <span key={`${line}-${index}`} className={line.startsWith('#') ? 'is-comment' : undefined}>
                  {line || '\u00a0'}
                  {'\n'}
                </span>
              ))}
            </code>
          </pre>

          <dl className="install__spec">
            {SPEC.map((item) => (
              <div key={item.k}>
                <dt>{item.k}</dt>
                <dd>{item.v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  )
}
