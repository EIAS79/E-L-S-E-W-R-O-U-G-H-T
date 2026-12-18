# Elsewrought — Master Development Plan

**Version:** 0.6.0-draft | **Date:** 2026-12-18 | **Status:** Pre-production (no game code)

**Working tagline:** Another world. Another you.

This is the controlling roadmap, not a finished game design document (GDD). Proposed decisions remain reversible until the Game Director approves them. Do not mark an implementation complete without test evidence.

## 1. Vision and responsibility

Elsewrought is a browser-first, persistent multiplayer fantasy adventure RPG inspired by anime and Isekai storytelling. Players explore interconnected regions, develop classes and abilities, accept guild quests, form parties, encounter monsters, and eventually bond with dragons. The desired experience is a living fantasy world with meaningful progression and cooperative adventures, not a static collection of menus.

- **Game Director (project owner):** creative direction, lore, mechanic approvals, priorities, asset budget, playtesting and release decisions.
- **AI development assistant:** research, specifications, architecture, implementation, tests, debugging and documentation when invoked with appropriate tools and repository access. No autonomous development between sessions is assumed.
- **Constraints:** no dedicated artist currently; **Director selected an initial 0 PLN spending budget**; reference profile recorded (i5-1135G7/Iris Xe/16 GB/Windows 11 x64); available hours remain unknown. Browser is the primary target; assets must be original or legally permitted, and recognizable anime characters / identifiable human likenesses need separate rights and privacy review.
- **Not a launch promise:** a massively multiplayer world, simultaneous thousands of users, final art and a commercial release are not guaranteed. Prove a small multiplayer game first.

### Design pillars (proposed)

1. Adventure and discovery: exploration offers meaningful decisions and rewards.
2. Identity and mastery: class choices change actual play, not just numerical stats.
3. Cooperative play: parties benefit from complementary abilities without making solo play impossible.
4. Creature bonds: dragons should eventually influence play rather than exist only as decorative collectibles.
5. Accessible immersion: coherent stylized graphics, responsive controls and reliable browser performance.

### Proposed core loop

Town/guild → select adventure → explore zone → fight or solve encounter → collect rewards → improve character → return to guild or explore further. The Director must approve this loop and the combat model before implementation.

The Director's expanded long-term vision is documented in [GDD](docs/GDD.md) and [GAME_SYSTEMS](docs/GAME_SYSTEMS.md): dimensional worlds, celestial onboarding and class selection, action combat, six-player squads, private story instances, proof-based guild ranks, dragons and legal/illegal PvP. These requirements do not expand the vertical slice automatically.

## 2. Decisions register

