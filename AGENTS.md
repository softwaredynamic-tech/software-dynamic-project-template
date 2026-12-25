# Software Dynamic Project Template

Use Spanish with Carli. Read GLOSSARY.md and only the relevant docs/adr entries. Start with git status and git worktree list. Do not discard unrelated changes or expose secrets.

## Workflow
- One independent change per worktree. For a new feature use feat/<issue>-<slug> or feat/<slug> from main. Check the current branch before committing. Never push directly to main. Use GitHub Issues and Projects per docs/agents/issue-tracker.md.
- Use one key YYYY-MM-short-name in docs/intent, docs/designs, docs/specs and docs/plans. If resuming, read the matching files, branch diff and current plan checkpoint before asking questions. Do not infer approval from file existence.
- Material behavior change: use write-intent. The user approves the intent. Record explicit approval. For a trivial correction use a short issue and regression test where applicable.
- After intent approval, check the design choice. For visible changes offer ui-design during intent review unless already decided. Skip for nonvisual work or explicit opt-out. If requested, run ui-design and wait for explicit approval of the current revision before write-spec. Apply this rule on resume and direct skill calls too.
- Once design is approved or skipped, run write-spec and write-plan. Show a brief spec summary and continue immediately unless scope, sensitive access, costs, irreversible changes or an unresolved business choice need the user's decision. If requested, pause for spec review. A changed outcome requires a revised intent.
- Plans and tests need no human approval. Run tdd independently. Do not change expected behavior just to turn a test green. Record evidence, including failed or unavailable checks. Use handoff to leave a resumable plan.
- Before completion run npm run check, npm run test:e2e for changed flows, and npm run build. Stop dev first in this checkout. UI changes also require browser-check via browser_review. Review using REVIEW.md. Describe unresolved risks. Do not deploy, publish or merge without authorization.

## Engineering
Node 24, npm ci in each checkout, Docker for local Postgres. npm run dev prints this worktree's origin. npm run info reports the last dev URL. Never assume a fixed port. Do not reuse another checkout’s environment. 
Next.js App Router with strict TypeScript. Keep routes thin. Group schema, validation, server actions, components and unit tests by domain under features/. Share only stable cross-feature modules. Validate on the server and derive ownership from the session. Check authorization on every operation. Never log tokens or user content.
Generate Drizzle migrations with npm run db:generate. Review SQL. Rebase and regenerate only unapplied conflicting migrations before merge. Never rewrite applied history. Keep database changes backward-compatible.
Use the installed Next documentation under node_modules/next/dist/docs when framework conventions are uncertain.
