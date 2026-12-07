# BOREAS-AGENT landing page

Marketing site and documentation for **BOREAS-AGENT**, a modular coding-agent
harness built with LangGraph and Python. The landing page and `/docs` are static
and informational; there is no backend.

Product documentation is maintained in the
[AgentHarness repository](https://github.com/kanaad-lims/AgentHarness), which is
the source of truth for features, providers, installation, and roadmap status.

## Development

```bash
npm install
npm run dev       # start Vite
npm run build     # typecheck + production build
npm run lint
npm run preview
```

## Structure

- `src/App.tsx` — switches between the landing page and `/docs`
- `src/components/` — page sections, documentation, and SVG figures
- `src/data.ts` — shared links, version, capabilities, and stack copy
- `src/App.css`, `src/docs.css`, `src/index.css` — landing, docs, and global styles
- `vercel.json` — rewrites `/docs` to the single-page app entry

## License

MIT
