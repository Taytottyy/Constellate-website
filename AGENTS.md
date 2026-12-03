# AGENTS.md: guide for AI coding assistants

Instructions for AI assistants (Claude Code, Cursor, Copilot, Codex and others) working on the Constellate Strategy Group website. Humans should start with `README.md`.

## What this is

Marketing site for an intercollegiate pro-bono student consulting firm. It is a React 19 + Vite 8 single-page app using react-router-dom 7, with plain CSS and no UI framework. There are four routes: `/`, `/how-it-works`, `/services`, `/team`.

**The app lives in `my-app/`. Run every command from there.**

```bash
cd my-app
npm install        # once, and after package.json changes
npm run dev        # http://localhost:5173
npm run lint       # must pass
npm run build      # must pass
```

Node 20.19+ or 22.12+ (see `engines` in `package.json`).

## Before you say a change is done

1. `npm run lint` and `npm run build` both pass.
2. You looked at the change in a browser at **desktop (about 1440px)** and **phone (375px)** widths, with no sideways scroll on the page.
3. If you touched an animation, you also checked that `prefers-reduced-motion: reduce` turns it off.

## Where things go (strict)

| Kind | Folder | Rule |
|---|---|---|
| Pages (one per route) | `src/pages/` | Thin: put components together, no styling |
| Components | `src/components/` | One component per file, PascalCase |
| **All CSS** | `src/styles/` | Plain CSS files, imported by the components that use them |
| Editable content | `src/data/` | Text, lists and links that non-developers change |
| Static files (logos, photos) | `public/` | Linked by absolute path, e.g. `/team/x.png` |

- **No** Tailwind, CSS-in-JS, CSS modules, or `<style>` blocks. Inline `style={{}}` only to pass per-item CSS custom properties (e.g. `--i`, logo heights).
- Don't add dependencies for things a few lines of code can do. The project already avoided framer-motion, lucide and Tailwind on purpose: icons are inline SVGs in `components/Icons.jsx`, and animations are CSS.

## Single source of truth: never duplicate content

Content lives once in `src/data/` and every component that shows it imports it:

| File | Used by |
|---|---|
| `data/team.js` | `TeamGrid` (Team page) |
| `data/universities.js` | `UniversityBanner` (Home) |
| `data/process.js` | `HowItWorks` (full, How It Works page) **and** a `HomeSummary` on Home |
| `data/services.js` | `Services` flip cards (Services page) **and** a `HomeSummary` on Home |
| `data/links.js` | `Navbar`, `Footer`, `FormButtons`, `JoinTeamCTA`: Google Form URLs, menu, socials |

If the same text would appear in two places, move it into `src/data/` and import it in both. Don't copy it.

## Brand rules (from the CSG Brand Identity & Style Guide)

- **Colours:** only `--navy #26255E`, `--gold #ECB926`, black and white, via the CSS variables in `styles/global.css`. The derived tints there (`--ink-soft`, `--rule`, `--surface`, `--gold-soft`) are for backgrounds and secondary text. Don't invent new hex colours.
- **Fonts:** `var(--font)` (Acumin Variable Concept, falling back to Arial). No other web fonts.
- **Logos** in `public/brand/` are official artwork. **Never redraw, recolour, stretch, crop or rotate them.**
  - `constellate-primary.svg`: light backgrounds.
  - `constellate-reverse.svg`: navy backgrounds.
  - `logomark.svg`: the mark (also the favicon). `IntroLoader.jsx` holds copies of its exact path data so it can animate the parts; if the mark changes, update both.
- Gold **text** on white is hard to read. On light backgrounds use gold for lines and accents only, and navy for text.
- Style: calm, minimal, Scandinavian-like. Lots of whitespace, few elements, no decoration for its own sake.

## Content accuracy rules

- **University logos** (`public/logos/`): use only the school's real, current official mark (school brand site or its Wikipedia infobox file). Look at each one before adding it; a previous Princeton file was a distorted copy. Wide wordmarks and tall crests are evened out with the `size` factor in `data/universities.js`. SVGs need a `viewBox` to scale.
- **Team LinkedIn URLs:** only URLs confirmed on the company's LinkedIn People page (`linkedin.com/company/constellategroup/people/`). Never guess a profile from a name. Leave `linkedinUrl: ''` to hide the button.
- **Headshots:** square, about 800×800, under about 200 KB, cropped to head and shoulders.

## Animations: how they fit together

| Effect | Code | Notes |
|---|---|---|
| Logo intro on first load | `components/IntroLoader.jsx`, `styles/intro.css` | Adds `html.intro-active` to pause page entrance animations and scrolling until the reveal |
| Page-change veil (close, then switch, then open) | `useVeiledNavigation` in `components/Layout.jsx`, `styles/transitions.css` | Catches internal link clicks in the capture phase and calls `preventDefault()` so React Router's `Link` doesn't navigate straight away. `CLOSE_MS` and `OPEN_MS` **must match** the CSS durations |
| Page entrance | `.page-enter` on `<main key={pathname}>` | Remounting on path change replays it |
| Star field and shooting stars | `components/ConstellationBackground.jsx` | Canvas. `shootingStars` prop is on the Home hero only |
| Logo ticker | `UniversityBanner.jsx`, `styles/home.css` | Two identical lists slide by -50%. Each list's trailing padding must equal the gap, or the loop jumps |
| Scroll reveal | `components/Reveal.jsx` | Wrap a block in `<Reveal index={i}>` for a staggered fade-up |

Every animation needs a `@media (prefers-reduced-motion: reduce)` fallback. The intro and veil circle reveals animate the registered custom property `--hole` (`@property` in `global.css`).

## Common tasks

- **New page:** `src/pages/X.jsx` (usually starting with `<PageHeader>`), a route in `src/App.jsx`, a menu entry in `data/links.js`, and a tab title in `TITLES` and a search description in `DESCRIPTIONS` in `components/Layout.jsx`.
- **Edit the process steps or services:** `data/process.js` / `data/services.js` only. The Home summaries and the full pages update together.
- **Short teaser of a page on Home:** reuse `components/HomeSummary.jsx` (props: `eyebrow`, `title`, `linkTo`, `linkLabel`, `items: [{ title, mark }]`), fed from `src/data/`, in `pages/Home.jsx`.
- **New section on Home:** a component in `components/`, CSS in `styles/home.css` (or its own file), added in `pages/Home.jsx`.

## Gotchas

- `html { scroll-behavior: smooth }` is global. Use `behavior: 'instant'` for jumps that shouldn't glide (Layout already does this on page change).
- When a section sits right after another white section, skip its top padding (see `.home-summary-section`) or the gap doubles.
- To draw a divider that lines up with the content, put it on an element **inside** `.container`, not on the container itself; the container's padding would make the line wider than the content.
- Some team photos are JPEGs with a `.png` name. Browsers handle this fine; leave them.
- Deployment needs a rewrite so every route serves `index.html` (see README, Deploying).

## Git

`main` is live. Work on a branch and open a pull request. Don't commit `node_modules/`, `dist/`, or secrets.
