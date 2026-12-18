# W1 local smoke — first executable increment

G0 approved 2026-12-18; this is a partial foundation only, not a game server, complete workspace, or M1/W1 exit.

From repository root, using an existing Node installation:

- `node --test apps/server/test/health.test.mjs`
- `node apps/server/src/health.mjs`
- Open http://127.0.0.1:3001/healthz locally; Ctrl+C stops the process.

The dependency-free temporary Node HTTP adapter binds loopback only. No account data, DB, external asset, payment or hosting service. Replace/integrate with the approved TypeScript/Colyseus server during W1, not a second production service.

## Evidence

Local execution environment Node v22.16.0: 3 HTTP tests passed (200 status and JSON/no-store; 404 unknown route; 405 unsupported method). Source and test authored locally and copied to branch. No tests run on the Windows reference device. Node 24 LTS remains the target; pnpm unavailable in execution environment; registry DNS lookup failed (EAI_AGAIN). No dependency lockfile, TypeScript build, browser or multiplayer test yet. Do not mark issue #3 or W1 complete.

Next: validate package versions and lockfile using network-enabled environment; strict TS workspace, shared packages, real server, Vite/Babylon client, build/test CI, PostgreSQL migration smoke. No paid services, deployment, or third-party assets without clearance.
