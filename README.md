# SEJJWAL.exe — GRC & Cybersecurity Portfolio

Next.js (App Router) + three.js. Kali-inspired, responsive, static-exportable.

## What's inside
- **/cyber-lab** — SOC monitoring lab (JS port of the Python log analyzer), GRC risk register + 5×5 matrix, network attack/defence simulator, downloadable reports
- **/projects/[slug]** — case studies: problem, architecture, methodology, tools, screenshots, findings, limitations, repo
- 3D attack globe (drag to rotate), interactive terminal (Tab completion, history, `analyze`, `risk`, `hack`, `cd`), skills dashboard with project evidence
- Loader, optional terminal sound, back-to-top, mobile nav, terminal-style 404, ATS resume at `/resume.pdf`

## Run
```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Edit content
- `src/data/portfolio.js` — profile, skills, certifications, roadmap, dev projects
- `src/data/caseStudies.js` — case-study pages
- `src/lib/risks.js` — sample risk register
- Replace placeholder repo links (MagicID, Password Tool) with their exact repo URLs.
- Only publish findings you actually have: planned projects stay marked "Planned" until done.
