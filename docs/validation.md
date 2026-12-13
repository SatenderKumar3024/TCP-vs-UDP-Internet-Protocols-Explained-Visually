# Validation and release readiness

[Overview](../README.md) · [Architecture](architecture.md) · [Protocol guide](protocol-guide.md)

## Test evidence

The lab is deterministic, not a real network benchmark. Six model and interaction scenarios, unique HTML element IDs and the print callback passed in an isolated V8 harness with mocked Node modules and DOM elements. The native Node test runner and browser rendering have not yet been verified.

| Scenario | Attempts | Delivered units | Retries |
|---|---:|---:|---:|
| TCP normal | 1 | 1 | 0 |
| TCP first loss | 2 | 1 | 1 |
| TCP persistent failure | 2 | 0 | 1 |
| UDP normal | 1 | 1 | 0 |
| UDP first loss | 1 | 0 | 0 |
| UDP persistent failure | 1 | 0 | 0 |

Run independently of Next.js dependencies:

```sh
node --test tests/protocol-lab.test.cjs
```

## Requirements traceability

| ID | Requirement | Files | Validation |
|---|---|---|---|
| R01 | Project identity | app/layout.tsx, README.md | Metadata and content review |
| R02 | Visual accessibility | app/globals.css, app/page.tsx, public/protocol-lab.html | Focus and motion rules; browser review pending |
| R03 | Accurate transport semantics | app/page.tsx, docs/protocol-guide.md, public/protocol-lab.html | RFC review and removal of misleading delivery percentages |
| R04–R06 | Architecture, runtime and responsibilities | docs/architecture.md | State and function tracing |
| R07 | Normal, loss and failure scenarios | public/protocol-lab.html, docs/protocol-guide.md | Six scenario tests |
| R08 | QA | tests/protocol-lab.test.cjs, docs/validation.md | Repeatable tests and release checklist |
| R09 | Navigation | README.md, docs/ | Relative link checks |
| R10 | Controlled GitHub changes | Feature branch | Commit and content read-back |

## Release gates

- [x] Model and mocked interaction tests.
- [x] Remove misleading delivery figures and nonfunctional PDF controls.
- [x] Source-derived diagrams and documentation.
- [ ] Upgrade Next.js and React to a currently supported patched release; regenerate the pnpm lockfile.
- [ ] Install dependencies and audit for applicable vulnerabilities.
- [ ] Run native Node tests, TypeScript, lint and production build. Existing next.config.mjs suppresses TypeScript and lint build errors; independent checks are required.
- [ ] Test the five scenes, lab, print dialog, keyboard controls and responsive rendering in a real browser.
- [ ] Verify GitHub Mermaid rendering and all navigation.
- [ ] Complete secret and privacy review of full Git history and commit metadata.
- [ ] Merge after validation, confirm deployment revision, then publish only when safe.

## Security and limitations

Baseline Next.js 15.2.4 falls within affected versions of the [React Server Components advisory](https://nextjs.org/blog/CVE-2025-66478). See [current Next.js advisories](https://github.com/vercel/next.js/security/advisories) for subsequent fixes. No patched dependency installation or lockfile regeneration has been verified. Do not certify production readiness on source review alone.

The lab has no third-party scripts or network requests in its model. This does not establish security of the hosting stack. The original deployment was reachable before changes; the feature branch has not been deployed or browser-tested. No license is asserted because the baseline lacks a LICENSE file. No CI/CD pipeline has been verified.
