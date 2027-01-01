# AlgoJava-Web — Session Handoff (`HANDOFF.md`)

> Written: **2027-01-02** (pre-Windows reinstall snapshot). Zero secrets are stored in this file.

## 1. Project Overview & Current Status
- **Product:** Official bilingual (`EN` / `UZ`) marketing, download, JDK docs, changelog, and privacy website for **AlgoJava**.
- **Repo:** `https://github.com/cto-mindset/AlgoJava-Web.git` (`branch: main`)
- **Latest Commit:** `8853233` (`fix: harden latest release API fallback and sync v1.5.0 metadata`)
- **Live URL:** `https://algojava.igris.uz` (Cloudflare Workers with static assets + `/api/*` edge endpoints)
- **Live API Verified:** `GET https://algojava.igris.uz/api/latest-release` → `200 OK`, `tag: "v1.5.0"`, `version: "1.5.0"`, `source: "live"`, `publishedAt: "2026-12-31T23:06:11Z"`.

## 2. What Has Been Completed
- **v1.5.0 Redesign (`529221e`):** Obsidian-navy (`#090b10` / `#10131c`) + molten ember orange (`#f97316` / `#ea580c`) visual system, floating liquid frosted-glass scroll-morphing `Navbar` with custom `EN`/`UZ` dropdown, layered transparent 3D orbital artwork + Dark/Light dot-matrix backgrounds, frameless `v1.5.0` Problem Solver showcase, 4-column Stats Ribbon (`400` / `14` / `2,440` / `100%`), asymmetric Telemetry Bento Grid, 14-track curriculum (`5×2` core + `4×1` `New · v1.5` spotlight) + 4 Curated Study Plans, cursor-tracking spotlight effect across all 5 pages (`HomePage`, `DownloadPage`, `JdkDocsPage`, `ChangelogPage`, `PrivacyPage`), bilingual `v1.5.0` changelog, and updated `llms.txt`.
- **Rate-Limit-Proof `/api/latest-release` (`8853233`):**
  - Updated `src/data/fallbackRelease.ts` and `index.html` JSON-LD to verified live `v1.5.0` asset URLs and exact byte sizes (`.sig` verified for NSIS/MSI/AppImage/DEB/RPM; `null` for DMG).
  - Implemented 3-tier resolution in `src/worker.ts`: `api.github.com` → `releases/latest/download/latest.json` (CDN, no REST rate limit) → `FALLBACK_RELEASE`.
  - Separated `LIVE_JSON_HEADERS` (`max-age=300, s-maxage=300`) from `FALLBACK_JSON_HEADERS` (`Cache-Control: no-store`) so transient GitHub `403` rate limits never poison browser or edge caches.
  - Added `normalizeUpdaterManifest()` and stale-version downgrade protection in `src/lib/releaseClient.ts`.
- **Last Verified Quality Gates (`8853233`):** `bun run typecheck` (exit 0), `bun run test` (3/3 files, 11/11 tests), `bun run build` (exit 0).

## 3. What Needs To Be Done Next
- [ ] **After WinGet PR `#524632` merges:** Add `winget install DylanLabs.AlgoJava` command block on `DownloadPage` (and update `HomePage` / `llms.txt` if appropriate).
- [ ] **Optional Cloudflare Secret:** Add optional `GITHUB_TOKEN` (read-only public token) as a Cloudflare Worker secret so `/api/releases` avoids unauthenticated REST API `403` rate limits on shared edge IPs.
- [ ] **Sync on future desktop releases:** When `v1.5.5` or later ships, update `src/data/changelog.ts`, `src/data/fallbackRelease.ts`, and `index.html` JSON-LD `"softwareVersion"`.

## 4. Fresh Windows Setup & Verification Commands
Install: **Bun**, **Git**.

```powershell
git clone https://github.com/cto-mindset/AlgoJava-Web.git
Set-Location AlgoJava-Web
bun install --frozen-lockfile

# Local dev & quality gates
bun run dev
bun run typecheck
bun run test
bun run build
```

Pushing to `main` automatically deploys via Cloudflare Workers (`wrangler.jsonc`).

## 5. Key Architecture Rules & Docs to Read First
- **Bun only** (never use `npm` or generate `package-lock.json`).
- **Zero internal library/framework names in public copy:** `pages.test.tsx` explicitly forbids words like `Tauri`, `CodeMirror`, `SQLite`, `Tailwind`, `@codemirror/lint`, `sqlx`, `glib`, `env_clear`, `setpgid`, `killpg`.
- **Key files:** `src/worker.ts`, `src/lib/releaseClient.ts`, `src/data/fallbackRelease.ts`, `src/data/changelog.ts`, `wrangler.jsonc`, `index.html`.
- **Do not fabricate byte sizes** for future releases in `normalizeUpdaterManifest()`; keep `sizeBytes: null` when version differs from `FALLBACK_RELEASE.version`.
