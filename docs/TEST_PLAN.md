# Elsewrought — Test Strategy & Acceptance Matrix

Version 0.2.0-draft | 2026-12-18 | P3 — Planned checks, **NONE EXECUTED**
[Cross-platform QA](CROSS_PLATFORM_QA.md) · [First Adventure](FIRST_ADVENTURE.md) · [Combat](COMBAT_SYSTEM.md) · [Guilds/Quests](GUILDS_QUESTS.md) · [TDD](TDD.md) · [Asset Register](ASSET_REGISTER.md) · [Backlog](VERTICAL_SLICE_BACKLOG.md) · [Master plan](../PLAN.md)

## 1. Quality contract and evidence
Test objective: verify that a person can enter the town, understand combat, play with a second real client, finish a guild contract, receive verified reward and reconnect without loss, duplication or an unauthorized state change. Every test below is planned, not a result; the project currently has no implementation, tests, builds, playable scenes, runtime measurements or staging service. No performance number may be reported as achieved without specifying device, browser, scenario, instrument and observation.

Testing layers: pure rule unit -> protocol and validation -> DB transaction integration -> isolated Colyseus room simulation -> browser end-to-end -> **two real clients** -> performance/network conditions -> safe staging validation. Fake/mock room tests do not replace real two-client evidence. Defects labeled critical when they lose progress, create duplicate rewards, authorize other character's data, bypass private instance boundaries or allow client to grant power.

**New Director platform requirement:** same account, classes, quest progression and inventory in Web Browser and installable Windows PC app; browser–Windows two-client gameplay and local Tauri WebView2/installer must be tested separately. The [WP-01–25 matrix](CROSS_PLATFORM_QA.md) expands these checks. All WP and existing tests are NOT RUN, no installer exists.

## 2. Functional test matrix
| ID | Level | Scenario | Expected pass |
|---|---|---|---|
| U-01 | Unit | Initial stat/HP/SP and damage resistance fixture | Deterministic values, bounded, no NaN/negative |
| U-02 | Unit | Knight basic slash vs armor 10 | Proposed fixture 20 power -> 18 damage once |
| U-03 | Unit | Guarded Strike vs armor 10 | 30 raw -> 27 damage, cost/cooldown applied once |
| U-04 | Unit | Enemy 18 raw vs Knight armor 20 | 15 unguarded, 6 when 60% guard applies |
| U-05 | Unit | Dodge, block, facing/range/LOS | Invalid arc/out-of-range no hit/block, collision respected |
| U-06 | Unit | Resource reservation, cast interruption, retry | No double spend, negative cost or instant cooldown bypass |
| U-07 | Unit | Guild rank H–SSS and subgrade comparator | Correct order, no promotion for XP alone |
| U-08 | Unit | Quest state graph | Illegal jumps fail; expiry/abort distinct |
| U-09 | Unit | Reward eligibility (damage/heal/defense/interaction) | No last-hit monopoly; idempotent evidence |
| U-10 | Unit | Skill/character/race compatibility | No unauthorized class/skill/race access |
| I-01 | DB | Accept quest twice concurrently | One accepted progress record |
| I-02 | DB | Proof issue repeated / forged | One verified proof; forged rejected |
| I-03 | DB | Concurrent hand-in or network retry | Exactly one reward/XP/item ledger event |
| I-04 | DB | Transaction crash/failure and rollback | All-or-nothing quest reward; safe retry |
| I-05 | DB | Inventory owner mismatch | Not visible, transferable or equipable by attacker |
| I-06 | DB | Reconnect after partial/complete quest | Correct persisted objectives and item |
| S-01 | Room | Two real clients join same small world | See remote movement/animation and enemy state |
| S-02 | Room | Client sends forged damage/XP/rank/teleport | Rejected/no persistent effect, logged appropriately |
| S-03 | Room | Safe town attack and critical NPC hit | No unauthorized damage or quest blockade |
| S-04 | Room | Enemy warning, attack/guard/dodge | Readable feedback and coherent shared result |
| S-05 | Room | Room disconnect/timeout/rejoin | No ghost actor, duplicate reward or permanent stuck state |
| S-06 | Room | Third character attempts private story join (if included) | Rejected unless explicitly invited and eligible |
| E-01 | Browser | New player accepts, travels, defeats, investigates, hand-in | Full first quest complete without privileged commands |
| E-02 | Browser | Two characters earn eligible progress separately | Separate reward once each, no stolen completion |
| E-03 | Browser | Restart/tab close before/after proof and reward | Correct resume; no XP/item duplication |
| E-04 | Browser | Tutorial skip, HUD and journal navigation | Usable and recoverable without forced lengthy tutorial |
| E-05 | Browser | Inventory/reward screen and errors | Clear available items, count, loading and failures |
| E-06 | Browser | Quest abandonment/retry/death | Clear policy, no undisclosed permanent loss |
| P-01 | Performance | Named desktop, town+forest+enemy+2 players | Target 60fps (p95 <= 16.7ms) on reference; 30fps fallback on lower device, only if measured |
| P-02 | Performance | Cold load critical assets on named bandwidth | Proposed compressed 20 MB ceiling; record actual bytes and load time |
| P-03 | Performance | Simulated 100–150ms RTT plus jitter/loss | No reward divergence; acceptable movement/attack feedback per playtest |
| P-04 | Performance | 2 real users then 10/20 load | Room simulation frame time, bandwidth, CPU/memory, error rate captured |
| A-01 | Accessibility | Keyboard navigation, contrast, scale, reduced motion | Menus usable; no reliance on color alone for enemy/objective |
| A-02 | Accessibility | Audio cues not sole information | Warning/proof also visible through text/shape |
| L-01 | Legal/creative | All candidate models, textures, symbols, dialogue | License proof recorded; no depicted gods/divine characters, religiously identified buildings/symbols or unlicensed exact anime character/real-person likeness |
| O-01 | Operations | Deploy, reboot, migrate and restore staged DB | Documented safe restore, sessions recover or fail with honest message |
| O-02 | Operations | Asset/provider outage, server disconnect | Useful error, no unbounded retry or data corruption |

