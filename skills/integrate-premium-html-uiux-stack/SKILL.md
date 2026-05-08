---
name: integrate-premium-html-uiux-stack
description: Use when the user wants to integrate a premium Vanilla HTML frontend stack with Vite, Tailwind CSS, daisyUI, Alpine.js, htmx, Web Awesome, GSAP, Motion, Lenis, Swiper, and lottie-web. Use for new or existing HTML/CSS/JS projects. Do not use for React, Vue, Svelte, Next.js, Nuxt, or backend-only tasks unless explicitly requested.
---

# integrate-premium-html-uiux-stack

Use when the user wants to integrate a premium Vanilla HTML frontend stack with Vite, Tailwind CSS, daisyUI, Alpine.js, htmx, Web Awesome, GSAP, Motion, Lenis, Swiper, and lottie-web. Use for new or existing HTML/CSS/JS projects. Do not use for React, Vue, Svelte, Next.js, Nuxt, or backend-only tasks unless explicitly requested.

## Global Rules

- Analyze the project before editing files.
- Detect existing frameworks, build tools, package managers, scripts, lockfiles, and architecture boundaries.
- Install only dependencies that are clearly needed for the requested outcome.
- Do not add React, Vue, Svelte, Next.js, Nuxt, or another framework unless the user explicitly asks for it.
- Prefer existing project utilities and native browser APIs before adding new libraries.
- Keep the first pass minimal and iterative; avoid broad rewrites and unrelated formatting churn.
- Preserve accessibility, keyboard navigation, focus visibility, semantic HTML, responsive behavior, and performance budgets.
- Respect `prefers-reduced-motion` for all motion and animation work.
- Validate at the end using the project's existing scripts first, then focused additional checks when justified.
- Final response must include what changed, files touched, checks run, remaining risks or open points, and how the user continues.


## Workflow

1. Inspect the project structure and classify it as static HTML, Vanilla Vite, existing npm project, or project without `package.json`.
2. If no build system exists, propose or set up a Vanilla Vite workflow when it materially helps.
3. Create or update `package.json` and scripts without overwriting unrelated existing scripts.
4. Add default dependencies only when needed: `vite`, `tailwindcss`, `@tailwindcss/cli`, `daisyui`, and `alpinejs`.
5. Add optional dependencies only for matching requirements or DOM usage: `htmx.org`, `@awesome.me/webawesome`, `gsap`, `motion`, `lenis`, `swiper`, and `lottie-web`.
6. Create or update `index.html`, `src/input.css`, `src/main.js`, `src/animations.js`, and `src/ui.js` when the project shape supports them.
7. Configure Tailwind with `@import "tailwindcss";` and `@plugin "daisyui";` in `src/input.css`.
8. Initialize Alpine.js in `src/main.js`.
9. Import htmx and Web Awesome only when they are useful for the requested UI.
10. Initialize GSAP, Motion, Lenis, Swiper, and lottie-web conditionally by DOM selector. Avoid global animation loops.
11. Respect `prefers-reduced-motion` before adding animation or smooth scrolling.
12. Keep markup mobile-first, semantic, and keyboard-friendly. Use buttons for actions and links for navigation.
13. Add demo components only when the project is empty or the user asks for examples.
14. Run build/check scripts when possible and summarize the result.

Use `references/library-decision-matrix.md` and `references/html-ui-quality-checklist.md` before adding libraries.
