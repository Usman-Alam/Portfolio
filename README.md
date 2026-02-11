## Academic Portfolio (Static Next.js)

Minimal, typography-first portfolio for academic and engineering audiences. Pages: Home, About, Projects, Research, Resume, Contact. Configured for static export.

### Run locally

```bash
npm install
npm run dev
```

### Lint and build

```bash
npm run lint
npm run build   # static export enabled (output: export)
```

### Content to update

- Edit structured content in `src/data/profile.ts` (name, summary, contact links, projects, research, skills).
- Replace `public/resume.pdf` with your latest CV. The Resume page embeds this file and the buttons download/open it.
- Home/About/Projects/Research/Contact pages render from the data file; keep entries concise for 30–60 second scans.

### Deployment

- **Vercel:** push to a repo and import; works out of the box with static export.
- **GitHub Pages/Netlify:** after `npm run build`, deploy the `out/` directory.
