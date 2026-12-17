# Elsewrought — Local Development, Packaging & Release Runbook

Version 0.1.0-draft | 2026-12-18 | P3 — Planned procedures, NOT executed
[Platform architecture](PLATFORM_ARCHITECTURE.md) · [Wave 1](IMPLEMENTATION_WAVE_1.md) · [Cross-platform QA](CROSS_PLATFORM_QA.md) · [Technical Design](TDD.md)

## 1. Scope and truthfulness
This document describes how a future programmer can reproduce **Web** and **Windows** builds. The project still has **no executable application**, no package lockfile, no TypeScript project, no Windows installer, no deployment, no CI execution and no measured FPS. All paths and commands below are **illustrative targets**, not proven runnable instructions for the present repo. No downloads, installations, service purchases, account changes, signing key generation or repository visibility modifications were performed as part of this document. 0 PLN budget, protected character rights and G0 gate remain in place.

## 2. Version selection (after G0)
Select a compatible pinned toolchain from official sources at implementation time: supported Node LTS; package manager with lockfile (pnpm or npm workspaces), TypeScript; React/Vite; Babylon.js; Colyseus 0.18+ if its netcode APIs fit architecture; PostgreSQL; Tauri v2 and Rust toolchain + Microsoft C++ Build Tools + WebView2 for Windows; Vitest/Playwright. Avoid `latest` floating dependencies in production. Record exact package versions, lockfile, toolchain versions, operating system and tested browser build in a reproducibility matrix. The development sandbox currently reports Node v22.16.0 but that says **nothing** about Director's Windows PC, and no builds were run here.

Official resources checked 2026-12-18:
- https://vite.dev/guide/ (Vite Node requirements)
- https://v2.tauri.app/start/frontend/vite/
- https://v2.tauri.app/start/prerequisites/
- https://v2.tauri.app/distribute/windows-installer/
- https://v2.tauri.app/plugin/updater/
- https://docs.colyseus.io/auth
- https://docs.colyseus.io/netcode

## 3. Suggested task scripts (design proposal, not actual package.json)
```text
pnpm install --frozen-lockfile
pnpm typecheck
pnpm lint
pnpm test:unit
pnpm test:integration
pnpm --filter @elsewrought/server dev
pnpm --filter @elsewrought/web dev
pnpm --filter @elsewrought/web build
pnpm --filter @elsewrought/desktop tauri dev
pnpm --filter @elsewrought/desktop tauri build
pnpm test:e2e
```
Do not run commands until the workspace has been generated and toolchain pinned. Never claim these scripts work without test logs. The actual scripts may be adjusted to avoid unnecessary workspace complexity, keeping the essential web/desktop source reuse invariant.

## 4. Local-first development flow
1. Create a workspace skeleton with explicit client/server separation and tested package lockfile; no copyrighted anime IP or prebuilt licensed characters in repo.
2. Start local PostgreSQL using authorized free community edition or a controlled test fixture after selection; do not assume Docker is installed on Director's Windows PC. Offer native/WSL/container implementation options based on actual hardware.
3. Start local server on loopback with controlled development identity and no public external access. Enforce server-side ownership and input validation in all environments; developer shortcuts must not survive into public builds.
4. Start Vite dev server bound to localhost; browser renders minimal permitted geometry and HUD; connect to local server. Validate CORS/origin and WebSocket scheme.
5. In a separate Windows development step, install Tauri prerequisites and package the **same** client bundle into `apps/desktop`. Launch it on Windows; test WebView2, GL context and input behavior. Do not inject a live remote website into a privileged WebView to save packaging work.
6. Run two real clients in combinations Browser–Browser, Browser–Windows and Windows–Windows against same local test server; check persistence and controls.
7. Save screenshots, diagnostics, test results and build hashes, and update G0/M1/M2 milestone evidence. No automatic release from a developer machine.

## 5. Environment and secrets policy
Keep untracked `.env.local` with example names only. Candidate configuration:
- `GAME_API_ORIGIN` trusted https origin for auth/config, local http only in dev.
- `GAME_WS_ORIGIN` trusted wss for rooms, local ws only in dev.
- `CONTENT_ORIGIN` approved assets origin or bundled assets for local testing.
- `PUBLIC_CLIENT_VERSION` build and protocol metadata (nonsecret).
- Server-only `DATABASE_URL`, session signing secret, API keys, moderation credentials, future payment signing keys.
No hardcoded privileged secrets in Vite environment, Tauri frontend, GitHub issues or asset manifest. Document CORS for local development origins carefully; do not use wildcard origins with user credentials. Desktop file/cache location and secure auth credential storage require real platform review.

