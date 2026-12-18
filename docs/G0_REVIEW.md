# Elsewrought — Consolidated G0 Director Review

Version 0.4.0-draft | 2026-12-18 | **Partially decided — G0 NOT approved**
[Web+Windows ADR](decisions/ADR-0001-WEB-WINDOWS.md) · [Platform](PLATFORM_ARCHITECTURE.md) · [Character Styles & Monetization](CHARACTER_STYLES_MONETIZATION.md) · [Character Art Pipeline](CHARACTER_ART_PIPELINE.md) · [Master Plan](../PLAN.md) · [First Adventure](FIRST_ADVENTURE.md) · [Combat](COMBAT_SYSTEM.md) · [Art Direction](ART_DIRECTION.md) · [TDD](TDD.md) · [Test Plan](TEST_PLAN.md) · [Backlog](VERTICAL_SLICE_BACKLOG.md)

## 1. Purpose
This is **one review package**, not repeated questionnaires. The Director already provided rich long-term creative requirements; delegated systems have been expanded into documentation. The only necessary questions before writing game code concern **first-playable creative priorities, technical constraints and spend**. Director can approve a consolidated proposed default or request edits; silence, “continue” or a previous general design direction is **not** automatic G0 sign-off.

**New Director clarification (2026-12-18):** the eventual creator has both **Semi-Realistic and Anime** character appearance styles; players can create originals in either, and may purchase real existing anime characters in the Anime section **only after official commercial licensing**. The future game may offer other optional purchases; none belong in the 0 PLN first prototype. **Director subsequently selected appearance-only purchases:** any officially licensed anime character uses the selected Elsewrought character's normal class, skills, progression and stats; it is not a new character class/skill line or paid combat advantage. Style-switch timing remains open. Licensed character type is now **resolved: appearance preset only, not a unique gameplay identity**. No copyright assets or payment tools authorized.

**Platform decision 2026-12-18 (confirmed):** launch targets are a **Web Browser game and an installable Windows PC application**, both using the same game client code and online authoritative servers, characters and persistent progression. Browser experience first; Tauri v2 as **candidate** Windows shell tested after working browser scene. macOS/Linux/mobile not approved; 0 PLN initial spend; GitHub privacy unchanged. The platform decision does **not** close G0 or authorize Windows public distribution. Technical detail: [Platform Architecture](PLATFORM_ARCHITECTURE.md), [Wave 1](IMPLEMENTATION_WAVE_1.md) and [Cross-platform QA](CROSS_PLATFORM_QA.md).

## 2. Proposed slice for sign-off
- Director approved: **Knight first**, initial **elevated rotatable third-person** camera, eventual first/third-person switching, and **semi-realistic stylized 3D fantasy with anime-influenced and natural human-looking character appearances**. Cursor-ground aiming and camera-control keybindings remain proposals to test; not yet approved.
- Visual target is more realistic in facial/body anatomy and materials than the original low-poly draft. Free low-poly models may serve as **temporary mechanics placeholders**, never automatically define the final game aesthetic. See [Character Art Pipeline](CHARACTER_ART_PIPELINE.md).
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
| B. First class and camera | Knight first; elevated third-person initially; first/third switch later. Cursor-ground aim and middle-mouse orbit are still proposed controls | **Class and view approved; exact control/aim feel pending** |
| C. First visual look | **Semi-realistic stylized 3D, anime-influenced and natural humanlike faces**; one coherent humanoid rig and preview needed. Free packs may be placeholders | **Art direction approved; actual look/sample/rig pending** |
| D. Budget and tools | **0 PLN initial development spend**; free permitted tools/assets and local testing; no purchases or paid hosting until separately authorized | **Initial budget approved; eventual recurring hosting undecided** |
| E. Reference hardware/audience | Need development PC CPU/GPU/RAM and intended first browser/device profile; desktop/English-first proposed, no final age rating | **Pending** |
| F. Technical & test scope | Single Node/Colyseus authoritative room, Babylon+React+Postgres, two-client/transaction tests and measurable performance targets | **Pending** |
| G. Repository governance | Director **prefers private**; repo remains **PUBLIC** until the Director explicitly authorizes a visibility change. Ownership and license policy open | **Preference recorded; visibility change NOT authorized** |
| H. Product platforms | Web Browser + installable Windows app with same world/server/account, web implementation first; Tauri wrapper proposal | **Windows+Web approved**, actual installer and WebView2 compatibility not verified |

The owner need not determine every spell, class branch, dragon species, rank subgrade, dungeon depth or lore noun now. Director selected appearance direction but has **not** authorized the inclusion of any recognizable copyrighted anime character or identifiable real-person likeness without appropriate rights. Original anime-inspired avatars are the base plan. A single “approve A–G with changes ...” can convey direction after reading relevant summaries, but never invent unspoken budget/hardware figures.

## 4. What can continue without approval
Documentation and technical research, asset-license screening and acceptance planning. We may prepare code-free scene layouts, test fixtures and structured content schemas. **No game code or paid services, asset purchase, repo visibility change or production launch** until necessary approvals and checks. Asset import proof may require limited throwaway test code at G0: if Director wants strict no-code gate, conduct only file/format inspection until G0 and then create executable prototype immediately after approval.

