# E L S E W R O U G H T

*Another world. Another you.*

**Elsewrought** is a planned browser-first, persistent multiplayer fantasy adventure RPG inspired by anime and Isekai worlds. The Director-selected visual target is **semi-realistic stylized 3D fantasy** with two character appearance routes: **Semi-Realistic** and **Anime**. Both support original custom creations; officially licensed existing-anime characters may be sold in the future only after acquiring the necessary rights; **each would be a playable appearance on an existing Elsewrought character using its normal class, skills and progression**, not a separate power/class. The game will target **Web browsers and an installable Windows PC application**, sharing the same gameplay code, accounts, progression and online servers. The **Knight** is the first prototype class; an **elevated third-person camera** comes first, with first/third-person switching later. Players will choose their origin, race and class, explore a central world connected to numerous dimensions, fight in real time, undertake proof-based guild quests, form squads of up to six, discover rare dragons and experience private solo or squad story adventures. Legal competition and a future law/player-killer system are planned beyond the first slice.

## Status

Pre-production (implementation issues opened). No playable game or source implementation exists yet. The selected project name is Elsewrought; commercial trademark clearance remains pending.

## Documentation

- [Master development plan](PLAN.md) — project scope, decisions, pre-production gates, technical direction, milestones, quality and risks.
- [Web + Windows Platform Architecture](docs/PLATFORM_ARCHITECTURE.md) — shared client, installable Windows shell and common server/character state.
- [Build & Release Runbook](docs/BUILD_AND_RELEASE.md) — local dev, Windows packaging, signing/update boundaries and zero-cost plan.
- [Cross-Platform QA](docs/CROSS_PLATFORM_QA.md) — 25 tests for browser/Windows multiplayer, graphics and persistence (all NOT RUN).
- [Shared Runtime Contracts](docs/SHARED_RUNTIME_CONTRACTS.md) — protocol, appearance, identity, room and reward boundaries.
- [Implementation Wave 1](docs/IMPLEMENTATION_WAVE_1.md) — ordered first executable milestones and acceptance.
- [ADR-0001: Web + Windows](docs/decisions/ADR-0001-WEB-WINDOWS.md) — formal platform decision.
- [Game Design Document](docs/GDD.md) — updated creative foundation and design decisions.
- [Expanded game systems](docs/GAME_SYSTEMS.md) — long-term Director requirements, proposed mechanics and scope boundaries.
- [Class Ascension](docs/CLASS_ASCENSION.md) — branching class evolution and advanced skills.
- [Character Progression](docs/CHARACTER_PROGRESSION.md) — attributes, point allocation, resources and evolution requirements.
- [Worldbuilding & Mythology](docs/WORLD_LORE.md) — eight approved universe foundations and draft setting, history, races, magic, politics and story.
- [Character Creation](docs/CHARACTER_CREATION.md) — origin, race evolution, customization, advisory class assessment, starting powers and class-specific tutorials.
- [Character Art Pipeline](docs/CHARACTER_ART_PIPELINE.md) — unified semi-realistic/anime character style, rig/morph feasibility, rights and zero-cost placeholder rules.
- [Character Styles & Monetization](docs/CHARACTER_STYLES_MONETIZATION.md) — Semi-Realistic/Anime style routes, original avatar creation, conditional officially licensed anime purchases and optional future cosmetics.
- [Magic System](docs/MAGIC_SYSTEM.md) — power sources, schools, learning, mastery, casting, resistance and skill interactions.
- [Civilization Systems](docs/CIVILIZATION_SYSTEMS.md) — NPC settlements, services, multi-floor dungeons, clans and the no-deity/religious-symbolism design boundary.
- [Combat System](docs/COMBAT_SYSTEM.md) — class identities, first Knight kit, controls, action resolution and encounter tests.
- [Guilds & Quests](docs/GUILDS_QUESTS.md) — H–SSS, evidence, ranks, story/dungeon contracts and rewards.
- [First Adventure](docs/FIRST_ADVENTURE.md) — the initial two-player town-to-forest quest and verified reward loop.
- [Economy & Equipment](docs/ECONOMY_EQUIPMENT.md) — vendors, gear, blacksmiths, crafting and anti-duplication.
- [Creatures & Dragons](docs/CREATURES_DRAGONS.md) — habitats, bonds, companions and progression.
- [Social & Multiplayer](docs/SOCIAL_MULTIPLAYER.md) — squads, clans, story privacy and later PvP law.
- [Art Direction](docs/ART_DIRECTION.md), [Asset Register](docs/ASSET_REGISTER.md), [UI Wireframes](docs/UI_WIREFRAMES.md) — visual goals, rights-screened asset candidates and interface proposals.
- [TDD](docs/TDD.md), [Test Plan](docs/TEST_PLAN.md), [Vertical Slice Backlog](docs/VERTICAL_SLICE_BACKLOG.md) — technical contracts, planned tests and implementation dependencies.
- [G0 Director Review](docs/G0_REVIEW.md) — consolidated pre-code decisions and missing approvals.

## Work tracker

[Open GitHub implementation issues](https://github.com/EIAS79/E-L-S-E-W-R-O-U-G-H-T/issues): 10 tracked work items covering G0, assets, shared web server/client, Knight combat, first quest, Windows packaging, cross-platform QA and future public updates. **Tickets are open; implementation and all tests remain unstarted.**

## Proposed technology

TypeScript, React, Vite, Babylon.js, Colyseus, Node.js and PostgreSQL; Tauri v2/WebView2 is the proposed first Windows packaging approach, with actual hardware validation pending. Same UI/gameplay client across browser and Windows. All versions and integrations are subject to validation before implementation.

## Confirmed first-build constraints

Future optional in-game purchases are part of the Director's vision; licensed anime characters, if rights-cleared, are **cosmetic appearances only**, with no unique paid skills or class; **no store, real-money payment or paid anime license is included in the initial prototype**. See [Character Styles & Monetization](docs/CHARACTER_STYLES_MONETIZATION.md).

Web + installable Windows PC game (shared online world) approved; Knight first; elevated third-person first with perspective switching later; semi-realistic stylized characters supporting original anime-inspired and natural-looking appearances; **0 PLN initial spend**. Development PC specifications are still unknown. Director prefers a **private** GitHub repository, but **no visibility change has been authorized**, and the repository remains **public**. Exact existing anime characters or identifiable real people are not approved for inclusion without appropriate rights.

## Project policy

Design and scope decisions require the Game Director's approval. Development begins only after the pre-production gate in the plan is met. Assets must be original or appropriately licensed and registered. This repository is currently public; private visibility is recommended during pre-production. No open-source license is granted by this draft. Do not commit credentials, private lore, restricted assets or personal information.
