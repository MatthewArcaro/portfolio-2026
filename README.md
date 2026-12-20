# Matthew Arcaro: Portfolio

Personal portfolio for security engineering, AppSec, pentest, and SOC roles.

**Stack:** Next.js (App Router, JavaScript), Tailwind CSS v4, lucide-react. Deployed on Vercel.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Structure

| Path | Purpose |
| --- | --- |
| `src/data/projects.js` | Every project: cards, filters, and case-study pages. |
| `src/data/profile.js` | Links, experience, education, skills. |
| `src/app/projects/[slug]` | Case-study pages, generated only for published featured projects. |
| `src/app/components` | Navbar, Footer, PageHeader, ProjectCard. |

### Adding or editing a project
Edit `src/data/projects.js`. Set `featured: true` and add a `detail` object to get a
`/projects/<slug>` page. Sections without content are omitted.

### Drafts
Set `published: false` to keep a project off every list and out of routing
(`dynamicParams = false`, so its URL returns 404). Note: this repository is public,
so draft text is still visible in the source on GitHub.

### Environment
- `NEXT_PUBLIC_SITE_URL`: production URL used for absolute Open Graph URLs.

### Resume
Add `public/resume.pdf` and set `links.resume = "/resume.pdf"` in `src/data/profile.js`.
