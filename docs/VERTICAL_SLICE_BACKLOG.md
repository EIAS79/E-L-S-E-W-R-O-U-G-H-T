# Elsewrought — Actionable Vertical Slice Backlog

Version 0.2.0-draft | 2026-12-18 | Planning only — tickets not yet implemented
[Platform Architecture](PLATFORM_ARCHITECTURE.md) · [Wave 1](IMPLEMENTATION_WAVE_1.md) · [Cross-platform QA](CROSS_PLATFORM_QA.md) · [Character Styles & Monetization](CHARACTER_STYLES_MONETIZATION.md) · [Master plan](../PLAN.md) · [First Adventure](FIRST_ADVENTURE.md) · [Art](ART_DIRECTION.md) · [TDD](TDD.md) · [Test Plan](TEST_PLAN.md)

## 0. Gates, priority and dependency
**G0 blocks all game-code tickets.** Director reviews a consolidated brief: Knight first kit, camera/aim, first quest, art sample, budget, supported devices, TDD, test plan. Draft documents exist; this is **not** approval. Blocking infrastructure: one tested legal character+environment+enemy model set and a named reference PC. No need to finalize world encyclopedia, clans, economy, breeding or all dungeon floors first.
Priority P0 = gate-critical, P1 = first playable, P2 = optional polish/post-slice. Estimates deliberately omitted until assets, hardware and team availability known; false precision would be misleading. A developer/AI-generated patch must be reviewed/tested, not assumed complete.

## 1. G0 / pre-code activities
| ID | P | Task | Acceptance |
|---|---|---|---|
| PRE-01 | P0 | Director consolidated visual/gameplay approval | **Knight and initial elevated third-person approved**; original semi-real/anime target selected; exact quest, aim controls and first visual sample still pending |
| PRE-02 | P0 | Budget and hardware baseline | **0 PLN initial spend approved**; CPU/GPU/RAM, target browsers/device still missing; no paid services or assets |
| PRE-03 | P0 | Asset/rig license and import evaluation plan | Semi-real/anime compatible rig or declared mechanical placeholder identified; legal rights and face/animation feasibility checked; no copied anime characters |
| PRE-04 | P0 | Approve TDD and TEST_PLAN | Security/DB/server responsibilities and minimum acceptance agreed |
| PRE-05 | P0 | Repo governance | **Private preference recorded**; repo stays public without explicit separate authorization; IP ownership and workflow policy still pending |

