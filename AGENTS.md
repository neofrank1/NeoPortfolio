# Repository Guidelines

## Project Structure & Module Organization

This portfolio uses the Next.js App Router.

- Edit `app/page.tsx` for portfolio content, components, and interactions. Keep `navItems` IDs aligned with section IDs. Supply both `honest` and `corp` text for each `Copy` entry.
- Update `app/layout.tsx` for metadata, JetBrains Mono, Vercel Analytics, and Speed Insights.
- Use `app/globals.css` for theme variables, animations, reduced motion, and print styles.
- Place static assets in `public/`. The site icon lives in `app/icon.svg`.

## Build, Test, and Development Commands

- `npm ci` installs dependencies from `package-lock.json`.
- `npm run dev` starts development at `http://localhost:3000`.
- `npm run lint` runs ESLint with Next.js Core Web Vitals and TypeScript rules.
- `npm run build` creates the production build and checks types.
- `npm start` serves the production build locally.

## Coding Style & Naming Conventions

Use strict TypeScript, two-space indentation, double quotes, and semicolons. Use PascalCase for components and types (`BrandIcon`, `Project`), camelCase for functions and variables (`openProject`, `scopeTypes`), and uppercase for constants like `GITHUB_URL`. Prefer Tailwind utilities for layout and kebab-case for custom classes like `.copy-swap`.

## Testing Guidelines

No test runner, test naming convention, or coverage threshold is defined. Run lint and build before submitting code changes. For UI changes, check desktop and mobile layouts.

- Switch themes and toggle between honest and corporate copy.
- Open project and résumé dialogs, test Escape, and check résumé print preview.
- Change scope and urgency in the estimator. Verify the contact brief reflects both choices and the form opens a prefilled email draft.

## Commit & Pull Request Guidelines

Recent commits use short, action-led subjects such as `Add AI category to tech stack`. In pull requests, explain what changed and why, link related issues, and list checks performed. Include desktop and mobile screenshots for visual changes.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
