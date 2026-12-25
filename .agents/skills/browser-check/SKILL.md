---
name: browser-check
description: "Manually verify changed UI in Chrome using the browser_review extension after automated tests."
---

Stop the Playwright server first. Run npm run dev if needed. Obtain this checkout’s exact URL from npm run info. Use browser_review with a dedicated test profile and a fresh tab. Only interact with this origin. Exercise the main path, empty case, invalid input, and narrow viewport if supported. Check console/network errors. Fix reproducible problems and retest. When a design was approved, compare desktop and mobile against the approved screenshots or reference, check interactions and document deviations. Record URL, viewport, observations and skipped steps in plan. If disconnected mark blocked, never claim automated E2E covered this manual check.
