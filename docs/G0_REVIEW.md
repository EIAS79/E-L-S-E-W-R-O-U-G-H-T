# Elsewrought — Consolidated G0 Director Review

Version 0.1.0-draft | 2026-12-17 | **Awaiting review — not approved**
[Master Plan](../PLAN.md) · [First Adventure](FIRST_ADVENTURE.md) · [Combat](COMBAT_SYSTEM.md) · [Art Direction](ART_DIRECTION.md) · [TDD](TDD.md) · [Test Plan](TEST_PLAN.md) · [Backlog](VERTICAL_SLICE_BACKLOG.md)

## 1. Purpose
This is **one review package**, not repeated questionnaires. The Director already provided rich long-term creative requirements; delegated systems have been expanded into documentation. The only necessary questions before writing game code concern **first-playable creative priorities, technical constraints and spend**. Director can approve a consolidated proposed default or request edits; silence, “continue” or a previous general design direction is **not** automatic G0 sign-off.

## 2. Proposed slice for sign-off
- Browser-first desktop, serious stylized 3D fantasy with cohesive low-poly models, elevated third-person orbit and cursor-ground aiming. Full first-person/third-person switching later.
- First playable class **Knight** with one basic sword strike, one Guarded Strike skill and guard or dodge defensive action; full eight-class roster remains long-term.
- Working locations **Brackenford** town and **Mossveil Wood** forest; one guild NPC, one enemy and one introductory quest “A Disturbance on the Old Road.” Story names still provisional.
- Two real players cooperate, share enemy state, receive independently verified quest proof, hand in once, earn XP and item, reconnect with state saved.
- One rig/initial preset, minimal level/inventory/HUD. Optional one dragon encounter **OR** companion after critical loop works and license confirmed; no dragon required in first quest.
- No multi-floor dungeon, clan management, complex crafting/trading, PvP, public chat, open world continent, all eight classes, polished character creator or mobile app in first playable.
- No gods/divine characters or buildings/symbols representing an actual religion. Life/death magic, spirits, summoning, Necromancer, Death Knight, reincarnation, paladins and other fantasy are allowed.

## 3. Director approvals requested when ready
| Item | Proposed default | Status |
|---|---|---|
| A. Core journey | Town -> guild contract -> forest encounter -> investigate proof -> hand-in -> reward/reconnect | **Pending** |
| B. First class and camera | Knight, elevated third-person cursor-ground aim, mouse orbit on middle drag; one later camera-switch milestone | **Pending** |
| C. First visual look | Serious stylized low-poly 3D; coherent Quaternius primary asset candidate, no religious imagery; one preview sample required | **Pending** |
| D. Budget and tools | Prefer free/CC0 assets until proof; no purchase without explicit consent; need ceiling for server/DB/asset spend | **Pending** |
| E. Reference hardware/audience | Need development PC CPU/GPU/RAM and intended first browser/device profile; desktop/English-first proposed, no final age rating | **Pending** |
| F. Technical & test scope | Single Node/Colyseus authoritative room, Babylon+React+Postgres, two-client/transaction tests and measurable performance targets | **Pending** |
| G. Repository governance | Repository **public**; needs explicit review of whether to make private and ownership/license policy. No automatic change | **Pending** |

The owner need not determine every spell, class branch, dragon species, rank subgrade, dungeon depth or lore noun now. A single “approve A–G with changes ...” can convey direction after reading relevant summaries, but never invent unspoken budget/hardware figures.

## 4. What can continue without approval
Documentation and technical research, asset-license screening and acceptance planning. We may prepare code-free scene layouts, test fixtures and structured content schemas. **No game code or paid services, asset purchase, repo visibility change or production launch** until necessary approvals and checks. Asset import proof may require limited throwaway test code at G0: if Director wants strict no-code gate, conduct only file/format inspection until G0 and then create executable prototype immediately after approval.

## 5. Risk register requiring explicit review
- Art bottleneck: compatible knight, rig, attack/guard, enemy and dragon cannot be assumed from license pages. Full customization and camera switching multiply animation needs.
- Scope explosion: cities, dungeons, clans, economy, evolutions, dragons and multiplayer can stall project if all considered launch minimum.
- Controls conflict: RMB guard and camera rotation compete; middle-drag orbit may feel awkward and must be playtested.
- Combat/network latency: fast dodge windows must feel fair under real ping; measure, not promise.
- Browser performance: large towns and animated NPCs need instancing/LOD and streaming budgets tested on named hardware.
- Security and persistence: server-authoritative quest rewards and account ownership mandatory; cheating cannot be solved solely with UI.
- Creative boundary: assets must not contain depicted deities or religiously identified symbols/buildings; supernatural fantasy stays.
- Public GitHub: unpublished plot and secrets not safe in public documentation, including git history.

## 6. Decision record and handoff
Record approval date, explicit Director words, changes, affected docs, decision register ID, named asset pack and required tests in PLAN; review G0 checkbox only when all required items are resolved. Future design variations need not trigger another questionnaire unless they materially alter approved creative direction. Next action after G0: implement ENG-01/02/03 and test legal asset imports before claiming M2/M3 progress.