IDs are proposed inventory, not tickets or test files. Precise formulas and quality thresholds remain provisional. Do not remove tests without noting changed scope.

New visual feasibility check (NOT RUN): compare an original humanlike face preset and anime-influenced preset on the same permitted humanoid rig or explicitly defer full facial customization beyond slice; visually confirm armor/animation fit, consistent camera and material style. Do not mistake a free low-poly placeholder for target visual approval. 0 PLN initial spending limit requires all test assets and tools to be free/authorized.

**Future commerce/cosmetic acceptance (NOT RUN; excluded from first slice):** licensed anime appearance selection does not change underlying Knight ability effects, cooldowns, HP/MP/SP, stats, class, level, quest flags, guild rank or item ownership; purchase/grant idempotent and server-verified; unowned skin rejected; cross-region licenses/compatibility enforced; licensed skin reverts without progress loss after unequip or contract-compliant entitlement change. Use non-infringing original placeholder skins for early cosmetic separation tests if needed, never unlicensed existing-anime assets.

## 3. Test environments and datasets
- Unit rules use fixed fixtures: Knight HP 100/SP 100, physical power 20/armor 20; enemy HP 60/armor 10/raw attack 18, as described in COMBAT_SYSTEM. No RNG in reference.
- Integration DB uses isolated ephemeral/test PostgreSQL and migrations; never production account. Two fixtures own separate characters and quest states; one completed and one partially completed case, one unauthorized account and stale session.
- Browser end-to-end requires desktop Chrome/Edge/Firefox versions captured; Safari separate gate before compatibility claim. Windows baseline likely but reference hardware recorded (i5-1135G7/Iris Xe/16 GB/Windows 11 x64); browser+GPU/driver, resolution, device scaling, WebGL mode, build hash and date recorded.
- Network tests simulate fixed delays and jitter; log measured RTT, reconciliation corrections and interaction failures. Colyseus playground can help room troubleshooting but does not establish product correctness alone.
- Small/medium device profiles require actual observed GPU/CPU/RAM. Measure on named reference hardware; no FPS evidence yet.
- Test data seeding must be authorized and disabled on public deployment. Re-run migrations/restore on a disposable DB.