| ID | Topic | Current direction | State |
|---|---|---|---|
| D-001 | Title | Elsewrought; repo `EIAS79/E-L-S-E-W-R-O-U-G-H-T` | Selected; trademark/store/domain review pending |
| D-002 | Platform | **Playable Web Browser + installable Windows PC application** using a shared gameplay/client and online backend; web implementation first, desktop packaging once stable | **Director approved 2026-12-18**; macOS/Linux not committed |
| D-003 | Art | **Director selected semi-realistic stylized 3D**, anime-influenced and natural humanlooking characters with shared compatible rig; [Character Art Pipeline](docs/CHARACTER_ART_PIPELINE.md) | Style intent confirmed 2026-12-18; actual preview/rig/asset quality still pending |
| D-004 | Technology | TypeScript, React/Vite, Babylon.js, Colyseus, PostgreSQL; **Tauri v2 + WebView2 as first Windows wrapper candidate** ([Platform Architecture](docs/PLATFORM_ARCHITECTURE.md)) | Candidate implementation, validate versions and rendering on Windows |
| D-005 | World topology | Central world connected to numerous dimensions, shared zones, private solo/invited-squad story instances | Director approved; geography/details open |
| D-006 | Combat | Real-time action, aim, attack, dodge, defense, casting and cooldowns; **Knight confirmed as first class**; [Combat system](docs/COMBAT_SYSTEM.md) | First class approved 2026-12-18; exact abilities/timing/input tests open |
| D-007 | Controls | **Elevated rotatable third-person first; first/third-person switching later** | Initial perspective approved 2026-12-18; aiming and camera keybind tests open |
| D-008 | Classes | Eight foundational classes with branching class evolution and advanced skills; [Class Ascension](docs/CLASS_ASCENSION.md) | Director direction; slice subset, branches and balance open |
| D-018 | Character progression | Earn and distribute attribute points; evolution linked to level, guild rank, skills, attributes and resource capacity; [Character Progression](docs/CHARACTER_PROGRESSION.md) | Director direction; stat roster, formulas and thresholds open |
| D-009 | Dragons | Rare mythic quests, tameable young companions, support and combat; one encounter OR companion in slice | Director direction; first creature open |
| D-010 | Devices | Windows PC installed app + desktop web browsers first; mobile/macOS/Linux later only if approved | Windows + Web selected; exact OS/hardware and browser support must be tested |
| D-011 | Business model | **Director wants optional purchases in the future game**, including **officially licensed anime characters when feasible**; no monetization in first slice; [Character Styles & Monetization](docs/CHARACTER_STYLES_MONETIZATION.md) | Direction approved 2026-12-18; business model, rights, prices and store rules open |
| D-012 | Repository | EIAS79; main branch; documentation first; **private preferred by Director** | As of 2026-12-18 repository remains PUBLIC; owner expressly withheld authorization for visibility change |
| D-013 | Budget | **0 PLN initial development spend** | Director approved 2026-12-18; free legal assets/local test only; future hosting spending separate approval |
| D-014 | Audience | Age rating, regions, languages and accessibility | Open |
| D-015 | Squad | Six members maximum; coordination roles | Director direction; permissions and roles open |
| D-016 | Guild and quests | H–SSS with subgrades, proof, rewards, penalties; story, daily and limited quests | Director direction; detailed rules open |
| D-017 | PvP/law | Legal solo/squad tournaments; illegal player killing and friendly fire | Director direction; zone and law rules open; deferred beyond slice |
| D-022 | Civilization and creative boundary | NPC-populated settlements, shops/forge/healing/advancement, multi-floor dungeons, clans distinct from guild/squad; no gods/divine characters or religiously identified buildings/symbols; fantasy magic remains | Director direction; [Civilization Systems](docs/CIVILIZATION_SYSTEMS.md), detailed rules open |
| D-023 | Quest/economy/creature/social systems | [Guild/Quests](docs/GUILDS_QUESTS.md), [First Adventure](docs/FIRST_ADVENTURE.md), [Economy](docs/ECONOMY_EQUIPMENT.md), [Dragons](docs/CREATURES_DRAGONS.md), [Multiplayer](docs/SOCIAL_MULTIPLAYER.md) | Drafted, not approved/implemented |
| D-030 | Avatar styles & paid characters | **Semi-Realistic or Anime style route**, original character creation in both; official anime character purchases only with full IP rights and as **cosmetic playable appearances applied to existing characters, using ordinary Elsewrought class/skills**; future optional monetization | Director confirmed 2026-12-18; exact style switch timing, franchise licenses, actual SKUs remain open |
| D-031 | Purchased anime avatar behavior | Officially licensed anime characters are **appearance-only selections** on an existing character, without special skills, stats, progression, or extra character slot; [Styles & Monetization](docs/CHARACTER_STYLES_MONETIZATION.md) | Director approved 2026-12-18; commerce/licensing later, 0 PLN first slice unaffected |
| D-029 | Semi-realistic character art and IP | [Character Art Pipeline](docs/CHARACTER_ART_PIPELINE.md): anime-influenced and natural-looking originals, one rig, zero-cost placeholder, licensed crossovers only | Director visual direction approved; exact existing-anime characters not approved/rights not verified |
| D-032 | Dual-target delivery | [ADR-0001](docs/decisions/ADR-0001-WEB-WINDOWS.md): shared Web + Windows client, common server/characters/quests, web first and desktop wrapper after working scene | **Director approved Windows + Web**; Windows installer not built, platform QA unrun |
| D-033 | Dual-target technical package | [Platform Architecture](docs/PLATFORM_ARCHITECTURE.md), [Build & Release](docs/BUILD_AND_RELEASE.md), [Runtime Contracts](docs/SHARED_RUNTIME_CONTRACTS.md), [Cross-platform QA](docs/CROSS_PLATFORM_QA.md), [Wave 1](docs/IMPLEMENTATION_WAVE_1.md) | Detailed drafts committed; G0 and implementation pending |
| D-024 | Art, architecture, tests | [Art](docs/ART_DIRECTION.md), [Asset Register](docs/ASSET_REGISTER.md), [TDD](docs/TDD.md), [Test Plan](docs/TEST_PLAN.md), [Backlog](docs/VERTICAL_SLICE_BACKLOG.md), [G0 review](docs/G0_REVIEW.md) | Drafts; G0 pending |
| D-021 | Magic and abilities | Three approved sources; proposed schools, affinities, acquisition/mastery, cast lifecycle and bounded resistance; [Magic System](docs/MAGIC_SYSTEM.md) | Draft design; numerical balance and combat rules open |
| D-020 | Character creation | Advisory assessment/free class choice, race abilities and evolution, extensive customization, starter personal skill, chosen starting enhancement, race/class base attributes + points, hidden rare class branches, optional class-specific training, contextual respawn; [Character Creation](docs/CHARACTER_CREATION.md) | Director direction; five slots provisional; detailed rules open |
| D-019 | Universe foundation | Multiple origins, ancient finite celestial entities (no gods), selectable races, three magic sources, diverse political entities, reincarnation/catastrophe story and dragon species from animals to powerful primordial dragons; [World lore](docs/WORLD_LORE.md) | Director approved eight foundations; specific lore and mechanics draft |

