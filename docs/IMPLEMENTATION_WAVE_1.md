# Elsewrought — Implementation Wave 1: Executable Foundation

Version 0.1.0-draft | 2026-12-18 | Development-ready task specification — no code written, gate G0 remains
[Platform architecture](PLATFORM_ARCHITECTURE.md) · [Build/Release](BUILD_AND_RELEASE.md) · [Cross-platform QA](CROSS_PLATFORM_QA.md) · [TDD](TDD.md) · [First Adventure](FIRST_ADVENTURE.md) · [Backlog](VERTICAL_SLICE_BACKLOG.md) · [Master plan](../PLAN.md)

## 1. Core objective
Deliver a small executable **shared** browser + Windows client with minimal Knight control and a trustworthy two-player shared scene, then a complete server-verified guild quest. This is a staged implementation **order**, not a claim completed or a budget/time commitment. Keep world lore, dragons, other classes, full anime style creator, licensed anime sales, optional store, clans, economy, dungeons and PvP **out** until the first loop proves stable.

### What the Director has decided
- Browser and installable Windows PC application are **both targeted**; same gameplay/client code and online server.
- First Knight; elevated rotatable third-person first, first/third switching later.
- Semi-realistic stylized 3D with creator style options Semi-Realistic/Anime; initial asset placeholders are free and original/permissively licensed only.
- Future officially licensed anime purchases are **cosmetic appearances on normal classes**; not included first slice.
- 0 PLN initial spend; private GitHub preferred but visibility **unchanged** because no separate authorization.
- G0 still missing real device profile, specific first-adventure/aiming and final technical/test approvals, actual asset usability and character sample.

## 2. First five executable milestones after G0
### W1 — Reproducible foundation
Deliver workspace (web/server/shared protocol/content), exact pinned versions and lockfile, typecheck/lint/Vitest, basic CI and local health endpoint. Use strict TypeScript. Build and run on clean checkout with no paid service. No real user accounts, no copyrighted anime media. Document startup commands, correct env examples and exclusion of secrets.
**Exit:** fresh install and build succeed; one browser page, one authorized local server and automated smoke test. Logs and exact commit recorded.

### W2 — Minimal 3D Knight movement
Add Babylon WebGL2 scene with **original geometry/free legally cleared placeholder** (no obligation to match final semi-real art in mechanics test), bounded terrain, one player, collision, orbit/zoom, camera-relative WASD, shift/sprint if chosen, and safe focus handling. Add screen overlay with class, HP/SP display and connection state; no final character creator.
**Exit:** movement/camera responds predictably with 60-second manual smoke; screenshot, frame measurements on named hardware. No claim camera bindings are approved if controls haven't been tested.

### W3 — Two real clients and one enemy
Colyseus authorized room with bounded server-owned movement/position and remote interpolation. Two real browser clients see one another; server validates inputs and enemy HP. Knight's basic attack and defense consume server authoritative cooldowns/resources. Enemy idles, pursues, telegraphs and resets. Test invalid/out-of-range client actions; capture actual room and tick logs.
**Exit:** two simultaneous distinct characters move and fight a single monster together, without client-authored rewards, movement cheats or room identity confusion. G0/range/animation tests logged.

### W4 — First quest and durable rewards
Implement guild receptionist (protected), accept quest, leave town, monster encounter, anomaly marker, return/evidence, XP and one usable inventory item. PostgreSQL transaction guarantees one reward per eligible character, persistence across disconnect, retry and server restart. UI journal, status and inventory minimal. Two clients each get separate verified proof and reward. No hidden first-slice commerce.
**Exit:** FIRST_ADVENTURE and TEST_PLAN E-01/02/03, I-01..I-06 pass on actual local system, including concurrent hand-in and forged proof rejection.

### W5 — Windows desktop packaging and cross-platform proof
Prepare Tauri v2 Windows shell **reusing built web client** after W2/W3 proves rendering; timing may overlap later quest work. Package a local .exe/.msi on Windows. Test Babylon graphics/WebGL2, pointer/keyboard/RMB guard, resize/focus/fullscreen, errors and WSS/local dev connections in WebView2. Run **browser + installed Windows app** in the same room and quest; log out on one and in on other to confirm shared character DB. No updater, signing key or public installer upload required for first local pass.
**Exit:** CROSS_PLATFORM_QA WP-01..14 relevant cases passed and screenshots/logs; installer runs without Node dev server. Actual Windows hardware/toolchain required. If WebView2 fails, document and evaluate Electron fallback (not automatically implement two wrappers).

