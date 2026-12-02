# Constellate Strategy Group: Website

The website for **Constellate Strategy Group**, an intercollegiate pro-bono consulting firm that connects student consultants with startups, small businesses, and nonprofits.

It is a single-page React app (React 19 + Vite) with four pages: **Home**, **How It Works**, **Services** and **Team**.

---

## Contents

- [Quick start](#quick-start)
- [Everyday commands](#everyday-commands)
- [Project structure](#project-structure)
- [Editing common content](#editing-common-content)
- [Brand rules](#brand-rules)
- [Animations](#animations)
- [Adding a new page](#adding-a-new-page)
- [Working as a team (Git and GitHub)](#working-as-a-team-git-and-github)
- [Deploying](#deploying)
- [Troubleshooting](#troubleshooting)

---

> **Using an AI coding assistant (Claude Code, Cursor, etc.)?** Its project rules are in [`AGENTS.md`](AGENTS.md), which `CLAUDE.md` loads. Point your assistant there, and update it when you change how the project works.

---

## Quick start

### 1. Install the tools (once per computer)

| Tool | Version | Check | Install |
|---|---|---|---|
| **Node.js** | 20.19+ or 22.12+ (Vite 8 needs one of these) | `node -v` | [nodejs.org](https://nodejs.org) (LTS), or `brew install node` on a Mac |
| **Git** | any recent | `git --version` | [git-scm.com](https://git-scm.com), or `xcode-select --install` on a Mac |
| **GitHub CLI** (optional, for pull requests) | any recent | `gh --version` | `brew install gh`, then `gh auth login` |

npm is installed with Node.

### 2. Get the code and run it

```bash
git clone https://github.com/Taytottyy/Constellate-website.git
cd Constellate-website/my-app
npm install        # first time only, and again whenever package.json changes
npm run dev
```

Open the address it prints (usually **http://localhost:5173**). The page reloads by itself whenever you save a file.

> **Note:** the app lives in the **`my-app/`** folder. Run every `npm` command from inside it.

---

## Everyday commands

Run these inside `my-app/`:

| Command | What it does |
|---|---|
| `npm run dev` | Starts the local dev server with live reload. Use this while working. |
| `npm run build` | Builds the production site into `my-app/dist/`. |
| `npm run preview` | Serves the built `dist/` locally, to check the production build before deploying. |
| `npm run lint` | Checks the code with ESLint. Run it before opening a pull request. |

---

## Project structure

```
my-app/
├── index.html              Page shell: title, description, favicon
├── public/                 Files served as-is, linked by path (e.g. /team/amber-lin.png)
│   ├── brand/              Official Constellate logos (do not edit; see Brand rules)
│   │   ├── constellate-primary.svg    Full-colour logo, for light backgrounds
│   │   ├── constellate-reverse.svg    White wordmark + gold arc, for navy backgrounds
│   │   └── logomark.svg               "C" + compass star mark (also the favicon)
│   ├── logos/              University logos for the "Our members are from" banner
│   └── team/               Headshots for the Team page
└── src/
    ├── main.jsx            Entry point: loads global styles and <App />
    ├── App.jsx             Routes: which URL shows which page
    ├── pages/              One file per page (Home, HowItWorksPage, ServicesPage, TeamPage)
    ├── components/         Building blocks the pages are made from (Navbar, Footer, Hero, ...)
    ├── styles/             All CSS
    │   ├── global.css          Brand colours, fonts, spacing, buttons, shared helpers
    │   ├── layout.css          Navbar, footer, page headers
    │   ├── home.css            Home page sections and the logo banner
    │   ├── services.css        Flip cards
    │   ├── how-it-works.css    Process steps
    │   ├── team.css            Team grid
    │   ├── transitions.css     Page-change animations
    │   └── intro.css           Logo intro shown when the site first loads
    └── data/               Content kept apart from layout, so it can be edited without touching components
        ├── team.js             Team members, roles, photos, LinkedIn URLs
        ├── universities.js     Schools in the logo banner
        ├── process.js          The 4-step process (shown on Home and How It Works)
        ├── services.js         The 4 practices (shown on Home and Services)
        └── links.js            Menu links, Google Form links, social links
```

**House rules:** pages go in `src/pages/`, components in `src/components/`, and all CSS in `src/styles/`. No inline style blocks or CSS-in-JS.

---

## Editing common content

Most updates only touch a file in `src/data/`.

### Add or update a team member
1. Put a square headshot (about 800×800) in `my-app/public/team/`, named like `first-last.png`.
2. Add or edit their entry in `src/data/team.js`:
   ```js
   { name: 'First Last', role: 'Director of Something', image: '/team/first-last.png', linkedinUrl: 'https://www.linkedin.com/in/their-handle/' },
   ```
   Leave `linkedinUrl: ''` empty to hide their LinkedIn button. Only use a URL confirmed on the company's LinkedIn **People** page, so it can't point at the wrong person.

### Add a university to the logo banner
1. Get the school's **official** logo, ideally as an SVG from the school's brand site or its Wikipedia infobox. Check that it is the real current mark, not a stretched or redrawn copy.
2. Save it in `my-app/public/logos/`.
3. Add it to `src/data/universities.js`:
   ```js
   { name: 'School Name', logo: '/logos/school.svg', size: 1 },
   ```
   `size` evens out how big logos look next to each other. Use about `0.6–0.8` for wide wordmarks and `1.1–1.45` for tall crests or seals.

> If an SVG has `width`/`height` but no `viewBox`, add `viewBox="0 0 <width> <height>"` to its `<svg>` tag, or it will not scale.

### Change the process steps or the services
Edit `src/data/process.js` (steps) or `src/data/services.js` (practices). The short versions on the Home page and the full How It Works / Services pages read from these files, so one edit updates both places.

### Change the "Partner With Us" / "Join Our Team" forms, menu, or socials
Edit `src/data/links.js`. Every button, the navbar and the footer read from this one file.

### Change wording on a page
Text sits in the component that shows it: for example the hero headline in `src/components/Hero.jsx`. Anything shown in more than one place lives in `src/data/` instead.

---

## Brand rules

From the *CSG Brand Identity and Style Guide* (11/13/2026). Please follow these in every change.

| | |
|---|---|
| **Navy** | `#26255E`: use `var(--navy)` |
| **Gold** | `#ECB926`: use `var(--gold)` |
| **Black / White** | `#000000` / `#FFFFFF` |
| **Body font** | Acumin Variable Concept, falling back to Arial |
| **Logo font** | Arial Black (logo wording only) |

- **Never redraw, recolour, stretch, rotate or crop the logos.** Use the files in `public/brand/` as they are.
- **Light background:** `constellate-primary.svg`. **Navy background:** `constellate-reverse.svg`.
- Keep clear space around the logo: at least half the logomark's height on every side.
- Only use the colour variables in `src/styles/global.css`. The extra tints there (`--ink-soft`, `--rule`, `--surface`, `--gold-soft`) are lighter mixes of navy or gold, for backgrounds and secondary text only.
- Gold text is hard to read on white. On light backgrounds, use gold for lines and accents and navy for text.

> **Acumin** is an Adobe Fonts typeface. Until it is added through an Adobe Fonts kit, the site shows Arial, which is the guide's primary family.

---

## Animations

| Effect | Where | Notes |
|---|---|---|
| Logo intro (star sparkles, then a circle opens the page) | `components/IntroLoader.jsx`, `styles/intro.css` | Plays once per full page load. Clicking skips it. |
| Page change (soft yellow closes in, then opens on the new page) | `components/Layout.jsx`, `styles/transitions.css` | Only for links between pages of this site. Durations in `Layout.jsx` (`CLOSE_MS`, `OPEN_MS`) must match the CSS. |
| Star field and shooting stars | `components/ConstellationBackground.jsx` | Shooting stars are on the home hero only (`shootingStars` prop). |
| University logo ticker | `components/UniversityBanner.jsx`, `styles/home.css` | Endless loop, made from two identical lists. |
| Fade-in on scroll | `components/Reveal.jsx` | Wrap any block in `<Reveal>`. |

**Accessibility:** every animation turns off for visitors who have "reduce motion" switched on in their system settings. Keep it that way for anything new: add a `@media (prefers-reduced-motion: reduce)` rule.

---

## Adding a new page

1. Create `src/pages/NewPage.jsx`, usually starting with `<PageHeader eyebrow="…" title="…">intro text</PageHeader>`.
2. Add its CSS to a new `src/styles/new-page.css` and import it from the components that use it.
3. Register the URL in `src/App.jsx`:
   ```jsx
   <Route path="new-page" element={<NewPage />} />
   ```
4. Add it to the menu in `src/data/links.js` and give it a tab title in `TITLES` in `src/components/Layout.jsx`.

---

## Working as a team (Git and GitHub)

- **`main`** is the live version. Don't commit to it directly.
- Make a branch for each change, then open a pull request:

```bash
git checkout main
git pull                                # get the latest
git checkout -b your-name/short-change  # e.g. sofia/update-team-photos
# ...edit, then check it still builds:
cd my-app && npm run lint && npm run build && cd ..
git add -A
git commit -m "Update team photos"
git push -u origin your-name/short-change
gh pr create --fill                     # opens a pull request (needs `gh auth login` once)
```

Ask a teammate to look over the pull request before it is merged.

**Never commit** `node_modules/`, `dist/`, or any file holding passwords or API keys. `.gitignore` already excludes the first two.

---

## Deploying

`npm run build` produces a static site in `my-app/dist/` that any static host can serve: Vercel, Netlify, Cloudflare Pages or GitHub Pages.

Host settings:

| Setting | Value |
|---|---|
| Root / base directory | `my-app` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node version | 20.19+ or 22.12+ |

**Important: single-page app routing.** Pages like `/team` exist only inside the app. If someone opens `/team` directly, the host must serve `index.html` instead of a 404:
- **Netlify:** add a file `my-app/public/_redirects` containing `/*  /index.html  200`
- **Vercel:** detects Vite automatically. If direct links 404, add `my-app/vercel.json` with `{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }`
- **GitHub Pages:** needs a `404.html` copy of `index.html`, and a `base` set in `vite.config.js` if it is served from a subfolder.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `npm: command not found` | Install Node.js (see Quick start). |
| Errors mentioning the Node version, or `crypto.hash is not a function` | Your Node is too old. Upgrade to 20.19+ or 22.12+. |
| `Cannot find module …` after pulling | Run `npm install` in `my-app/`: someone added a dependency. |
| Port 5173 is busy | Vite uses the next free port; open the address it prints. |
| A new image doesn't show | Files in `public/` are linked from the site root: `public/team/x.png` is `/team/x.png`. Check the spelling and capitalisation. |
| `/team` shows a 404 on the live site | See *single-page app routing* under Deploying. |
| Animations don't play | Check whether "Reduce motion" is on in your OS accessibility settings. It turns them off on purpose. |
