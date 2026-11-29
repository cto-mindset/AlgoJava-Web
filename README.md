# AlgoJava Official Website (`algojava-web`)

Official product, download, JDK setup guide, changelog, and privacy policy website for **AlgoJava** by **Dylan Labs**.

## Stack
- Vite + React 19 + TypeScript + Tailwind CSS v4 + React Router + `@tabler/icons-react` + Bun
- Cloudflare Pages (`dist/`) + Pages Function (`functions/api/latest-release.ts`)

## Local Commands
```bash
bun install
bun run dev
bun run typecheck
bun run test
bun run build
```

## Cloudflare Pages Settings
- **Framework preset**: None / Vite
- **Build command**: `bun run build`
- **Build output directory**: `dist`