### W6 — Safety/performance baseline and close
Automate combat/quest regression tests, verify security/auth boundaries, first content manifest/license provenance, measure Web vs Windows FPS and memory, test version mismatch and basic network impairment, G0/post-G0 acceptance evidence. Apply fixes before expansion to dragon/second class. Publish no external build until privacy, signing, security, moderation and hosting approvals.

## 3. Dependency ordering and honest stopping points
- **Before any game-code ticket:** G0 resolved and documented. Owner approved platform direction but not blanket authorization for paid services or repo visibility changes.
- W1 -> W2 -> W3 -> W4 is core experience critical path; W5 desktop integration begins after W2's stable render, finishes after W4 for full cross-platform proof; W6 after meaningful integration.
- Windows software packaging does **not** require a second authoritative server. Keep one room implementation and one shared protocol.
- Source code can be implemented with placeholders **after G0**, even if final semi-real character customizations remain incomplete; tag placeholder explicitly so artistic target is not silently downgraded.
- If rig/license matching blocks final art, do not stop deterministic combat rule and protocol design; do not claim asset integration complete.

## 4. Prioritized first tickets (recommended issue keys, to create in GitHub)
| Key | Dependency | Target task | Concrete acceptance |
|---|---|---|---|
| G0-01 | none | Capture reference Windows CPU/GPU/RAM, target browsers and concrete G0 review | Record hardware; sign off quest, camera aim, source/asset rights, spend and tests |
| ARCH-01 | G0-01 | Lock dual-target architecture and version matrix | Web+Windows same client/one server; versions and package lock |
| CORE-01 | ARCH-01 | TypeScript workspace with CI and local startup | Fresh build/typecheck/tests work; no secrets |
| CORE-02 | CORE-01 | Shared protocol and server auth/room skeleton | Two distinct authorized test clients connect; forged input rejected |
| VIS-01 | CORE-01 | Babylon Knight placeholder/camera/scene | Real browser screenshot + keyboard/resize smoke |
| NET-01 | CORE-02, VIS-01 | Two-client room with enemy and combat | Shared HP and movement; server-authoritative result |
| QUEST-01 | NET-01 | First quest, idempotent reward ledger and persistence | Two-client full adventure/reconnect/proof pass |
| DESKTOP-01 | VIS-01, CORE-01 | Package same web build with Tauri on Windows | Installed Windows app runs independently of dev server |
| DESKTOP-02 | DESKTOP-01, QUEST-01 | Browser–Windows parity and same-account progress | CROSS_PLATFORM_QA key WP rows pass |
| QA-01 | QUEST-01, DESKTOP-02 | Performance, security and operational review | Measured test report, no critical loss/authorization defect |

These are tasks rather than existing implementation claims. After creating GitHub issues, include their exact issue URLs in README/project tracker; no auto-closure until real tests are run.

## 5. Developer contract and defaults
- No speculative automatic purchases, hosting subscriptions, new third-party services, public Windows distribution or private visibility toggles.
- Create features in small reviewable commits and run tests; avoid pushing broad untested “full MMO” patches.
- One session/character owner; renderer is not authority for XP/damage/reward.
- External graphics assets must be licensed and tracked; actual anime crossover characters excluded.
- Tauri shell should load bundled client code; security permissions default narrow.
- Document failures instead of pretending tests passed.
- Director-facing choices only when they materially alter gameplay/creative rules or incur real cost. Minor naming, folder placement, validation messages and test structure delegated to implementer.

## 6. “Move next” definition
The next phase after this document is **actual W1 implementation**, once G0 has enough approvals. Do not spend another large stage designing all optional MMO systems first. The Director need only supply actual CPU/GPU/RAM and review outstanding gameplay/technical/asset gates, rather than answer repetitive class/world questions. Formal G0 closure remains a real permission boundary; it is not automatically satisfied by agreeing to Windows/Web distribution.