## 5. Risk register requiring explicit review
- Art bottleneck: compatible semi-realistic/anime-capable humanoid, Knight attack/guard, enemy and dragon cannot be assumed from free license pages. Full customization and camera switching multiply rig/animation needs. The initial free low-poly character pack is a placeholder candidate, not an accepted visual target.
- Scope explosion: cities, dungeons, clans, economy, evolutions, dragons and multiplayer can stall project if all considered launch minimum.
- Controls conflict: RMB guard and camera rotation compete; middle-drag orbit may feel awkward and must be playtested.
- Combat/network latency: fast dodge windows must feel fair under real ping; measure, not promise.
- Browser performance: large towns and animated NPCs need instancing/LOD and streaming budgets tested on named hardware.
- Security and persistence: server-authoritative quest rewards and account ownership mandatory; cheating cannot be solved solely with UI.
- Creative boundary: assets must not contain depicted deities or religiously identified symbols/buildings; supernatural fantasy stays.
- Public GitHub: preference for privacy has been recorded but visibility was **not changed**; unpublished plot and secrets must stay out of public commits, including git history.
- Third-party fictional/real characters: anime characters may carry copyright/trademark/design protection and fan 3D models may be unauthorized; real-person likeness/photo/voice require separate rights and privacy review. No such content in the first playable.

## 6. Director decisions actually received on 2026-12-18

Confirmed by Director: Knight first; elevated third-person first with later camera switching; semi-realistic stylized 3D with anime-influenced customization and natural-looking human avatars; 0 PLN initially; **private repository preferred but do not change visibility without explicit separate authorization**. Hardware specifications not provided. The Director now confirms conditional purchasable existing-anime characters and optional future purchases, but **no specific franchise license exists or is authorized**, and a player purchase is not a rights grant to the studio. Both visual style routes and original creation are confirmed; exact style-switch UX is still proposed. **Crossover gameplay scope is now confirmed: cosmetic playable appearance on existing normal class/skills, no paid special abilities.** First quest route, exact targeting controls, actual visual sample/asset compatibility and TDD/test acceptance remain outstanding. G0 **not cleared**. A separate 2026-12-18 Director decision approved Windows + Web shared distribution and local-first Tauri evaluation but did not change outstanding G0 permission for coding. Implementation tracked in [GitHub Issue #1](https://github.com/EIAS79/E-L-S-E-W-R-O-U-G-H-T/issues/1) and ten [issues](https://github.com/EIAS79/E-L-S-E-W-R-O-U-G-H-T/issues).

## 7. Decision record and handoff
Record approval date, explicit Director words, changes, affected docs, decision register ID, named asset pack and required tests in PLAN; review G0 checkbox only when all required items are resolved. Future design variations need not trigger another questionnaire unless they materially alter approved creative direction. Next action after G0: implement ENG-01/02/03 and test legal asset imports before claiming M2/M3 progress.


## 8. Consolidated closure proposal — 2026-12-18 (awaiting Director)
Technical and asset preflight in [TDD](TDD.md) and [Asset Register](ASSET_REGISTER.md); no code, asset import or tests performed.
1. Supply reference Windows CPU, GPU, RAM, Windows version; desktop Chrome/Edge first, Firefox compatibility tested, English first proposed.
2. Approve Brackenford → guild → Mossveil → Mossfang → anomaly proof → guild reward/reconnect, provisional names, 10–15 minute target hypothesis; dragon encounter OR companion optional after core passes.
3. Approve initial cursor-ground aim, camera-relative WASD, LMB attack, RMB hold guard, middle-mouse drag orbit (Alt + LMB accessible alternative, suppress attack during orbit), wheel zoom, Space dodge, 1 Guarded Strike, E interact. Release held actions on focus loss; test before declaring feel accepted. Binding/tuning changes after playtest permitted within approved perspective.
4. Approve low-poly engineering-only placeholder shortlist A-010/A-013, rights-screened enemy A-006, graybox town; do not approve final look by implication. Record exact file/rights/rig evidence before importing third-party assets. If pre-code file inspection cannot resolve rig compatibility, explicitly approve narrow post-G0 import-validation checkpoint (use original primitive geometry until cleared); do not silently waive asset validation.
5. Approve the local-only TDD/TEST_PLAN and first wave, including two distinct local test accounts, authoritative combat, atomic rewards, reconnect/restart tests, WebGL2 performance targets as hypotheses and Windows parity later. Proposed runtime choices remain conditional on clean W1 verification.
No need to reapprove existing platform/class/art direction/budget or make a visibility decision. Formal G0 remains open until Director responses and required evidence are recorded. No permission inferred from this proposal.

## 9. Director amendment — 2026-12-18
Director requests Windows 10+ and jump, dodge, crouch, prone/crawl and climb. Windows 10/11 are intended targets, not verified compatibility. This supersedes Space=dodge in earlier proposals: proposed defaults Space jump, Left Ctrl dodge, Shift sprint, C crouch, Z prone/crawl, F climb/mantle, E interact; retain other controls. Bindings provisional and remappable. Server owns movement, collision, posture transitions, stamina and climb eligibility. Recommend jump/dodge in first playable; sprint/crouch/prone/climb staged after baseline unless Director explicitly expands slice. Use designated climb surfaces initially. Test clearance before standing, landing, transitions, animation synchronization and Web/Windows parity. All four approval groups submitted Pending; hardware unknown. G0 remains open; no implementation authorized by this amendment alone.

## 10. Director amendment — inventory and skill selection
Director requests inventory and skill assignment interface, numbered skill selection and separate activation (example I). Proposed five configurable slots 1–5 (Director mentioned both 1–4 and 1–5; count pending confirmation), I activates selected skill, B inventory, K skill management, Tab character interface. Selection alone does not cast or consume resources. Retain normal attack/guard. Bindings provisional and remappable. Persist inventory and equipped loadout server-side; validate ownership, unlocks, class eligibility, cooldown, resource cost and activation state on server. First slice recommendation: minimal persistent inventory, one functional skill and selection/activation path; expand loadout and item management afterward. Illustrative UI skills, capacity and currency are not approved content. G0 approvals remain pending; no code authorization inferred.
