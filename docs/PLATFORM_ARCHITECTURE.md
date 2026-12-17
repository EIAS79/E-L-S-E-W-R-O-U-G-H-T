# Elsewrought — Web + Windows Platform Architecture

Version 0.1.0-draft | 2026-12-18 | P3 — Director platform decision approved; design not implemented
[Master plan](../PLAN.md) · [Technical design](TDD.md) · [Build and release](BUILD_AND_RELEASE.md) · [Cross-platform QA](CROSS_PLATFORM_QA.md) · [Wave 1](IMPLEMENTATION_WAVE_1.md)

## 1. Decision and ownership
**Director decision, 2026-12-18:** Elsewrought targets **a playable web-browser version and an installable Windows PC application**. Both share the same underlying gameplay code and persistent multiplayer backend. Build web client first; add the Windows desktop packaging early enough to prove the shared architecture after the core browser interaction functions; do not make a polished installer prerequisite for first combat. **Windows is the initial PC target**; macOS/Linux are not committed launch platforms, but may be investigated in later phases.

This is platform approval, not approval of G0/game-code implementation, a hosting expense, a brand/IP asset, Windows signing expenditure, or repository visibility change. The 0 PLN initial development budget remains. The repository currently remains public; Director preference for private was not separate authorization.

### Confirmed product invariants
- One player's **account**, **character ID**, **level/XP**, **class**, **skills**, **inventory**, **quest progress**, **guild rank**, **cosmetic entitlements** and **appearance selection** remain the same whether that person joins through Web or Windows.
- Both platforms enter the **same multiplayer rooms** under the same server-side eligibility and party rules. No artificial platform-specific power, hitbox, skill or loot difference.
- Browser and Windows builds do **not** host authoritative game combat or durable character data: their job is rendering, input, menus, local prediction and communication with the server.
- Player may switch from browser to app; **one active character session** at a time is the proposed first-prototype rule, with an explicit rejoin/takeover flow, not two disconnected copies of progression.
- No offline persistent progression is promised; an installed app still needs an authenticated connection for the online game.
- Anime/semireal appearance is a cosmetic render choice; purchased existing-anime characters, only if later officially licensed, must remain appearance-only and reuse normal Elsewrought class/skills. No paid content/store in first slice.

## 2. Technical shape
```text
               apps/web (React + UI + Babylon scene)
                           |
                  packages/client-core
                  - input and camera
                  - character/quest presentation
                  - authoritative state adapter
                  - asset/content loader
                  - rendering lifecycle
                           |
              packages/protocol and shared types
                           |
                    WSS/HTTPS game API
                           |
           apps/server (Node + Colyseus room logic)
                 |                |
             game rules       PostgreSQL
                 |            characters, quest,
           authoritative      reward ledger, inventory
           combat / parties

 Browser build:  apps/web served over HTTPS
 Windows build:  apps/desktop Tauri v2 hosts the same web dist assets
                 (no second game scene, skill system or combat engine)
```

Proposed repo shape after G0 (no directories or runnable application code committed yet):
```text
apps/
  web/                 Vite + React shell and Babylon scene
  desktop/             Tauri v2 shell + Windows packaging
    src-tauri/          Rust/manifest/capabilities and icons
  server/              authorized Colyseus rooms, game APIs
packages/
  client-core/         platform-neutral rendering, inputs, state adapters
  protocol/            versioned client/server message schema
  game-rules/          authoritative rules and deterministic tests
  content/             original world/quest/class definitions
  db/                  schema, migrations, storage transactions
docs/
  PLATFORM_ARCHITECTURE.md
  BUILD_AND_RELEASE.md
  CROSS_PLATFORM_QA.md
  IMPLEMENTATION_WAVE_1.md
```
Names and boundaries are **proposals**, not built files. If keeping the Babylon scene inside apps/web initially reduces complexity, use a small platform-neutral module/interface and extract only when actually required. Do not create two React apps or fork combat logic to save a tiny initial refactor.

