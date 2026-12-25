---
name: ui-design
description: "Prototype and approve an optional UI design between an approved intent and the spec. Use for visual reviews, mockups, or changes to a pending design."
---

## Decide
Read the matching intent and AGENTS.md. Stop for explicit intent approval if missing. For a visible change with no decision, offer a local prototype or skipping design once. Honor a prior choice. Invoking $ui-design requests review. Record the choice in the intent. Skip nonvisual work automatically.

## Preview
1. Use docs/designs/<key>/README.md from docs/designs/_template.md. Link the intent. Check prior revisions and supplied references. If the user only wants to approve an existing design, identify the exact reference and revision and proceed to review.
2. Build a disposable client page with Tailwind and existing shadcn/ui components. Use only synthetic in-memory state. Include the main interaction, narrow and wide layouts and relevant loading, empty, error and success states. Avoid server actions, real data, new dependencies and changes to production behavior.
3. Keep the source in docs/designs/<key>/vN/prototype.tsx.txt to keep archived drafts outside type checking. In this worktree only, temporarily mount it via app/design-preview-<key>/page.tsx by copying that source into the page with a default export and "use client". Never overwrite an existing route. Reuse this worktree's dev server or start npm run dev. Verify the live origin with npm run info. Share the full local preview URL. Never commit the temporary route or leave it in a build. Remove only your own mount after review or before handoff, testing, staging or building. Keep the source for remounting.
4. Exercise the prototype with Playwright on this origin at mobile and desktop widths. Save labeled screenshots alongside the source. Record interactions, viewport sizes, design decisions and any unavailable checks. If preview fails, explain the blocker and keep review pending.

## Review
Ask in Spanish for approval or adjustments to this revision. Stop before spec, planning or implementation. Preserve prior versions. Create a new pending revision for changes. If the product outcome changes, revise the intent and obtain approval again first.
Record explicit approval with date, evidence and exact version in the design record. A screenshot, silence or intent approval alone never counts. If the user explicitly opts out, document the waiver in the intent and close pending review. Continue with write-spec only after approval or opt-out. On resume, verify the current revision still matches the approved intent and evidence.