Document alternatives, rationale, consequences and status in architecture decision records (ADRs). Decisions requiring owner approval remain open until recorded.

## 3. Pre-production: before writing game code

### P0 — Project governance and repository
- [x] Propose working title and project roadmap.
- [x] Select title and GitHub owner/account; create repository.
- [x] Commit project README.
- [x] Verify master plan is available on main.
- [x] Director selected **private** as preference on 2026-12-18; **did not authorize action**. GitHub remains public.
- [ ] Obtain explicit separate authorization before changing visibility; keep confidential content out of public commits.
- [ ] Define source/IP ownership, asset rights and contribution policy; do not apply an open-source license by default.
- [x] Create [10 GitHub implementation issues](https://github.com/EIAS79/E-L-S-E-W-R-O-U-G-H-T/issues) with concrete outcomes/dependencies, including the G0 gate and Windows/Web work.
- [ ] Establish issue labels (design, art, gameplay, network, UI, bug, test, docs), milestones and review rules.
- [x] Set initial development cash budget to **0 PLN**; no paid assets, providers or subscriptions.
- [x] Record reference hardware CPU/GPU/RAM/OS (G0 §13); weekly availability and later hosting limits still open.
- [ ] Record decisions in docs; keep secrets and personal data out of repository.

### P1 — Product identity and GDD
- [x] Create and verify initial [GDD draft](docs/GDD.md).
- [x] Record Director's expanded vision in [GAME_SYSTEMS.md](docs/GAME_SYSTEMS.md); reconcile core design decisions. Detailed rules and proposed lore remain open.
- [ ] Decide player fantasy, intended audience, primary gameplay loop and distinguishing feature.
- [x] Record eight approved worldbuilding foundations in [WORLD_LORE.md](docs/WORLD_LORE.md).
- [x] Record character creation decisions and tutorial design in [CHARACTER_CREATION.md](docs/CHARACTER_CREATION.md); slot count provisional, detailed rules pending.
- [x] Draft [CIVILIZATION_SYSTEMS.md](docs/CIVILIZATION_SYSTEMS.md); record populated settlements, dungeons, clans and clarified creative boundary.
- [x] Record 2026-12-18 Knight, camera, semi-real visual direction, zero-spend limit and private preference in [G0 review](docs/G0_REVIEW.md) and [Character Art Pipeline](docs/CHARACTER_ART_PIPELINE.md); other G0 conditions pending.
- [x] Record Director's two avatar style routes and conditional purchased official anime crossovers in [Character Styles & Monetization](docs/CHARACTER_STYLES_MONETIZATION.md); **initial 0 PLN budget and no-payment slice unchanged**.
- [x] Confirm purchased anime crossover as **cosmetic appearance only**, using existing Elsewrought class/skills/stats and character slot; record 2026-12-18 decision in D-031. No anime assets or rights acquired.
- [x] Draft [MAGIC_SYSTEM.md](docs/MAGIC_SYSTEM.md) with power sources, spell schools, ability lifecycle, mastery and scope gates; numerical combat rules pending.
- [ ] Approve specific entry backstories, guide, first town, forest, guild role and initial quest from the lore draft.
- [x] Draft class, rank and equipment principles in COMBAT, GUILDS_QUESTS and ECONOMY_EQUIPMENT; approval pending.
- [x] Select real-time action combat and long-term switchable camera direction.
- [x] Draft [COMBAT_SYSTEM.md](docs/COMBAT_SYSTEM.md) with eight class identities, initial Knight kit, controls and encounter acceptance; tuning and G0 pending.
- [ ] Specify movement/aim, initial camera, death, respawn and failure behavior.
- [x] Establish six-member squad cap and private solo/squad story boundary.
- [ ] Define zone rules, story eligibility/replay, trading boundaries and first dragon role.
- [x] Draft first quest, verified hand-in and persistence in [FIRST_ADVENTURE.md](docs/FIRST_ADVENTURE.md); unimplemented.
- [ ] Record non-goals and measurable success criteria; obtain Director approval.

### P2 — Visual design and asset feasibility
- [x] Director selected a **semi-realistic stylized 3D, anime-influenced / natural humanlike** target; old low-poly-only final direction superseded.
- [ ] Approve a concrete moodboard/visual sample, rig candidate, palette, shader/material style and UI; selected direction is not an art asset approval.
- [x] Draft text [UI wireframes](docs/UI_WIREFRAMES.md); render and approve visuals later.
- [ ] Identify compatible rigged adventurer and dragon assets and modular environment packs. Verify each license, redistribution constraints, attribution and permitted modifications.
- [x] List researched packs/licensing claims in [Asset Register](docs/ASSET_REGISTER.md); file-by-file audit/import still open.
- [ ] Define GLB export conventions (scale, axes, names, animation clips, skeletons, texture sizes, LODs, collider proxies).
- [ ] Define initial graphics budgets and device test matrix; establish visual approval sample before mass asset production.
- [ ] Use placeholders only where necessary. Do not reuse Dragon Mania Legends models, illustrations, names or other protected assets without permission.

### P3 — Technical design and acceptance plan (documentation only)
- [x] Director selected Web + Windows installable game as intended targets; record [ADR-0001](docs/decisions/ADR-0001-WEB-WINDOWS.md); no macOS/Linux or public installer commitment.
- [x] Draft [Platform Architecture](docs/PLATFORM_ARCHITECTURE.md), [Build & Release](docs/BUILD_AND_RELEASE.md) and [Shared Runtime Contracts](docs/SHARED_RUNTIME_CONTRACTS.md) for one client, one backend, transport-safe identity and authoritative rewards.
- [x] Define [25 proposed Windows/Web acceptance tests](docs/CROSS_PLATFORM_QA.md), [Wave 1 implementation sequence](docs/IMPLEMENTATION_WAVE_1.md) and GitHub [implementation issues](https://github.com/EIAS79/E-L-S-E-W-R-O-U-G-H-T/issues); all tests NOT RUN.
- [x] Draft [TDD](docs/TDD.md) covering client/server boundaries, persistence and security; G0 review pending.
- [ ] Verify supported versions, licenses, Node LTS, Babylon.js rendering/loader APIs, Colyseus client/server compatibility and hosting capabilities against official docs.
- [ ] Specify room/zone lifecycle, authoritative actions, movement snapshots, interpolation, reconnect and session ownership.
- [ ] Draft domain model for account, character, class, skills, inventory, quest progress, party, zone and creature.
- [ ] Specify authentication/session security, permissions, server-side validation, abuse prevention, privacy and logging.
- [ ] Specify data-driven content schemas, persistence transactions, migrations, backup and recovery.
- [x] Draft [Test Plan](docs/TEST_PLAN.md) and [Backlog](docs/VERTICAL_SLICE_BACKLOG.md); tests NOT RUN.
- [ ] Approve release boundaries, hosting spend and deployment environment.

**Gate G0 — Permission to begin coding (APPROVED 2026-12-18 for local W1):** Director approves the core loop, combat and controls, camera, initial asset direction and legal feasibility, vertical slice scope, budget, technical design, and test plan. Open long-term lore details may remain unresolved. Director accepted all six final approval options and directed work ahead; source geometry permitted, third-party import gate AS-01 deferred explicitly until actual use. See G0 §13.

## 4. Proposed architecture

| Layer | Baseline | Notes |
|---|---|---|
| Language | TypeScript (strict) | Shared types; pin versions and lockfile |
| Client shell | React + TSX + Vite | One shared Web game UI and Babylon client code for browser/Windows packaging |
| Windows desktop shell | Tauri v2 + Windows WebView2 (candidate) | Package same web build into app; verify input/rendering and installer before dependency lock |
| Game renderer | Babylon.js | WebGL2 baseline; WebGPU optional after compatibility tests |
| UI state | Zustand | Presentation state only; avoid per-frame React updates |
| Multiplayer | Colyseus | Server-authoritative zone rooms and state sync |
| Services | Node.js LTS + Fastify | Verify integration with Colyseus before scaffolding |
| Data | PostgreSQL + Drizzle | Durable character data; migrations and transactions |
| Validation | Zod and protocol schemas | Validate messages at trust boundaries |
| Assets | Blender, glTF/GLB | Reusable rigged assets, compressed textures as supported |
| Tests | Vitest + Playwright | Unit, integration, two-client end-to-end testing |
| Tooling | pnpm workspaces, GitHub Actions | Reproducible install; build/typecheck/test in CI |
| Deployment | Static web CDN + persistent Node service + managed PostgreSQL | Provider not selected; long-lived WebSockets required |

Do not adopt Redis, Kubernetes, microservices, physics middleware, advanced shaders or a custom engine until evidence justifies them. Use a simple modular backend and one server instance initially. Consider Havok only if collision requirements exceed simpler movement/collision methods.

### Trust boundaries

The browser sends player intent. Server validates session, zone membership, position constraints, cooldowns, resources, target/range, inventory and rewards. Server owns authoritative outcomes; client displays/interpolates state. Persist durable progression and reward changes transactionally; do not persist every position update. Never trust client-provided XP, damage or currency. No secrets in the browser bundle. Use HTTPS/WSS, rate limits, secure sessions and non-sensitive operational logs.

### Proposed repository layout

```text
E-L-S-E-W-R-O-U-G-H-T/
  README.md
  PLAN.md
  docs/
    GDD.md
    GAME_SYSTEMS.md
    CLASS_ASCENSION.md
    CHARACTER_PROGRESSION.md
    WORLD_LORE.md
    CHARACTER_CREATION.md
    CHARACTER_ART_PIPELINE.md
    CHARACTER_STYLES_MONETIZATION.md
    MAGIC_SYSTEM.md
    CIVILIZATION_SYSTEMS.md
    COMBAT_SYSTEM.md
    TDD.md
    PLATFORM_ARCHITECTURE.md
    BUILD_AND_RELEASE.md
    CROSS_PLATFORM_QA.md
    SHARED_RUNTIME_CONTRACTS.md
    IMPLEMENTATION_WAVE_1.md
    decisions/ADR-0001-WEB-WINDOWS.md
    ART_DIRECTION.md
    ASSET_REGISTER.md
    TEST_PLAN.md
    decisions/
  apps/
    web/               # React + Babylon.js (after G0)
    desktop/           # Tauri v2 Windows shell (after G0 and stable web scene)
    server/            # Colyseus + services (after G0)
  packages/
    shared/            # Types and protocol schemas
    game-rules/        # Pure rules where appropriate
    content/           # Validated data-driven definitions
  assets/              # Only distributable assets or manifests
  .github/workflows/   # CI (after G0)
```

This layout is proposed; README, PLAN, GDD and GAME_SYSTEMS are the current documentation package. Restricted purchased source assets should stay in approved private storage when their licenses prohibit repository redistribution. Git LFS or object storage may be introduced based on file size and license terms.

## 5. Vertical slice (first playable target)

**Goal:** two players can enter one shared town, take a quest, travel to a forest, fight a monster together, receive a reward and reconnect with their progression saved. An animated dragon encounter OR companion demonstration is optional after the core quest and persistence loop passes; it is not required for the first playable. This is not a public alpha.

| Feature | Scope ceiling |
|---|---|
| World | One town, one forest; no seamless continent |
| Characters | One compatible humanoid rig; three starter class candidates |
| Combat | Real-time aiming, one basic attack and one distinctive skill per implemented class; dodge/block feasibility |
| Creatures | One initial enemy; up to three types only after core is stable |
| Dragon | One licensed animated creature, boss or companion as approved |
| NPCs | One guild quest giver; merchant only if necessary |
| Quest | One complete repeat-testable adventure with verified proof and guild hand-in |
| Social | Two simultaneous players and one small party (long-term cap six); no public chat initially |
| Progression | Minimal XP, level and one loot reward; basic inventory |
| Persistence | Save character, quest and inventory; reconnect safely |
| UI | HUD, quest panel, inventory, party status, loading/disconnect feedback |
| Platforms | Same gameplay/quests on Web and Windows; local Windows installer after stable browser scene; cross-platform play tested separately |

**Explicit exclusions:** PvP, auction house, player-to-player trading, breeding, large-scale raids, guild wars, procedurally infinite world, multiple continents, voice chat, cash shop, mobile app, mandatory Discord integration, dozens of classes and custom cinematic production.

## 6. Implementation roadmap after G0

| Milestone | Work | Exit evidence |
|---|---|---|
| M1 — Foundation | Scaffold monorepo, pinned dependencies, dev setup, CI, minimal scene and server health check | Clean checkout builds and tests; reproducible run instructions; no secrets |
| M2 — Visual prototype | Town scene, camera, one animated character, movement and collisions, asset pipeline | Director approves visual sample; movement and camera pass; performance recorded |
| M3 — Shared world | Join/leave, authoritative movement, remote interpolation, zone transitions and reconnect | Two independent browser sessions see consistent movement; invalid actions rejected; reconnect tested |
| M4 — Combat | Initial Knight kit, authoritative attacks/defense, monster AI and action feedback | Two players see consistent combat outcomes; invalid attacks denied; deterministic rule tests |
| M5 — First adventure & persistence | Guild NPC/quest, proof/rewards, XP/inventory, character DB, migrations, reconnect and backup | Two players complete full adventure, earn distinct nonduplicate rewards, reconnect and restore progression |
| M6 — Dragon and polish | One approved dragon, animation, effects, accessibility, feedback, basic audio | Playable end-to-end demo; art approval; no critical defects; browser/device profiling |
| M7 — Closed alpha readiness | Hosting, monitoring, rate limits, privacy, moderation policy if chat enabled, load tests, player feedback | Owner approves controlled playtest; recovery/rollback tested; capacity and cost recorded |

The order is dependency-driven, not a calendar promise. A minimal identity/session approach is required before persistent public accounts, and multiplayer rooms should be tested locally with controlled identities before exposure to the public internet. If a milestone fails its gate, fix or reduce scope before adding features.

**Dual-platform integration:** After M2's stable shared browser scene, build a local Tauri Windows wrapper and perform WebView2 camera/renderer/input smoke tests. After M4/M5 prove full quest/reward persistence, execute browser–Windows cross-play and character-switch tests. See [Wave 1](docs/IMPLEMENTATION_WAVE_1.md), [Cross-platform QA](docs/CROSS_PLATFORM_QA.md) and [Issue #8](https://github.com/EIAS79/E-L-S-E-W-R-O-U-G-H-T/issues/8). No public signed installer or updater under 0 PLN gate.

## 7. Quality and release criteria

Initial targets are hypotheses to validate, not measured results:

- Desktop: target 60 FPS (16.7 ms/frame) with a 30 FPS lower-quality mode on a named reference device; capture frame-time percentiles, not just averages.
- Browser support: current desktop Chrome, Edge and Firefox; test Safari before claiming support; mobile browsers evaluated separately. **Windows app additionally needs packaged WebView2 tests** and cross-platform parity evidence (not run).
- Initial download: propose 20 MB compressed maximum for critical first-zone assets, with nonessential content streamed/lazy-loaded; measure cold-cache load and revise based on art needs.
- Network: propose 10–20 Hz state snapshots where appropriate, test under 100–150 ms simulated RTT plus loss/jitter; tune responsiveness and bandwidth based on actual measurements.
- Capacity: two real clients for slice; test 10 and 20 simulated or actual clients progressively before promising a room capacity. Track CPU, memory, bandwidth and database load.
- Automated tests: pure game rules, protocol validation, integration persistence, two-client quest flow, reconnect, failure handling and duplicate reward prevention.
- Accessibility: keyboard-operable menus, readable contrast and text sizes, reduced motion option where practical, avoid color-only status cues.
- Release: no known critical progression loss or authentication/authorization defect; asset licenses recorded; deploy/rollback and database restore documented.

### Definition of done for any task

Acceptance criteria met; implementation reviewed; typecheck/build/tests pass or exact unrun checks recorded; manual evidence for visual/interactive changes; documentation updated; no new secrets; dependencies and asset rights recorded. A feature is not complete just because code was generated.

## 8. Production risks and mitigations

| Risk | Mitigation |
|---|---|
| Artwork mismatch or unavailable dragons | One art direction; select compatible assets first; simplify models; no mass generation before visual approval |
| AI-generated code defects and context loss | Small changes, shared repo, decision log, automated checks, exact reproduction instructions |
| Browser 3D performance | Profile an early scene, use instancing/LOD and compressed assets, cap visible objects and shadow cost |
| Multiplayer complexity and cheating | Authoritative rules, small zones, bounded messages, controlled testing and incremental load tests |
| Scope creep | Explicit exclusions; one milestone at a time; Director approves scope changes |
| Intellectual property | Original lore; asset register; verify licenses and name/trademark clearance before release |
| Costs | Local testing first; cost ceilings and explicit approval before paid resources |
| Persistent data loss | Transactions, migrations, backups, restore drills and idempotent rewards |
| Dependency changes | Pin versions, update intentionally, document compatibility and keep CI green |

## 9. Development workflow

1. Director describes desired outcome or design change.
2. Assistant records specification, alternatives, constraints and acceptance criteria; Director approves consequential design decisions.
3. Create a small GitHub issue; implement on a feature branch after G0.
4. Run relevant checks and capture screenshots or videos for visual changes.
5. Review implementation and report failures, assumptions and unverified checks.
6. Merge approved changes; update docs and milestone status; keep main runnable.

Use descriptive commits (`docs:`, `feat:`, `fix:`, `test:`). Maintain `docs/decisions/` for significant changes. Never put tokens, passwords or connection strings in commits. Avoid large unreviewed changes and premature production deployment.

## 10. Immediate next action

- README and PLAN verified on the default branch (complete).
- Private repository preference and 0 PLN initial budget recorded; **do not change GitHub visibility** until explicit separate authorization. Reference hardware recorded; actual performance not measured.
- Consolidated owner review: [G0_REVIEW.md](docs/G0_REVIEW.md) and tracking [Issue #1](https://github.com/EIAS79/E-L-S-E-W-R-O-U-G-H-T/issues/1). Guilds, first quest, economy, dragons, clans, art, TDD and tests are drafted; first-quest, control, architecture and test scope accepted, reference hardware recorded; third-party imports remain individually gated.
- Windows + Web target approved, six technical specifications/ADR and ten implementation issues committed; [Wave 1](docs/IMPLEMENTATION_WAVE_1.md) is the immediate next executable phase **after G0**.
- Establish a visual reference sheet and verify first character/environment/dragon asset candidates.
- G0 permission recorded; start W1 on feature branch. Third-party asset import and final art evidence remain open.

**Current status (2026-12-18):** Windows + Web product target documented and tracked in 10 GitHub issues; pre-code platform architecture, release plan, shared contracts and QA drafted. **No game code, web app, Windows binary, imported assets, deployments, tests or verified client/server compatibility**. G0 pending.

## Official technical references (verify versions at G0)

- Babylon.js: https://doc.babylonjs.com/
- Colyseus: https://docs.colyseus.io/
- React: https://react.dev/
- Vite: https://vite.dev/
- Tauri v2/Windows: https://v2.tauri.app/start/frontend/vite/ and https://v2.tauri.app/distribute/windows-installer/
- PostgreSQL: https://www.postgresql.org/docs/
- Fastify: https://fastify.dev/docs/latest/
- Drizzle: https://orm.drizzle.team/docs/overview
- Playwright: https://playwright.dev/docs/intro
- glTF: https://www.khronos.org/gltf/

## 2026-12-18 — G0 closure and W1 handoff
Director approval recorded in G0_REVIEW §13; canonical combat, TDD, first adventure, test plan, asset register and Wave 1 synchronized. Five skill slots; Q preparation (variable or instant), ready LMB release (otherwise basic attack), independent cooldown/recovery; jump/sprint/dodge first, crouch/prone/climb later. Local-first and 0 PLN. W1 may use original geometry and non-proprietary engineering scaffold; no third-party asset import before AS-01. Public repository remains unchanged, source/IP policy unresolved; no confidential material or public release. Start W1 issue #3 on a feature branch; verify exact versions, reproducible install/build/test before claiming milestone complete. No code or tests at this documentation checkpoint.
