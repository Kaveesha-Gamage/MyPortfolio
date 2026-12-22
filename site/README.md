# Kaveesha Gamage, developer portfolio

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Motion

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` before deploying.

## Editing content

All content lives in typed data files. You shouldn't need to touch components.

| What | File |
| --- | --- |
| Name, intro, email, links, availability, CV file | `src/config/site.ts` |
| Skills | `src/data/skills.ts` |
| Projects (featured and "More from GitHub") | `src/data/projects.ts` |
| Experience, education, security journey, certifications | `src/data/career.ts` |

### Placeholders

Any value written in square brackets, like `"[Graduation year]"`, or any item marked `placeholder: true`:

- shows **highlighted in amber** during `npm run dev`, so it's easy to find;
- is **never rendered in a production build**.

Unverified details can't ship by accident. The Certifications section hides itself in production until it has at least one real entry. The email link stays hidden until `site.email` holds a real address.

Still to fill in:

- A measurable internship achievement, if you have one you can verify
- Relevant university modules and any academic awards
- Your specific contribution to the authentication API
- Research results, once the evaluation is complete
- Security labs and certifications (only completed, verifiable ones)
- Certificate images and verification links for the CODL courses

### Screenshots

Put images in `public/projects/` and set `image: "/projects/name.png"` on the project. Without an image, a drawn illustration (labelled "Illustration") is shown instead. Do the same for certificate images with `public/certificates/`.

### CV

**Download CV** downloads `public/files/KVGamage-CV.pdf` (set by `cvFile` in `src/config/site.ts`). To update it, replace that file. If `cvFile` is set to `null`, the button opens `/cv` instead, a print-ready CV generated from the site's data.

### Contact form

The form validates on blur and on submit, and the server validates again (`src/lib/contact.ts`). The server route also has a honeypot field and basic rate limiting. To have messages delivered by email, set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` (see `.env.example`). Without them the form opens the visitor's email app with the message pre-filled, or points to LinkedIn if no email is configured.

## Structure

```
src/
  app/            layout (SEO metadata, JSON-LD), page, /cv, /api/contact, sitemap, robots
  config/site.ts  personal details
  data/           skills, projects, career
  lib/            placeholder helpers, shared contact validation
  components/
    layout/       Navbar (mobile menu), Footer, ScrollToTop, Background
    hero/         NetworkVisual (animated SDN illustration)
    projects/     FeaturedProject, ProjectRow, ProjectArt
    sections/     one component per page section
    ui/           Section, Reveal, Button/Tag, Spotlight, Editable, Icons
```

Accessibility: skip link, visible focus rings, focus trap and Escape-to-close in the mobile menu, labelled form fields with linked error messages, and `prefers-reduced-motion` respected (the hero animation becomes a static diagram).

## How the GitHub content was chosen (Dec 2026)

All 16 public repositories on github.com/Kaveesha-Gamage were reviewed: README, source, dependencies and commit history.

| Repository | Decision | Why |
| --- | --- | --- |
| MyPortfolio | Featured | This website. |
| CEB_APP | Not shown | Internship work (RBAC API, RAG document assistant, Expo client). Removed from the site at Kaveesha's request. |
| POSMini | Listed | Complete offline POS with real features |
| service-board | Listed | Complete full-stack Next.js + Express + MongoDB app |
| Online-Leave-Application-Team-05- | Listed | Team project; top committer (34 of 70) |
| Assignment_ToDoApp_Team02 | Listed | Working Expo app; features checked in source |
| TaskMan, native_mobile_app | Excluded | Unmodified Expo starter templates |
| nuam-* (3), PySimulator | Excluded | Forks with no commits by Kaveesha |
| Beginner-Network-Pentesting | Excluded | Fork of third-party course notes |
| TestProject-vueJS, test, com.deviitor, profile README | Excluded | Experiments, empty, or a third-party site |

Features were only listed when present in code. For example, the To-Do app installs speech packages but never calls them, so speech isn't claimed. The internship billing app and Spring Boot auth API aren't public; their descriptions come from Kaveesha's own account. The research title and stack come from her GitHub profile README.

## Deploying to GitHub Pages

The site is published at **https://kaveesha-gamage.github.io/MyPortfolio/** by `.github/workflows/deploy-pages.yml` (in the repository root). Every push to `main` rebuilds and redeploys it. You can also run the workflow by hand from the **Actions** tab.

One-time setup: on GitHub, open **Settings > Pages** and set **Source** to **GitHub Actions**.

How the Pages build differs from `npm run build`:

- It is a static export (`GITHUB_PAGES=true` in `next.config.ts`) served from the `/MyPortfolio` sub-path. Use `asset()` from `src/lib/paths.ts` for any `/public` file used in `next/image` or a plain `<a>`; `next/link` adds the sub-path by itself.
- GitHub Pages has no server, so `src/app/api` is removed before building. The contact form then opens the visitor's email app with the message filled in, and the custom security headers in `next.config.ts` don't apply.

To preview the Pages build locally, copy the project without `node_modules`, delete `src/app/api` in the copy, run `npm ci`, then run `GITHUB_PAGES=true npm run build` and serve `out/` under `/MyPortfolio/`.
