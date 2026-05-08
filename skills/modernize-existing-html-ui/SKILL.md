---
name: modernize-existing-html-ui
description: Use when the user wants to improve an existing HTML/CSS/JS UI without rebuilding the whole project. Focus on layout, hierarchy, responsive behavior, accessibility, motion restraint, and maintainable CSS/JS. Do not install a full stack unless needed.
---

# modernize-existing-html-ui

Use when the user wants to improve an existing HTML/CSS/JS UI without rebuilding the whole project. Focus on layout, hierarchy, responsive behavior, accessibility, motion restraint, and maintainable CSS/JS. Do not install a full stack unless needed.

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

1. Analyze existing HTML, CSS, JS, screenshots, DOM structure, and current build scripts.
2. Identify weak hierarchy, mobile UX gaps, unclear CTAs, missing focus states, unsemantic HTML, overloaded animation, layout shifts, and maintainability risks.
3. Present a short plan before edits when the scope is more than a small fix.
4. Improve minimal surfaces first: headings, landmarks, spacing, button/link semantics, responsive constraints, focus states, and reduced-motion handling.
5. Add dependencies only when the improvement cannot be achieved cleanly with existing project tools.
6. Validate visually or with existing scripts where possible.
7. Deliver a before/after summary with files touched, checks, and remaining risks.