## 3. Windows packaging decision
**Proposed first wrapper: Tauri v2 + system Microsoft WebView2 on Windows**. Tauri can package Vite client assets and generate .msi or NSIS setup .exe; WebView2 must be available on the target system. WebView2 uses Chromium technology but packaged-application rendering and input still require actual testing. Tauri has Rust and Windows C++ Build Tools prerequisites for development; run on a genuine Windows machine and pin exact compatible toolchain versions at G0. Avoid claiming installer built until actual artifact exists and is launched.

Tauri rationale: reuse one codebase, reduce redundant frontend/backend architecture, potentially smaller bundled wrapper versus a bundled-Chromium app, and use platform permissions only if needed. If Babylon WebGL2, pointer lock, keyboard/focus, memory or login are unreliable inside WebView2 on the reference device, consider Electron as a **fallback after measured compatibility evidence**; do not change frameworks solely for aesthetics. A PWA can be optional web install convenience but does **not** replace the agreed Windows installer.

Official current references reviewed 2026-12-18:
- Tauri Vite frontend: https://v2.tauri.app/start/frontend/vite/
- Tauri Windows/WebView2 prerequisites: https://v2.tauri.app/start/prerequisites/
- Tauri Windows installer: https://v2.tauri.app/distribute/windows-installer/
- Tauri security/capabilities: https://v2.tauri.app/security/capabilities/
- Babylon WebGL2: https://doc.babylonjs.com/setup/support/webGL2/
- Colyseus authorization: https://docs.colyseus.io/auth/room
Do not copy example config blindly; validate APIs/versions on actual build day.

## 4. Platform interface / shell contract
The web game talks to a **small platform adapter**, not directly to Tauri APIs throughout gameplay:
- `kind: "web" | "windows"` read-only environment label; never authority for rewards.
- `requestFullscreen()`, `exitFullscreen()`, `getDisplaySettings()` implemented with web fullscreen or Tauri window mode; failures return handled UI state.
- `openExternalLink(url)` with strict allowlist (official URLs only) and external browser on desktop; never give arbitrary untrusted webpage Rust capabilities.
- `getClientBuildInfo()` with semver/build hash/protocol version; server validates protocol compatibility, not just displayed version.
- `showSafeExit()` and `requestQuit()` desktop only; web uses navigation/closing without OS-level exit promises.
- `storeNonSecretPreference()` for volume, graphics/controls/UI scale (browser local store vs Tauri app store only if separately approved); never store session secret in plain localStorage.
- `checkForApplicationUpdate()` desktop only once signed/updater release flow exists; no updater in first locally tested build.
- `getPlatformDiagnostics()` can expose allowed rendering/browser version strings for debugging without disclosing sensitive machine identifiers.
Core gameplay code must not branch on `kind` to decide damage, cooldowns, quest proof or account ownership.

## 5. Asset and content delivery
Keep **code execution** local/bundled in desktop Tauri and from same-origin/static trusted paths on web. **Never load remote HTML/JS into a privileged Tauri window.** Game textures/GLB content can be served from a versioned **trusted asset domain** later, subject to strict CSP, license and integrity/version checks; downloaded assets are data only. Initial 0 PLN development uses bundled permitted placeholder assets and local dev endpoints. Licensing conditions may restrict how an asset is cached, re-distributed or included inside installers; track in ASSET_REGISTER.

Proposed asset manifest `{buildId, contentVersion, assets:[{id, path, sha256, bytes, type, licenseAssetId, priority}]}`. Validate URL/path allowlists, size budgets and expected content hashes as appropriate. For browser: lazy-load critical scene assets, use immutable versioned caching to avoid stale content. For Windows: package core UI/assets in installer and lazy-load later worlds if capacity and license permit. Do not duplicate huge asset stores between versions or promise automatic patching before the updater exists.

Character/model design remains semi-realistic and anime-style, with a Knight placeholder for first mechanics. No licensed anime media, monetization services or paid assets in first build.

## 6. Network/session and authentication design
Shared server endpoints (names examples, not implemented):
- `GET /health` diagnostic (no secrets)
- `GET /api/client-compatibility` min/max supported protocol, current content version
- `POST /api/session/*` secure authentication exchange/refresh (actual auth provider TBD)
- Colyseus room matchmaking and WSS authenticated joins.
**One server-side identity**, not separate Web and Windows login tables. Choose transport-specific secure auth storage after browser+Tauri threat modeling: browser HttpOnly Secure SameSite cookies when applicable, desktop OS-protected token vault if necessary, with short-lived access credentials and revocable session ownership. Do not assume cookies from HTTPS web origin automatically work inside `tauri://` or custom local origins; test actual CORS, cookies, redirect, deep link or system-browser login and CSRF protections. Open external OAuth browser only through approved provider flow. Do not embed API keys/secrets in desktop package.

