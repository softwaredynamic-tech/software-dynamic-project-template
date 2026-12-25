---
name: plain-language
description: Write code, specs and plans that a human understands on the first read — Simplified Technical English, jargon explained on first use, boring readable code. Use when writing or reviewing code, docs/specs, docs/plans, intents, PR descriptions or comments.
---

# Plain language

The reader is a busy developer (or a manager, for intents) who did not write this and has 5 minutes. Write for that person. If a sentence or a function needs a second read, rewrite it.

The base is **ASD-STE100 Simplified Technical English (STE)**: a controlled-language standard from aerospace maintenance manuals, built so that people under pressure, often non-native readers, understand technical text the first time. This team works in Spanish and English, so this matters.

## Part 1 — Specs, plans, intents, PRs

### STE rules, adapted

1. **One idea per sentence.** Procedures (steps): max 20 words per sentence. Descriptions: max 25.
2. **Active voice, present tense.** "The webhook stores the call" — not "The call is stored by the webhook handler".
3. **One word, one meaning.** Pick a term and keep it. Never alternate "appointment / booking / cita" for the same thing. The term comes from `GLOSSARY.md`.
4. **Common words over formal ones.** "use" not "leverage" · "check" not "validate the invariant" · "save" not "persist" · "start" not "instantiate" · "slow" not "latency-bound".
5. **Steps are numbered and start with a verb.** "1. Create a token. 2. Add it to `SERVICE_TOKEN`."
6. **Paragraphs: max 3 sentences.** Start each with its point.
7. **Write numbers and units.** "15 minutes", "100 requests per 10 seconds" — not "a short lockout", "the rate limit".

### Jargon

- **Every technical term, acronym or pattern name that is not obvious gets a short explanation in parentheses the FIRST time it appears in the document.**
  Format: `idempotent (safe to run twice: the second run changes nothing)`.
- Do NOT explain: the project's established terms (API, SQL, DID, KPI, CRM) and any term defined in `GLOSSARY.md`. Use the glossary term exactly, never a synonym.
- A concept needed in several documents goes into `GLOSSARY.md` (via `domain-modeling`), not re-explained everywhere.
- Never invent jargon. If a new concept needs a name, propose it to the user and add it to the glossary.

### Structure

- First sentence of each section = the decision or what happens.
- After a rule, one concrete example with synthetic data: "A call from Brickell at 9:05 PM ET counts on that day, not on the next UTC day."
- Every non-obvious decision has its WHY in one line. A decision without a reason gets reversed by the next person.
- Tables for comparisons, numbered lists for steps, prose for reasoning.
- Intents are read by non-engineers: zero code, zero component names, business words only.

## Part 2 — Code

Goal: boring code. Obvious on first read, easy to change, easy to delete.

### Names

- Names say what a thing IS or DOES, in `GLOSSARY.md` words: `notesCreatedToday`, not `data`, `res`, `tmp`, `list2`.
- No abbreviations except universal ones (`id`, `url`, `db`): `appointment` not `appt`, `location` not `loc`.
- Booleans read as yes/no questions: `isLocked`, `hasRecording`, `shouldRetry`.
- Functions start with a verb: `findNoteById`, `archiveNote`.
- Units in the name when not obvious: `timeoutMs`, `durationSeconds`, `amountUsd`.

### Shape

- One function, one job. If its description needs "and", split it.
- Early returns instead of nested `if`s. Max 2 levels of nesting.
- No clever one-liners: a plain loop beats five chained array methods with nested ternaries.
- No magic values: `const LOCKOUT_MINUTES = 15`, not a bare `15`.
- Explicit types on exported functions (parameters and return).
- Related code stays together (vertical slices). A reader should not jump across 6 files to follow one feature.
- Prefer a little duplication over the wrong abstraction. Extract a helper on the third repetition, and only if the copies change for the same reason.
- Follow the project's patterns over generic "clean code" rules: errors in Server Actions are a typed `Result` (`lib/action.ts`), not exceptions.

### Comments

- Comments explain WHY, not WHAT — the code already says what.
  - Bad: `// increment counter`
  - Good: `// The provider re-sends webhooks up to 3 times; the unique key makes a re-send a no-op.`
- Always comment: workarounds, gotchas ("The provider sends this key misspelled"), business rules, and anything that surprised you. Link the source (spec section, ADR, issue).
- Exported modules and non-obvious exported functions get a 1–3 line doc comment: what it is for, what the caller must know.
- Jargon in a comment is explained the same way as in docs.

### Tests as documentation

- Test names are behavior sentences in domain words: `"locks the account after 5 wrong passwords"`, not `"test lockout"`.
- Arrange / act / assert visibly separated; synthetic data that reads like a real case.

## Before finishing — self-check

Re-read as if you see it for the first time. Fix:

1. A term a new developer (or, in an intent, a manager) would have to look up → explain or replace it.
2. A sentence over the STE limit → split it.
3. The same thing called two different names → pick the glossary one.
4. A function you scroll to read → split it.
5. A name that only makes sense with its comment → rename it.
6. A non-obvious decision without a WHY → add one line.

Plain language is not more words: cut filler, keep each explanation to one short clause.

If the user still doesn't follow something you said, they can run `/wait-what`: re-explain it with context, in STE, using `GLOSSARY.md` terms.
