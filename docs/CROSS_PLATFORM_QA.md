# Elsewrought — Web + Windows Acceptance and Test Matrix

Version 0.1.0-draft | 2026-12-18 | QA specification, **ALL TESTS NOT RUN**
[Platform architecture](PLATFORM_ARCHITECTURE.md) · [Build/Release](BUILD_AND_RELEASE.md) · [Test plan](TEST_PLAN.md) · [First Adventure](FIRST_ADVENTURE.md)

## 1. Scope and quality gate
This matrix extends TEST_PLAN with two-client **cross-platform parity**, installer and Windows/WebView2 checks. The user approved Windows + Web as product targets, **not** a claim they currently run. No Windows executable, website, server, test logs or measured GPU performance exists. 0 PLN, original/permissively licensed assets only, and G0 clearance still required for game coding.

Test inventory is organized by must-pass before announcing a dual-platform prototype versus later public distribution:
- **G1: Shared engine smoke**: same code path for browser + packaged desktop, 3D scene, movement/camera/UI, controllable on real Windows.
- **G2: Two-platform co-op**: browser and desktop client join same room and each gets legitimate quest progress.
- **G3: Persistence/parity**: switch between platforms with same account, no duplicate session/rewards, no altered class/progression.
- **G4: Distribution**: clean installer launch, signing/update/security and rollback; required before a **public** Windows download, not the earliest developer build.

## 2. Functional and parity matrix (NOT RUN)
| ID | Platforms | Procedure | Pass criterion | Priority |
|---|---|---|---|---|
| WP-01 | Web | Open compiled build in supported browser (no dev server) | Scene and UI load with no fatal errors; build/version displayed | G1 |
| WP-02 | Windows | Run Tauri packaged build on genuine Windows machine | Starts without Node/terminal/dev server; correct WebView2/runtime behavior | G1 |
| WP-03 | Both | Enter town and move Knight for 60 seconds | Same camera-relative movement, controls and collision outcome | G1 |
| WP-04 | Both | Orbit/zoom elevated third-person camera, toggle window/fullscreen | No pointer-lock or RMB guard conflict; no camera clipping; recover focus | G1 |
| WP-05 | Both | Attack/guard/dodge/cast one skill against test enemy | Equal authoritative damage/resources/cooldowns within deterministic fixture | G2 |
| WP-06 | Web + Windows | 1 browser player + 1 Windows player enter room, move and fight | Real cross-platform visibility, enemy HP and valid hit consistency | G2 |
| WP-07 | Web + Web | 2 browser players enter room independently | Baseline two-client comparison passes | G2 |
| WP-08 | Windows + Windows | 2 Windows clients (when testing resources allow) | No same-platform session bug, stable combat | G2 |
| WP-09 | Both | First quest accept -> forest -> proof -> guild -> item/XP | Each character eligible; one reward each; no double claim | G2 |
| WP-10 | Web -> Windows | Same account/character logs out of web then in on Windows | Same character ID, XP, skills, stats, cosmetic state, inventory, quest proof | G3 |
| WP-11 | Windows -> Web | Reverse platform switch | Same persistence after restart, no platform-specific duplicate save | G3 |
| WP-12 | Both | Attempt simultaneous character login across web and desktop | Clear single-session ownership/takeover or refusal; no conflicting writes | G3 |
| WP-13 | Both | Disconnect mid-fight/quest; reconnect, repeat hand-in request | Server reconciles to one authoritative result, no duplicate XP/items | G3 |
| WP-14 | Both | Send forged damage, reward, teleport or private room join | Server rejects unauthorized messages from either client type | G3 |
| WP-15 | Both | Change appearance style (once implemented) | Same hitbox, level, class, skills, stats, quest state and entitlement rules | Later |
| WP-16 | Both | Controller/keyboard remapping if promised | No stuck held keys; accessible menu navigation and usable cursor | Later |
| WP-17 | Windows | Alt+Tab, minimize, restore, DPI scale, resize and fullscreen | Input released on focus loss; no frozen guard/attack; render recovers | G1 |
| WP-18 | Windows | Fresh Windows install with WebView2 prerequisite absent/present | Installer handles dependency or gives correct message; app launches | G4 |
| WP-19 | Windows | Uninstall/reinstall/upgrade app | Character progression preserved on server; config retained only as specified | G4 |
| WP-20 | Both | Server intentionally advertises incompatible protocol build | Clear update-required screen; no silent corrupt room join | G3 |
| WP-21 | Windows | Load blocked external URL / untrusted custom URI | No arbitrary native permission or privileged remote HTML/JS | G4 |
| WP-22 | Both | Test 100–150ms RTT, loss/jitter and sustained movement | Record error/correction rates; combat fairness/playability reviewed | G3 |
| WP-23 | Both | Profile town + forest + 2 players in same scene | FPS p50/p95/p99, frame spikes, RAM, GPU context, draw calls measured | G3 |
| WP-24 | Windows | Test deliberately altered updater artifact, only after updater exists | Reject tampered/unsigned build; secure key storage evidence | G4 |
| WP-25 | Both | Check visual access/readability of HUD/quest marker in two styles | Content legible at configured scale; signals not color-only | G3 |