## 6. Windows packaging details
Tauri first candidate. Prepare correct icons, identifier, per-user install vs per-machine, permissions, window bounds and fullscreen support. Build `.msi` and/or `-setup.exe` on Windows with the required toolchain. Verify:
- Fresh machine (no Node source checkout) installs and starts.
- WebView2 runtime is present or appropriately bootstrapped; test Windows 10 and 11 if targeting both.
- Proper uninstaller cleans app binaries without erasing unapproved user progress (durable game data server-side).
- No arbitrary local filesystem/shell/network permissions exposed by default.
- In-game external links open in external browser rather than a privileged renderer that loads arbitrary remote scripts.
- Installer includes license notices for bundled assets and software dependencies; references actual version/license proof.
- No local service or game authority shipped with desktop client; the same online server remains the source of truth.
If Tauri rendering or tooling fails actual GPU tests, document evidence and evaluate Electron as fallback. Electron increases bundled runtime complexity; do not pre-build both.

## 7. Update/version compatibility plan
Web: deploy versioned immutable client assets and update `index.html` to refer to new content, with cache invalidation; old tabs may remain until refresh. Give user a safe reconnect/reload message when server requires a new protocol. Preserve server-side quest progress through version changes.
Windows: first test version may be **manually installed**. Later introduce Tauri signed updater with version-pinned release manifest, public verification key and private signing key in a managed secret store (never in GitHub); update downloaded over HTTPS, verified before install. Plan user consent/restart UX, staged rollout, and signed rollback where supported. Don't promise silent updates or store signing material in repository.
Server: accept compatible client protocol range or explicitly reject with update-required error before game room join. Avoid mid-match silent state corruption. Stable content IDs across updates; migrations with backward-compatible rollout and tested rollback/restore.
No Steam, Microsoft Store or monetization distribution assumptions until separately selected and approved. Code-signing an app and cryptographically signing Tauri updater artifacts are **different requirements**; public Windows trust/reputation may need a budget later.

## 8. 0 PLN strategy and cost decisions
Free/local dev can cover source control, text editing, permissively licensed tools, locally hosted test server, local database and primitive placeholder geometry. App-store registration, paid commercial hosting, domain names, signed public distribution, official crossover licenses, commissioned characters, voice work and payment fees are **not** included at 0 PLN. Some free cloud quotas may change, require a payment card or be unsuitable for persistent game rooms; do not treat them as permanent free infrastructure.
A local test server means other testers may not connect without secure network configuration; do not open port-forwarding to the public without explicit risk/security review. The first team test should use controlled authenticated local or appropriately secured temporary network conditions.

## 9. CI and delivery pipeline (design target)
On changed PR: schema validation, dependency install from lockfile, format/lint/typecheck, unit combat/quest tests, database integration test with isolated DB, headless web build and browser smoke test. Windows packaging in Windows CI runner once toolchain prepared and costs/limits checked. Record artifacts and source commit; do not automatically publish a public download. On gated release: approved assets, signed release when public, protocol compatibility test, malware/security checks, staged test, rollback/restore rehearsal and Director approval.
Do not place platform secrets in untrusted PR build contexts. Dependency and license audits cover npm and Rust crates. Never mark green based solely on a GitHub commit if tests have not run.

## 10. Failure/recovery playbook
Network offline: show reconnect attempt and user control; persistent quest remains server-owned. Server down: honest unavailable status, no simulated saved multiplayer gameplay. DB unavailable: prevent false “quest reward granted” UI; safe retry with idempotent ledger. Incompatible client: show mandatory update/refresh message before joining world. Asset missing: use neutral permitted placeholder or error, never unauthorized download. Lost browser context/Windows GPU error: show graphics recovery/low-quality mode, not infinite blank screen. Broken desktop update: rollback to previous verified build; do not destroy character progress. Quarantined/suspicious installer: stop distribution and investigate signing/security.
Measurements and recovery evidence required before release; all above are **NOT TESTED**.

## 11. First actual deliverables after G0
- Workspace + reproducible scripts and lockfile, browser app with simple scene; evidence screenshot and installed deps versions.
- Local dedicated authoritative room server, two test clients join/leave; movement and one enemy with invalid commands rejected.
- Tauri Windows shell **once web scene proves stable**. Generate actual installer and launch on clean Windows target; test memory/fps/focus/camera.
- Database quest transaction + reward and cross-platform session tests.
- Cross-platform QA evidence and release checklist before external users.
Current status: no runtime game code, assets, binary installers or external services created.
