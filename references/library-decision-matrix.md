# Library Decision Matrix

Use Tailwind when utility classes reduce CSS drift, the project already uses it, or a small Vite/static project needs a consistent styling baseline.

Use daisyUI when the user wants fast accessible component primitives on Tailwind and accepts a themeable component layer.

Use Alpine.js when small local interactions such as menus, tabs, toggles, accordions, and disclosure states are enough.

Use htmx when server-rendered HTML needs progressive enhancement without a frontend framework.

Use Web Awesome when the UI needs high-quality web components and the project can tolerate component imports.

Use GSAP when timeline control or advanced choreography is explicitly valuable.

Use Motion when small declarative animation helpers are enough and GSAP would be too much.

Use Lenis only when smooth scrolling is a product requirement and native scroll is insufficient.

Use Swiper only for real carousel or slider needs with touch behavior and pagination.

Use Lottie only when approved animation assets exist or the user asks for JSON animation playback.

Install nothing when existing CSS, HTML, browser APIs, or current project dependencies can solve the problem cleanly.
