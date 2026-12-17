# Elsewrought — Game Design Document

Version 0.4.0-draft | 2026-12-18 | P1 — Product identity and GDD
Status: Director's expanded vision recorded; detailed rules and creative proposals awaiting approval. No gameplay implemented.

[Master plan](../PLAN.md) · [Expanded game systems](GAME_SYSTEMS.md) · [World lore](WORLD_LORE.md) · [Character creation](CHARACTER_CREATION.md) · [Project overview](../README.md)

## 1. Product identity

Elsewrought is a browser-first persistent multiplayer Isekai fantasy action RPG spanning multiple dimensional worlds. Players cross into a new existence, meet a celestial guide, select a class, explore living fantasy regions, advance through guild ranks, undertake quests, form squads, discover rare dragons and experience a personal or cooperative story. Shared worlds allow meaningful social interaction, sanctioned competition and a future law/crime system.

Tagline: Another world. Another you.

Director-confirmed visual target (2026-12-18): **semi-realistic stylized 3D fantasy** accommodating original anime-influenced and natural humanlike character appearances, with a compatible character creator/rig. **Knight** is the first implemented class. Camera starts **elevated rotatable third-person**; long-term first/third-perspective switching remains. Exact character/look samples and character pack fit are unverified. Initial development spending budget **0 PLN**. See [Character Art Pipeline](CHARACTER_ART_PIPELINE.md) and [G0 Review](G0_REVIEW.md).
**Director-confirmed distribution (2026-12-18):** play through a desktop Web Browser **or** install the Windows PC application, with one shared character account, progression, skills and server world. The common browser game client is packaged in a Windows shell only after browser gameplay proves stable; no native-only game engine and no currently built installer. Mac/Linux/mobile not yet committed. See [Platform Architecture](PLATFORM_ARCHITECTURE.md).
World baseline: shared interconnected zones, private solo or invited-squad story instances, dimensional gates. No promise of seamless MMO-scale concurrency.

## 2. Director requirements vs design proposals

The Director mentioned potential appearances resembling existing anime characters or real people. Original anime-inspired avatars are within the visual target; exact recognizable protected anime characters are **not cleared for use** without suitable rights. **Director confirmed (2026-12-18) that any officially licensed purchased anime character functions as a playable appearance using the owning Elsewrought character's normal class, skills, stats and progression—not a standalone class or gameplay identity.** This remains a future optional commercial feature outside the 0 PLN first slice. Identifiable real-person likenesses require separate rights and privacy assessment; no photo-based avatar import for the first playable. Public GitHub remains unchanged despite the Director's preference for privacy.

The following decisions supersede conflicting options in GDD v0.1.0. They are long-term product requirements, not implementation commitments for the vertical slice.

