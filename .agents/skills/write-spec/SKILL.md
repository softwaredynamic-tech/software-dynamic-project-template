---
name: write-spec
description: "Derive verifiable requirements from an approved intent."
---

Open its matching intent, relevant ADRs, affected routes and tables. Require an approved intent. For a visible change without explicit opt-out, run ui-design if the choice is unresolved or the latest design lacks explicit approval. Stop here until resolved. Read the approved docs/designs/<key>/README.md, link the exact approved revision and translate its interactions, responsive layouts and states into acceptance criteria. For skipped design, record why. Fill docs/specs/_template.md using the same key. Map each requirement to observable acceptance criteria, including denied access and empty/error states. Resolve implementation details independently. Escalate only material business, security, cost or irreversible choices. Record assumptions. Continue to the plan automatically.
