# fhir-viewer

A lightweight, server-agnostic FHIR R4 resource browser built with React, TypeScript, and Vite.

Browse patient records, search across resource types, and navigate references — all connected to a standard FHIR R4 endpoint.

> **Status:** Early development. API and UI are subject to change.

---

## What it does

- **Patient search** — find patients by name, DOB, or identifier
- **Patient record** — view Conditions, Observations, Medications, Immunizations, Allergies, and Procedures in one place
- **Pagination** — cursor-based navigation via FHIR bundle links
- **HAPI FHIR compatible** — tested against the public HAPI R4 test server

## What it's built on

| Layer | Choice |
|---|---|
| UI framework | [React 18](https://react.dev/) + [Mantine 7](https://mantine.dev/) |
| Language | TypeScript 5 |
| Build tool | Vite 5 |
| FHIR types | `@medplum/fhirtypes` (compile-time only) |
| Routing | React Router v6 |

---

## Running locally

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9

### Install

```bash
git clone https://github.com/danielsperoni/fhir-viewer.git
cd fhir-viewer
npm install
```

### Configure

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` to point at your FHIR server:

```
VITE_FHIR_BASE_URL=https://hapi.fhir.org/baseR4
```

The dev server proxies `/fhir` → `VITE_FHIR_BASE_URL` to avoid CORS issues.

### Start

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

---

## Available scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Type-check + production build |
| `npm run preview` | Preview the production build locally |
| `npm run typecheck` | Type-check without building |
| `npm run lint` | Run ESLint |
| `npm test` | Run Vitest unit tests |

---

## Project layout

```
src/
  fhir/          # FHIR client, search param validation, bundle helpers
  pages/         # Top-level route pages (PatientSearch, PatientRecord)
  components/    # Shared UI components
  definitions/   # Bundled R4 search parameter definitions
```

---

## Connecting to your own FHIR server

Set `VITE_FHIR_BASE_URL` in `.env` to any FHIR R4 base URL. The app uses standard FHIR REST — no server-specific SDKs.

SMART on FHIR auth is on the roadmap.

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

---

## License

MIT — see [LICENSE](LICENSE).