## 2. After G0 — implementation order
| ID | P | Milestone | Work item | Exit acceptance |
|---|---|---|---|---|
| ENG-01 | P1 | M1 Foundation | Workspace, TypeScript build, lint/typecheck/unit, basic CI | Clean fresh install and build; tests reported |
| ENG-02 | P1 | M1 Foundation | Protocol schemas and server-authoritative room skeleton | Two authenticated test clients connect; invalid command rejected |
| ENG-03 | P1 | M1 Foundation | PostgreSQL schema/migrations/secure test identity | Isolated test DB migration & rollback/restore strategy; owner checks |
| ENG-04 | P1 | M2 Visual | Babylon scene, camera, approved humanoid + environment module | Character moves and camera aims; loaded model rights tracked |
| ENG-05 | P1 | M2 Visual | Town safe zone + forest test layout and guild NPC interactable | Bounded scene, protected NPC, clear path, usable interaction |
| ENG-06 | P1 | M3 Multiplayer | Movement inputs, remote interpolation, reconnection | Two real clients move together without ghost actors |
| ENG-07 | P1 | M4 Combat | Knight basic attack, Guarded Strike, defense, SP and hit validation | U-01..U-06, S-02/S-04 targeted tests, readable enemy damage |
| ENG-08 | P1 | M4 Combat | One creature enemy AI/animation | Detect/pursue/telegraph/attack/leash, no safe-town damage |
| ENG-09 | P1 | M5 Quest | Accept/track/proof/turn-in server model, reward ledger transaction | I-01..I-06 incl. concurrent and forged proof cases |
| ENG-10 | P1 | M5 Quest | First Adventure HUD/journal/dialogue/inventory/status | New player completes whole flow without developer console |
| ENG-11 | P1 | M5 Persistence | Character XP/item/quest checkpoint save and reconnect | E-01..E-03 on two real clients; no duplicate reward |
| ENG-12 | P1 | M5 QA | Browser perf, security, accessibility, deployment/staging restore | Measured P/A/O tests, no critical loss/authorization defect |
| ENG-13 | P2 | M6 Creature | One approved animated dragon encounter **OR** simple companion | Rights/rig/performance confirmed, only after M5 stable |
| ENG-14 | P2 | M6 Expansion | Optional one-floor private dungeon or second class | Only if first quest solid and separately scoped/tested |
| ENG-15 | P2 | M7 Alpha prep | Report/mute and player safety, operational monitoring | Required before opening public chat/PvP or broader testing |
| ENG-16 | P1 | Windows local packaging | Tauri v2 shared-client Windows installer after stable Babylon web scene | Local installed app launches, camera/input/WebView2 tested on named Windows PC; [Issue #8](https://github.com/EIAS79/E-L-S-E-W-R-O-U-G-H-T/issues/8) |
| ENG-17 | P1 | Web+Windows cross-play QA | One Browser and one installed Windows client finish first quest; same account switches platforms | [Cross-platform QA](CROSS_PLATFORM_QA.md) core WP checks PASS with logs; [Issue #9](https://github.com/EIAS79/E-L-S-E-W-R-O-U-G-H-T/issues/9) |

Any ticket blocked by missing art should use a temporary explicitly permitted **mechanical placeholder** and record asset provenance. A low-poly placeholder does not satisfy the Director's final semi-realistic/anime visual direction. No anime character replica, face-photo import or paid assets in first slice; see [Character Art Pipeline](CHARACTER_ART_PIPELINE.md). Do not mark visual acceptance complete without an approved coherent rig/look. No backlog ticket implies immediate permission to code, spend money or expose the project publicly.

## 3. Dependencies and staged vertical path
**New dual-target dependency:** ENG-16 depends on ENG-01/ENG-04's stable web scene; can be smoke-tested before full quest. ENG-17 depends on ENG-16 plus ENG-09/10/11 persistence and room combat. The [10 GitHub issues](https://github.com/EIAS79/E-L-S-E-W-R-O-U-G-H-T/issues) track work; all implementation issues remain blocked until G0. Future signing, Windows public update service, and macOS/Linux/mobile are not first-slice requirements.
PRE-01..05 -> G0. ENG-01/02/03 set development foundation; ENG-04/05 depend on approved asset sample and ENG-01; ENG-06 depends on ENG-02/04; ENG-07/08 depend on ENG-06 plus combat baseline; ENG-09 depends on ENG-03/06; ENG-10 depends on ENG-05/07/09; ENG-11 depends on ENG-03/09; ENG-12 after critical path; ENG-13/14/15 deferred. Parallelizable after G0: artist/license verification, pure rule tests, UI shell and server DB schemas, provided integration contracts match.

## 4. Excluded and long-term backlog

Director confirmed two appearance styles (Semi-Realistic and Anime), original avatar creator options in both, and conditional **officially licensed purchased anime characters** plus other optional future sales. Store, payment processor, proprietary anime assets, license negotiations, commercial character entitlements and full appearance switch are **not in the 0 PLN first playable**. See [Character Styles & Monetization](CHARACTER_STYLES_MONETIZATION.md).
- Eight complete classes, every class/racial ascension, five full characters per account, advanced creator voices/scars, mastery encyclopedia.
- All cities/empires as playable scenes, NPC population simulation, blacksmith economy, crafting/upgrades, clan administration, H–SSS full ranking trials.
- Multi-floor dungeons, procedural endless worlds, mass PvP/PK, raids, guild/clan wars, auction/trading, dragon breeding, mounts/flying.
- Full first-person camera and mobile controls, cinematic origin stories, universal AI NPC chat, multilingual launch.
These are **not canceled**; they are future systems requiring specific milestones and tests. The project fails if everything is treated as a first-playable prerequisite.

## 5. Review and progress tracking
Ten GitHub issues [#1–#10](https://github.com/EIAS79/E-L-S-E-W-R-O-U-G-H-T/issues) were created on 2026-12-18 with blockers and acceptance criteria; no implementation work is marked done. Use GitHub issues labeled design/art/gameplay/network/persistence/UI/security/test/docs after governance approval; link acceptance IDs in PRs. Each issue records owner, scope, linked spec, dependency, proof, status and actual test result. Avoid auto-marking checkboxes on spec completion as implementation completion. At each milestone produce a working demo and failure list before accepting additional scope.