## 4. Gameplay metrics and playtest plan
Record time to first move, first quest acceptance, forest arrival, first successful hit/block/dodge, first proof, hand-in, full completion, error count and points of confusion. Candidate first adventure target 10–15 minutes; not a pass/fail until first participant tests. Test with first-time and experienced players; if users fail to find guild or understand proof, redesign prompts or signage before adding more content. Enemy target 10–20s encounter is an initial hypothesis only; balance around readability and agency, not fixed stopwatch.
Ask whether class distinction is obvious, camera movement causes nausea, any tooltips are overloaded, quest rewards feel meaningful, movement feels responsive at latency and mandatory steps are too long. Review class-specific tutorial length with real users; optional skip/replay available.

## 5. Security, concurrency and recovery cases
Try legitimate but invalid client actions: stale session, wrong character, wrong room, forged NPC proximity/quest proof, reused request ID, overlarge payload, repeated click, replayed equip, invalid cooldown/cost, duplicate boss event and teleport into forbidden area; server refuses without corrupting data. Do **not** rely on frontend validation. Concurrent connection ownership must be unambiguous. Race-safe uniqueness constraints guard reward ledger, inventory/currency and guild rank changes. Private story roster gating separate from clan and squad membership. Safe NPCs cannot be deleted by player attacks. Do not publish sensitive user data or secrets in logs. No public PvP, trade, clan bank or chat in slice; test those only before their eventual respective release.

## 6. Asset and performance measurements
Track GLB import failures, animation clip consistency, feet sliding, weapon socket, texture errors, scene triangle/draw call, GPU memory where accessible, frame-time p50/p95/p99, compressed download bytes, cold-start and warm-start, WebSocket throughput, network packets, server tick time and DB latency. Record exactly what was measured and on which asset build. No mandatory high fidelity that forces unplayable browser performance. Browser WebGL2 baseline, WebGPU optional; report fallback quality. License and religious-symbol review independently of performance.

## 7. Definition of done and release gates
For a feature: testable acceptance criteria, reviewer/design rationale, approved assets/license provenance, deterministic rules where applicable, typecheck/lint/tests run and reported, error states, manual screenshots/video for visual changes, no secrets and regression tests on affected systems. One file added or a green unit test alone does **not** mean feature complete.
G0 is **pre-code permission**: Director accepts core loop, combat/controls/camera, minimal assets/legal fit, budget, TDD, test plan and vertical-slice scope. It does not imply tests passed.
Web+Windows later milestone exit also requires WP-02/03/04/06/09/10/11/13 and security parity; do not announce two-platform game merely because one codebase compiles. Desktop public distribution and signed updater are separate future gates.
Vertical slice exit: E-01/02/03, critical security tests, two real clients and persistent rewards all pass; actual perf/accessibility/license evidence recorded; no critical bugs. Staged deployment and restore check before exposing any external testers. Additional M6 dragon work only after that baseline and asset proof.

## 8. Reporting template
Test ID, commit/build hash, environment, test data version, preconditions, action, expected, actual, status (PASS/FAIL/BLOCKED/NOT RUN), error or log link, screenshot/video if relevant, owner/retest date. All tests are presently **NOT RUN**.

## 9. Added acceptance cases — approved input lifecycle (all NOT RUN)
| ID | Case | Expected |
|---|---|---|
| SK-01 | Select/prepare/ready/execute | No spend until committed release, exactly one skill per click; zero activation supported |
| SK-02 | Early click / cancellation / menu focus loss | No queued cast, fallback attack or spend before release; clear ready state |
| SK-03 | Zero/nonzero independent cooldown and activation | Recovery/action rate respected even at zero cooldown |
| SK-04 | Change slot, reconnect, restart | Cooldown retained by character+skill; preparation cleared; loadout retained |
| SK-05 | Invalid target/cost/ownership or combat loadout edit | Rejected, clear feedback, no unintended action |
| SK-06 | Two clients observe skill state and release | Authoritative timing, one resource debit and shared result |
| MV-01 | Jump, sprint, dodge, collision, input blur | Grounded launch/landing, capped speed/stamina, no penetration/stuck input |
| MV-02 | Deferred crouch/prone/climb | Clearance, eligible surfaces, legal transitions before expansion release |
| INV-01 | Full inventory, retry/reconnect | Explicit pending reward, no item or XP loss/duplication; quest evidence separate |
| AS-01 | Third-party asset import checkpoint | Rights/provenance, checksum, rig/clips, iconography, import evidence before use; primitive geometry until cleared |