Game server rejects expired/stolen sessions; only server validates char ownership, party scope, instance admission and cooldowns. On switch from web to desktop, propose to terminate the previous active **character** session or offer an explicit takeover confirmation; preserve durable quest/loot state idempotently. Reconnect after brief outages uses Colyseus reconnect capabilities, but persistent state is database-authoritative and can recover after a room process restart. No client-authoritative hit resolution; see TDD.

## 7. Windows-specific operational decisions (proposed)
- First supported target: **Windows 10/11 64-bit**, subject to Tauri/WebView2/browser requirements and exact hardware tests. No guarantee Windows 7/8 or ARM support.
- Installer format: first local NSIS .exe or .msi based on repeatable Tauri build. Test installed launch, uninstall, data retention and WebView2 bootstrap conditions.
- Desktop UX: windowed mode, fullscreen, graphics/input resolution scale, focus/alt-tab, pointer lock, safe exit, error/reconnect view, permissions only where needed.
- Public distribution: signed Windows binary strongly preferred; assess signing cost, reputation/SmartScreen, official download channel, license/asset redistribution. **0 PLN prototype does not require public installer distribution**.
- Updater: implement only after stable installed app and approved hosted delivery. Tauri updater requires verifiable signed updates, secure private keys stored outside repo, staged rollout/rollback and server-client protocol compatibility. No secrets committed and no auto-update in first prototype.
- Crash handling: no raw personal info/token dumps; player never loses already committed XP/items.
- Privacy: do not request file system, webcam, microphone or user documents for the first playable. Native plugins default-deny and narrow per-window capabilities.

## 8. Feature parity and intentionally platform-specific UI
| Feature | Web | Windows | Authority |
|---|---|---|---|
| Knight controls/movement/camera | Yes | Yes | Client prediction + server |
| Quest/proof/reward | Yes | Yes | Server + DB |
| Multiplayer rooms and squad | Yes | Yes | Server |
| Character XP, class, rank, styles | Same account | Same account | Server + DB |
| Graphics controls | In-game + browser fullscreen | In-game + desktop fullscreen | Local preference |
| Installation | URL | Native installer | Distribution |
| Update | New web deploy | Signed installer/update | Distribution |
| Offline RPG mode | Not in scope | Not in scope | Online only |
| Discord/Steam/mobile | Not in scope | Not in scope | Future decision |

## 9. Failure and acceptance criteria
- A website and installed Windows app can **each connect individually** to the same test server, use same account (one active char at a time), and enter the same shared room with different accounts.
- One player on web and another on Windows see the same enemy HP/combat outcomes and each can finish the first quest, receive their unique reward and resume from the other platform.
- No class, damage, leveling, loot or hitbox differences from platform mode.
- WebGL2/3D scene, audio cues, keyboard/mouse, camera orbit, focus/alt-tab and pointer lock behave acceptably in both, verified on real Windows hardware.
- Expired session, network drop, wrong protocol/client version, asset download failure and user cancellation show recoverable errors.
- Changing one shared UI/quest implementation shows up correctly in both builds; no duplicated combat system.
- Packaged installer launches without dev server or installed JS tooling, and contains only legally redistributable assets.
- Tests are **NOT RUN**; no Windows installer, Tauri shell, browser app or backend code exists yet. G0 still pending.

## 10. Explicit exclusions and unresolved dependencies
No Windows Store/Steam release, updater service, signed public installer, online hosting purchase, mobile/macOS/Linux promises or platform-specific paid features at this stage. No final art assets, anime crossover licenses or payment gateway. Before executable work: G0 first-quest/aim/control approval, software and asset/license feasibility, PC CPU/GPU/RAM, selected tools, test criteria; 0 PLN limit remains hard. **Platform choice is now settled; only execution evidence remains.**