Do not mark feature parity PASS based on the same React source alone. Packaged WebView2 may behave differently, and server room membership must be demonstrated by actual clients.

## 3. Test devices and environments
Record: Windows version and architecture, CPU/GPU model and driver, RAM, display resolution/scaling, free storage, WebView2 runtime version, Tauri version, graphics backend, browser versions (Edge/Chrome/Firefox), precise build hash, network RTT/loss, asset manifest version, graphics quality preset and server/test DB commit. **Director's actual CPU/GPU/RAM are currently unknown**, so no device-specific pass claims or reliable size/FPS budgets.
Priority initial matrix:
1. One Director-approved Windows machine with web browser + installed Tauri build.
2. Separate browser session on same host for functional two-client smoke; then, if possible, second independent device for real networking.
3. Additional lower-power Windows PC and browsers to test performance limits; macOS/Linux later only if approved.
4. Safari is a future browser validation gate, not evidence of present support.

## 4. Measurements and thresholds
Proposed, **unmeasured**:
- Desktop frame-rate target 60fps on declared reference GPU; quality fallback 30fps. Don't claim p95 <=16.7ms without measuring p95 frame time in exact scenario.
- Critical initial assets target <=20MB compressed, not a promise after semi-real art selection. Profile cold and warm starts; record breakdown by GLB/textures/audio.
- Network state snapshots candidate 10–20Hz, simulation maybe 30Hz; measure server tick time and browser prediction corrections. The current Colyseus 0.18 netcode APIs offer candidate prediction/reconciliation; verify exact versions and proof in implementation.
- Memory and CPU consumption logged on same PC side by side for browser tab and installed WebView2. Avoid universal “Tauri is faster” statements; package size and WebView2 process memory depend on runtime and assets.
- Crash-free session and quest completion targets set **after** real prototype playtests, not invented.

## 5. Negative/security tests
- Desktop installer contains no server secret, database password, payment key or signing private key. Client package is inspectable by players regardless of being an executable.
- Packaged app cannot write another character's inventory or access a private story room without server authorization.
- Tauri capabilities allow only required OS features. No arbitrary shell/file system access, remote-window/native API injection, or loading unknown scripts from external domains. CSP restricts origins and unsafe script execution.
- A malicious character-appearance reference cannot cause execution of arbitrary code via asset loader, nor display proprietary anime art when rights unavailable.
- HTTPS/WSS for deployed networks; local test HTTP/WS loopback only. Server verifies origin/session/nonce as appropriate; never trust platform label as authentication.
- Account state and quest rewards are idempotent on reconnect, double-click and timeout.
- Test signed desktop updates only after secure key handling and public distribution decision.

## 6. Failure reporting and required evidence
Each row must record test ID, build hash, exact browser or Windows installer version, environment, seed character IDs (pseudonymous), test steps, expected, actual, status (NOT RUN/PASS/FAIL/BLOCKED), screenshot/video or logs, severity, issue link and retest result. For cross-platform game demonstrations capture one browser and one installed Windows view concurrently with their shared room ID (non-sensitive). For reward persistence capture server ledger/reward record but not secrets. A console screenshot of a website alone does not prove a Windows app.
No automated source tests, manual client tests, packaging or benchmark have been executed for this specification. **All WP rows start NOT RUN.**

## 7. Release cut line
Web-only closed technical demo may precede Windows installer while the same shared architecture is established. Initial Windows local build requires WP-02/03/04/17; credible two-platform co-op demo WP-05/06/09/10/11/13; public dual-platform closed alpha requires WP-12/14/20/21/22/23/25 and relevant account/asset/security checks. Broad public distribution additionally requires G4 installer update/signing/rollback, hosting spend, privacy and moderation decisions. Do not mix future paid anime catalog or commerce tests into 0 PLN slice exit.