| Topic | Director direction | Still to define |
|---|---|---|
| Origin | Multiple selectable Isekai origins with different backstories; ancient finite celestial entities, not gods or divine characters | Specific origins, guide identity and tutorial |
| Class system | Select foundational class at arrival; every class branches into evolved classes and advanced skills; personal abilities | Evolution thresholds, branch balance, switching/respec |
| Combat | Real-time action, aim, attack, dodge, defense; cooldowns and cast times | [Combat system](COMBAT_SYSTEM.md) draft; initial Knight kit, controls and tuning pending approval/tests |
| Dragons | Multiple species from animal-like drakes to powerful primordial dragons; rare quests, companions, support and combat variants | Taxonomy details, acquisition, growth, first asset/encounter |
| World | Central world connected to numerous dimensions; empires, kingdoms, independent cities and guilds | Specific geography, travel and streaming |
| Races | Selectable races with unique abilities, attributes and evolution paths | Roster, traits, branches, asset feasibility |
| Character creation | Extensive customization, advisory class assessment with free choice, one personal skill, chosen starting enhancement, optional class-specific tutorial | Five-slot cap provisional; exact starter kit, assessment and customization rules open |
| Defeat | Context-dependent balanced respawn penalties | Checkpoints, recovery and penalties open |
| Magic | Natural mana, aetheric energy and dimensional energy | [Magic system](MAGIC_SYSTEM.md) drafted; exact costs, combat rules and balance open |
| Narrative | Investigate truth behind reincarnation and escalating dimensional catastrophe | Chapters, characters and private revelations |
| Civilization | Populated towns/cities/empires, NPC adventurers, shops, forges, healing and advancement facilities | Detailed service economy and NPC behavior open |
| Dungeons | Multi-floor dungeons with difficulty, objectives and checkpoints | Floor layouts, scaling, rewards and replay open |
| Clans | Persistent player organizations distinct from NPC guild and six-member squad | Cap, governance and permissions open |
| Creative boundary | No gods/divine characters or buildings/symbols representing religion; fantasy magic including life/death remains | Neutral aesthetics and terminology review |
| Story | Play solo or with invited squad only, no unrelated players in story | Checkpoints, branch decisions, replay credit |
| Squads | Maximum six; leader, strategist, supporter, attacker, defender roles | Role overlap, permissions, membership and loot |
| Guild | Ranks H through SSS with subgrades, proof, symbols, tags and medals | Exact subgrade coverage and promotion rules |
| Quests | Story, open-world, daily, static/limited, rewards and punishments | Objective/proof schemas, penalties and reset policy |
| Camera | First-person and third-person switch, rotation | First-slice view and controls; camera fairness |
| PvP and law | Friendly interaction, friendly fire, player/NPC combat, legal solo/squad tournaments, illegal PK | Safe zones, consent, consequences, retaliation and moderation |

The Director approved eight universe foundations; see [Worldbuilding & Mythology](WORLD_LORE.md). Assistant proposal: multiple origins converge at a dimensional threshold with a celestial guide; gradually reveal the cause of the crossings. Use discovery-driven evolution trials, transparent prerequisites, balanced personal skills, distinct worlds and player conduct as potential differentiators. These are not approved lore or demonstrated market uniqueness. The repository is public; detailed unpublished plot and final names should remain private until the owner sets a visibility policy.

Character progression must include earned, player-allocated attribute points (including strength, intelligence, agility and defense) and class evolution linked to level, guild rank, skills, attributes and HP/MP capacity. See [Character Progression](CHARACTER_PROGRESSION.md) for proposed resource and stat rules.

See [Civilization Systems](CIVILIZATION_SYSTEMS.md) for the new world systems and clarified boundary, which supersedes conflicting earlier lore.

## 3. Design pillars

- Discovery: new quests, creatures, equipment, secrets and dimensions reward exploration.
- Identity: class, skill, rank, badges and choices create a recognizable adventurer.
- Action mastery: aiming, dodging, defending and ability timing influence encounters.
- Cooperation: complementary classes and flexible six-member squads; solo story remains viable.
- Creature bonds: rare dragons are meaningful, not merely common cosmetics.
- Consequence and society: lawful competition and criminal conduct have distinct rules, with protections against griefing.
- Accessible immersion: coherent stylized graphics, responsive controls and reliable browser performance.

Core loop: arrive/learn -> discover quest -> explore -> encounter -> obtain proof -> claim rewards -> develop class/rank -> unlock story, regions and new opportunities. Optional social and competitive loops should complement, not block, narrative progression.

## 4. Proposed first-player journey

1. Player chooses origin, race and appearance at the Threshold; advisory assessment recommends a class but player chooses freely, allocates points, receives a personal skill, chooses a starting enhancement and can take class-specific training (slice uses a limited kit). See [CHARACTER_CREATION.md](CHARACTER_CREATION.md).
2. Enter a shared starting town; register with adventurer guild and receive initial rank/quest.
3. Travel to forest, learn real-time combat, obtain evidence of completed objective.
4. Cooperate with one other player when desired; private story encounters admit only solo player or invited squad.
5. Turn proof in at guild, receive experience and item; save progression.
6. Reconnect and verify rewards; optional discovery clue or dragon encounter within slice ceiling.

