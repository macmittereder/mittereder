# AGENTS.md

This file provides guidance to Codex when working with code in this repository.

## Project Overview

Personal portfolio website for Mackenzie Mittereder, a Senior Software Engineer. Built with Next.js 16, React 19, Tailwind CSS 4, and TypeScript 7 tooling. Deployed on Vercel.

## Codex Workflow

- Use Serena MCP when available for code understanding and targeted edits:
  project memories, symbol overviews, symbol search, reference lookup, and
  symbolic edits where appropriate. Otherwise use `rg` and focused file reads.
- Use Playwright MCP when available for frontend verification: inspect
  snapshots, take screenshots, and check desktop and mobile viewports after UI
  changes.
- Use normal shell commands for package scripts, linting, builds, git status, and simple file discovery.
- Prefer `rg` and `rg --files` for local searches.
- Keep edits scoped to the requested behavior and follow the existing component and Tailwind patterns.

## Commands

- `npm run dev` - Start dev server. Defaults to `localhost:3000`; Next may pick another port if `3000` is already in use.
- `npm run build` - Production build.
- `npm run start` - Serve production build.
- `npm run lint` - ESLint across `.js`, `.jsx`, `.ts`, and `.tsx` files.
- `npm test` - Run the built-in Node test suite (requires Node 22.6 or newer).

## Architecture

**Routing**: Next.js App Router under `app/`. The site is a single-page portfolio with hash-based navigation such as `#experience` and `#education`.

**Component hierarchy**:
`app/layout.js` -> `app/page.js` -> `Background` -> `Navigation` -> `Header` -> `Home` -> `Footer`

**Key components**:

- `components/Nav/Background.js` - Canvas particle system animation (respects `prefers-reduced-motion`).
- `components/Nav/Navigation.js` - Fixed navbar with scroll-based active section tracking.
- `components/Nav/Header.js` - Hero section with gradient animation and featured company logos.
- `components/Pages/Home.js` - Work experience timeline and education sections.
- `components/icons/SocialIcons.js` - Shared GitHub / LinkedIn icon links.

**Data**: Content lives in `data/portfolio.js` (experience, education, nav items, social URLs). No CMS.

**Styling**: Tailwind CSS utility classes plus custom component classes in `app/globals.css`. The visual style is a dark slate background with blue accent gradients, glassmorphism, gradient text, custom buttons, custom scrollbar styling, and animations from `tailwind.config.js`.

**Analytics**: Vercel Analytics is wired in `app/layout.js`.

## Configuration Notes

- `next.config.js`: Image optimization is disabled with `unoptimized: true`,
  trailing slashes are enabled, and security headers/CSP are configured. The
  repository does not set Next.js `output: "export"`.
- `tsconfig.json`: Path alias `@/*` maps to the repository root (`./`).
- `package.json`: Node engine requirement is `>=22.6.0`; the built-in
  TypeScript-stripping test command needs Node 22.6 or newer.
- `eslint.config.mjs`: ESLint uses flat config format.

## Verification Expectations

- Run `npm run lint` for code changes when practical.
- Add or update Node tests for deterministic route and domain behavior.
- Run `npm run build` for changes that affect routing, config, rendering, or dependencies.
- For visual changes, start `npm run dev` and verify with Playwright MCP on desktop and mobile viewports.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
