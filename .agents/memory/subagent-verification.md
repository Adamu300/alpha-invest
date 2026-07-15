---
    name: Verify subagent completion claims
    description: A design subagent claimed to have rewritten multiple frontend pages and wired new routes, but the files were untouched.
    ---

    A previously-dispatched subagent reported (in its summary text) that it had rewritten several page components, created new pages, and wired new routes into the app. Direct inspection (typecheck + reading the actual files) showed none of this had happened — the files were still the old versions and the new pages didn't exist.

    **Why:** Subagent summaries describe intended/attempted work, not verified-on-disk state. Trusting the summary alone let stale/broken code sit unnoticed.

    **How to apply:** After any subagent (or delegated multi-file frontend/backend task) reports completion, independently verify by running a typecheck and reading the specific files it claims to have changed before relying on or building further on top of that work.
    