Proposed 10–15 minute first-adventure test, subject to playtesting. Full onboarding cinematic, eight-class roster, all ranks, all dimensions and public PvP are explicitly later scope.

## 5. Systems index

See [GAME_SYSTEMS.md](GAME_SYSTEMS.md) for the expanded specification: origin, realms, classes (Warrior, Tank, Healer, Summoner, Mage, Knight, Assassin, Archer), ability taxonomy, real-time combat, camera, adventurer rank and credentials, quests and proof, squads, dragons, social/PvP law, progression and release boundaries.

The Director requires branching evolution of each foundational class, not standalone advanced class selection. See [Class Ascension](CLASS_ASCENSION.md) for the dedicated specification.

## 6. Vertical slice acceptance

| Criterion | Evidence |
|---|---|
| Onboarding | Tester enters, understands controls and reaches quest giver |
| Combat | Tester can aim, attack, use one skill and understand defensive feedback |
| Cooperation | Two independent clients complete a shared objective with correct rewards |
| Quest proof | Server issues valid proof; guild hand-in works once; repeat/duplicate behavior tested |
| Persistence | Reconnect preserves earned progression and inventory |
| Story isolation | If included in slice, unrelated client cannot join private story instance; otherwise a separate milestone |
| Visual direction | Director approves one representative scene with compatible licensed assets |
| Performance | Record frame-time/network behavior against master plan on named devices |

Keep PLAN scope ceiling: one town/forest, one initial enemy, one quest, two players, one animated dragon as encounter OR companion, minimal progression, no public PvP, no full camera suite. Additional classes and private story instancing added only within approved milestone boundaries. No game code until G0 approval.

## 7. Extended specification package

Detailed long-term designs are now drafted in [Guilds & Quests](GUILDS_QUESTS.md), [First Adventure](FIRST_ADVENTURE.md), [Economy & Equipment](ECONOMY_EQUIPMENT.md), [Creatures & Dragons](CREATURES_DRAGONS.md) and [Social & Multiplayer](SOCIAL_MULTIPLAYER.md). Dual-target pre-code package also includes [Platform Architecture](PLATFORM_ARCHITECTURE.md), [Build & Release](BUILD_AND_RELEASE.md), [Cross-platform QA](CROSS_PLATFORM_QA.md), [Shared Runtime Contracts](SHARED_RUNTIME_CONTRACTS.md), [Wave 1](IMPLEMENTATION_WAVE_1.md) and [ADR-0001](decisions/ADR-0001-WEB-WINDOWS.md). The pre-code package contains [Art Direction](ART_DIRECTION.md), [Asset Register](ASSET_REGISTER.md), [UI Wireframes](UI_WIREFRAMES.md), [TDD](TDD.md), [Test Plan](TEST_PLAN.md), [Backlog](VERTICAL_SLICE_BACKLOG.md) and [G0 Review](G0_REVIEW.md). These are not game implementation or owner approval.

## 8. Next deliverables and open questions

- Eight universe foundations approved; review proposed lore, guide concept, tone, differentiator and core loop.
- First quest, proof, ranks and economy are now drafted. Review [G0](G0_REVIEW.md) together rather than approving every future system; then test first licensed asset imports and begin programming only after permission.
- Specify combat input/aim/camera, story instance lifecycle, proof/reward and penalty rules.
- Establish visual direction, asset compatibility and UI wireframes.
- Technical design and test plan, budget, target hardware, audience and release boundary.
- Define PvP law/friendly fire and competitive modes before their later implementation, not as a blocker to the initial PvE slice.

Director requirements are recorded; named lore, sample abilities, exact rank subgrades, law rules and gameplay numbers remain draft. Do not mark proposals as approved without Director confirmation.
