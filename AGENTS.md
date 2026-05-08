# Premium HTML UI/UX Agent Instructions

## Repository Focus

- Maintain the @ui plugin for Vanilla HTML/CSS/JS implementation, Vite, Tailwind, daisyUI, Alpine, htmx, Web Awesome, and restrained motion workflows.
- No framework migration unless explicitly requested.
- Do not install all supported libraries by default.
- Prefer existing project tools and minimal implementation changes.

## Quality Priorities

- Semantic HTML and correct button/link usage.
- Mobile-first responsive implementation.
- Visible focus states and keyboard-friendly UI.
- Conditional GSAP/Motion/Lenis/Swiper/Lottie usage only when matching DOM needs exist.
- Reduced-motion support for animation and smooth scrolling.
- No global animation loops without a product reason.

## Validation

- Keep .codex-plugin/plugin.json valid with canonical handle @ui.
- Keep skill folders and frontmatter names aligned: $stack, $modernize, $landing.
- Run scripts/validate-plugin.mjs when possible.
