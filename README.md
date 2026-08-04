# LabourEra

Scalable monorepo for the LabourEra platform — a startup MVP.

## Structure

```
.
├── apps/
│   ├── client-web/      # Next.js app (public client)
│   ├── admin-web/       # Next.js app (admin dashboard)
│   └── mobile/          # React Native app (client)
├── server/              # Node + Express + TypeScript + MongoDB API
├── packages/
│   ├── types/           # Shared TypeScript types & interfaces
│   ├── config/          # Shared config (env, constants)
│   └── utils/           # Shared utility functions
├── docs/                # Documentation
├── package.json         # Root workspace
└── tsconfig.base.json   # Shared TS config
```

## Getting Started

```bash
# Install all workspace dependencies
npm install

# Run a specific app
npm run dev:client
npm run dev:admin
npm run dev:server

# Build everything
npm run build
```

## Workspace Commands

- `npm run dev:client` — Run the client web app (Next.js)
- `npm run dev:admin` — Run the admin web app (Next.js)
- `npm run dev:mobile` — Run the mobile app (React Native)
- `npm run dev:server` — Run the API server
- `npm run build` — Build all packages and apps
- `npm run lint` — Lint all workspaces
- `npm run clean` — Remove all build outputs and node_modules

## Requirements

- Node.js >= 20
- npm >= 10

## Environment Variables

Each app and the server has two template files (committed to git):

- `.env.development.example` — values to copy into `.env` for local dev
- `.env.production.example` — placeholder values for production deploys

**Real env files are never committed.** Fill them from your secret manager
(AWS Secrets Manager, Doppler, Vault, etc.) at deploy time.

Convention:

```bash
# Local dev
cp server/.env.development.example  server/.env
cp apps/client-web/.env.development.example  apps/client-web/.env
cp apps/admin-web/.env.development.example   apps/admin-web/.env

# Production — do this on the deploy host, NOT locally
cp server/.env.production.example  server/.env.production
# ... fill in real values from your secret manager ...
```

Mobile (React Native) does not auto-load `.env` files. Either install
`react-native-config` later or inject values at build time via
`buildConfigField` (Android) and `Info.plist` (iOS) — see
`apps/mobile/.env.development.example` for the trade-offs.
