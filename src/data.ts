/** Shared project destinations used by the landing page and documentation. */
export const LINKS = {
  docs: '/docs',
  github: 'https://github.com/kanaad-lims/AgentHarness',
} as const

export const VERSION = 'v0.1.0'

export type CapabilityState = 'live' | 'planned'

export interface Capability {
  id: string
  title: string
  /** Machine-readable scope name, shown as real metadata. */
  scope: string
  body: string
  state: CapabilityState
}

/** Four architectural scopes. Tools live inside them and will change;
 *  the scopes are the part of the design meant to last. */
export const CAPABILITIES: readonly Capability[] = [
  {
    id: 'memory',
    title: 'Persistent memory',
    scope: 'memory',
    body: 'Planned short-term session memory and long-term cross-session persistence. Sessions can already be created, listed, and switched from the REPL.',
    state: 'planned',
  },
  {
    id: 'sandbox',
    title: 'Sandboxed execution',
    scope: 'sandbox',
    body: 'Planned filesystem, network, and process isolation with explicit allow-lists. Bash currently runs on the host and asks for approval per call.',
    state: 'planned',
  },
  {
    id: 'subagents',
    title: 'Sub-agent delegation',
    scope: 'subagents',
    body: 'Planned delegation to parallel sub-agents for research, refactoring, and verification.',
    state: 'planned',
  },
  {
    id: 'compaction',
    title: 'Compaction & context',
    scope: 'compaction',
    body: 'Planned context compaction: summarize, prune, and re-rank history and tool output before the window fills.',
    state: 'planned',
  },
] as const

/** The LangGraph routing cycle — an ordered sequence. */
export interface Step {
  title: string
  body: string
}

export const STEPS: readonly Step[] = [
  {
    title: 'Plan',
    body: 'For multi-step work, the model writes a todo with one item in progress. The plan keeps the task legible across turns.',
  },
  {
    title: 'Act',
    body: 'A tool runs — bash, arXiv, DuckDuckGo, the plan tool, or a skill. Approval and policy checks happen before execution.',
  },
  {
    title: 'Observe',
    body: 'The result returns compacted and clipped to the turn budget: structure kept, padding discarded, the lines that matter.',
  },
  {
    title: 'Repeat',
    body: 'The graph routes back to the model until it answers without tool calls, or until the turn limit is reached.',
  },
] as const

export interface Guarantee {
  k: string
  v: string
}

export const GUARANTEES: readonly Guarantee[] = [
  {
    k: 'Per-turn limits',
    v: 'A turn is a budget. Output past the line is clipped, so one runaway command cannot eat the whole context window.',
  },
  {
    k: 'Bounded retries',
    v: 'Identical failed calls are retried at most three times. After that, the arguments must change; a turn stops at eight model calls.',
  },
  {
    k: 'Compact results',
    v: 'Tool output is formatted down to signal — structure kept, padding thrown away, tokens spent on meaning.',
  },
] as const

/** The real stack, not a feature wish-list. */
export const STACK: readonly string[] = [
  'Python',
  'LangGraph',
  'Groq',
  'OpenRouter',
  'Rich',
  'prompt_toolkit',
] as const
