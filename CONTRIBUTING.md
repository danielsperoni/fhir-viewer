# Contributing to fhir-viewer

Thanks for your interest. This project is in early development. Contributions are welcome.

---

## Getting started

1. Fork the repo and clone your fork
2. Follow the setup steps in [README.md](README.md)
3. Create a branch: `git checkout -b your-feature-or-fix`

---

## What we're looking for

- Bug fixes
- Improved FHIR resource rendering
- Additional resource type support
- Accessibility improvements
- Tests

---

## Ground rules

### Code style

- TypeScript is required. No `any` without a comment explaining why.
- Run `npm run lint` before committing. CI will reject lint failures.
- Run `npm run typecheck`. CI will reject type errors.
- Write tests for new logic in `src/fhir/`. UI tests are welcome but not required.

### FHIR correctness

- All FHIR operations must use standard R4 REST. No server-specific extensions.
- Search parameter names must be validated against the R4 spec (the existing client does this automatically).
- Narrative rendering (`text.div`) must always pass through DOMPurify before being set as innerHTML.

### Security

- Never log credentials, tokens, or PHI.
- Never introduce innerHTML without sanitization.
- Never add hardcoded server URLs.

---

## Pull requests

- Keep PRs focused. One thing per PR.
- Add a short description of what changed and why.
- Reference any related issues.
- CI must pass before merge (lint + typecheck + tests).
- At least one review required.

---

## Reporting issues

Open a GitHub issue. Include:
- What you expected to happen
- What actually happened
- Steps to reproduce
- Browser and OS

---

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](LICENSE).
