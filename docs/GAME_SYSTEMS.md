# Elsewrought — Expanded Game Systems & Long-Term Vision

Version 0.3.0-draft | 2026-12-13 | Pre-production
[Game design document](GDD.md) · [Master plan](../PLAN.md)

## Status and scope

Director-stated requirements: multiple Isekai origins, ancient finite celestial entities, not gods, selectable races, player class selection, central world linked to numerous dimensions, three magic sources (natural mana, aetheric energy, dimensional energy), empires/kingdoms/independent cities/guilds, investigation of reincarnation and dimensional catastrophe, real-time combat including aim/dodge/attack/defense, class and personal skills, branching class evolution, earned and allocated attribute points, evolution linked to level/rank/skills/attributes and resources, open world interaction and NPC/player combat, guild ranks H through SSS with subgrades, quest proof and penalties, six-member squads with operational roles, rare dragons with companion/support/combat variants, private solo/squad story quests, open-world and repeatable quests, camera switching from first to third person with rotation, sanctioned tournaments and illegal player killing.

All named lore, formulas, interface details, balancing and rules below are assistant proposals pending approval. This is the long-term target, NOT the first build. Public repository: retain only high-level lore and mechanics here; do not commit secret plot twists, private assets or credentials. No implementation or validation has occurred.

## 1. Isekai arrival and player identity

Approved direction: multiple player-selectable origins with distinct backstories converge at a celestial guide encounter; ancient celestial entities are finite and non-divine. Race and class selection occur in character creation. Proposed origins include reborn, summoned and rift-touched; see [WORLD_LORE.md](WORLD_LORE.md). Why the crossing occurred remains a narrative mystery. The guide teaches class selection, map/dimensions, magic, laws and guild customs. Player creates appearance/name, chooses starter class after an advisory assessment, receives a class weapon, starter skills and one balanced personal skill, allocates starting attributes and chooses one balanced starting enhancement. Unique racial abilities, attributes and racial evolution, extensive customization, optional class-specific training and contextual respawn penalties are Director requirements. See [CHARACTER_CREATION.md](CHARACTER_CREATION.md); five character slots are provisional. A recurring guide can explain newly discovered world rules. Avoid forced lengthy exposition; provide replayable lore and practical tutorial. Exact death/summoning/reincarnation premise and lore names require approval; popularity is not audience-tested.

[Civilization Systems](CIVILIZATION_SYSTEMS.md) adds living NPC settlements, neutral service buildings, multi-floor dungeons and clans separate from NPC guilds and squads; excludes gods/divine characters and religiously identified buildings/symbols while retaining fantasy magic.

## 2. Dimensional universe

[Worldbuilding & Mythology](WORLD_LORE.md) defines the approved cosmology direction, draft realms, politics, races, magic sources, story and dragon taxonomy.

A persistent identity spans a central world and its numerous connected realms, each with distinct sky, terrain, architecture, magic, inhabitants, monsters, resources, laws and story arcs. The starting mortal realm includes an empire, kingdoms, towns, guild halls, gates, forests, grassland, caves, lakes, ponds, rivers and roads. Proposed later archetypes: celestial sky realm, corrupted abyss, primordial creature realm and unstable fractured dimension. Gate travel requires appropriate milestones/discovery; some locations have requirements but shared starter spaces remain accessible. Long-term open-world feel is achieved via bounded streamed regions and zone servers; seamless transitions are an aspiration, not a scale promise.

### Shared vs private content
- Shared zones: other adventurers visible, public exploration, ordinary encounters, public world quests, social and permitted PvP.
- Private story instance: solo or the invited squad only (max 6), isolated from unrelated players, with its own NPC and encounter state. No outsiders or random invasions. PvP disabled by default.
- Shared story checkpoint: joining eligibility, leader checkpoint selection, synchronized choices, personal quest state, replay without duplicate first-time rewards, reconnect and abandoned-session recovery. Proposed: each player must meet prerequisites for progression credit; helpers may join eligible replay and earn a limited helper reward; exact branching/vote rules open.
- Personal identity and inventory persist across zones. The main narrative must remain playable solo; cooperative encounter scaling tested separately.

## 3. Class system

Director roster includes at least eight archetypes; more classes may be designed later. Class selection occurs during celestial onboarding. Each class has distinctive weapon categories, resource mechanics, skills, defense and utility. Proposed examples (not fixed):

| Class | Weapon family | Combat role | Example ability |
|---|---|---|---|
| Warrior | Greatsword, axe | Sustained melee | Cleaving strike |
| Tank | Heavy shield, mace | Guard and protection | Intercept damage |
| Healer | Staff, relic | Sustain and cleanse | Healing field |
| Summoner | Grimoire, focus | Controlled summons | Call spirit |
| Mage | Staff, wand | Elemental ranged damage/control | Arcane burst |
| Knight | Sword, shield, lance | Disciplined melee/support | Guarded charge |
| Assassin | Daggers, short blades | Mobility, burst | Shadow step |
| Archer | Bow, crossbow | Precision ranged | Piercing shot |

Differentiate Knight (balanced frontline/support) from Tank (dedicated protection) and Warrior (damage). Avoid class labels that become identical mechanically. Weapon restrictions, armor rules, specialization, hybrid classes, respec and progression paths require explicit balancing. Every foundational class has branching evolutions (Director requirement), with advanced abilities granted or transformed by evolution rather than independent late class selection. Knight branches include Paladin, Death Knight and Dragon Knight; Healer includes a Necromancer branch. See [Class Ascension](CLASS_ASCENSION.md) for the lineage model, proposed trees and scope gates. No need for eight classes to prove the first slice.

### Ability types
- Core class actions: basic attack, defensive action and equipped class skills.
- Active skills: manually aimed or targeted, cooldown/resource cost, windup and recovery.
- Channeled/cast skills: require time; cancellation/interrupt rules explicit.
- Personal skills: rare or earned individual abilities independent of class where compatible; proposed equip limit, visible prerequisites, no permanently unfair randomly assigned power.
- Passives: conditional or always-on effects, no manual cast.
- Ultimate/signature skills: high-impact actions with longer cooldown/charge, if approved.
- Squad synergies: voluntary combinations (e.g. control + area attack, barrier + heal) with windows, clear consent and no mandatory class combination for story completion. Avoid forcing six fixed roles.

See [Magic System](MAGIC_SYSTEM.md) for the proposed Aetheric Arts taxonomy, acquisition, mastery, loadout, cast lifecycle, resistance and squad synergy. The three approved power sources do not require three new resource meters.

## 4. Real-time action combat

Direct movement, aim, attack, dodge, block/defense, skill use, cast times, cooldowns and health/resource costs. Proposed desktop baseline WASD + mouse, camera rotation, hotkeys and adjustable bindings. Aim can use crosshair or ground-target preview; optional soft lock-on if tested. Attack telegraphs, hit feedback, range, line of sight, interrupt and damage rules are explicit. Dodge invulnerability/ stamina, block direction, friendly-fire settings, death/respawn, combat logging and penalties are unresolved.

Server authoritative combat outcomes, movement constraints, projectile/hit resolution, cooldowns, damage, loot and law classification. Client responsiveness via prediction/interpolation after validation. Define collision layers, team relations, targetability, lag behavior and anti-abuse tests before implementation. No numerical balance or network scale claims yet.

### Camera
Long-term first-person and third-person selectable perspectives plus rotate and zoom; elevated/isometric view can remain an optional third-person preset. First-person needs camera collision, suitable weapon/hand assets, animations, UI/aim and accessibility testing. First slice proposes one elevated third-person camera with movement/aim; add rotation and first-person in separate gates. Camera must not create unfair PvP visibility; competitive modes may constrain camera settings.

## 5. Guilds, adventurer credentials and progression

Detailed design: [Guilds & Quests](GUILDS_QUESTS.md) and [First Adventure](FIRST_ADVENTURE.md); current values/rules are drafts, not tested.

The Director requires connected character progression: earned attribute points, player-selected stat allocation and evolution eligibility tied to character level, guild rank, skills and resource capacity. See [Character Progression](CHARACTER_PROGRESSION.md) for the proposed eight attributes, HP/MP/SP and ascension checks.

Separate character level (growth), class mastery (skill access, proposed), adventurer rank (verified guild standing), and reputation/law status (conduct). Do not require four grinding tracks; use transparent promotion milestones.

Rank tiers in ascending order: H, G, F, E, D, C, B, A, S, SS, SSS. Proposed minus/base/plus subdivisions in ordinary tiers H–A (e.g. B- -> B -> B+); S/SS/SSS are exceptional tiers without subdivisions initially. Exact H entry subdivision, promotion thresholds, demotion and S-tier trials TBD. Ranking must reflect verified accomplishments, not XP alone. No automatic rank loss from unrelated deaths.

Guild services: registration, quest boards, proof submission, rank exams, rewards and reputation. Player credentials can display guild badge, rank insignia, titles, medals, squad emblem and optional legal status. Distinguish achievements (medals) from moderation/legal flags. Tags may identify squad, affiliation or titles; do not reveal private data. High ranks unlock appropriate contracts, gates and prestige, not guaranteed combat wins.

## 6. Quests, proof and story

Quest state, proof, dungeon contracts, rewards and replay are expanded in [Guilds & Quests](GUILDS_QUESTS.md).

| Category | Purpose |
|---|---|
| Main story | Chapter progression in private solo/squad instances |
| Side/world quests | Local stories, exploration, NPC tasks in shared or private zones |
| Guild contracts | Hunts, gathering, escort, investigations with rank and proof |
| Daily/rotating | Optional recurring activities, predictable reset rules |
| Static/limited | One-time or limited completions (e.g. three), explicit scope/reset |
| Hidden/discovery | Clues, ruins, chests, rare abilities or dragon leads |
| World events | Cooperative public encounters, later expansion |
| Competitive contracts | Sanctioned duels or tournaments, later expansion |

Proposed lifecycle: available -> accepted -> active -> objective met/proof issued -> turn in -> rewarded -> archived or cooldown; failed/abandoned/expired branches with explicit rules. Quest record includes requirements, prerequisites, repeat policy, time limit (if any), eligibility, location, objectives, proof type, rewards and disclosed penalties. Server verifies objective and creates quest-bound evidence token or proof record (monster trophy, sealed report, recovered artifact, witness confirmation). Proof cannot be forged, transferred or claimed twice unless designed as a separately validated group hand-in. Squad credit based on eligibility and contribution/presence rules, not killing blow alone.

Rewards: currency, chests, items, equipment, materials, scrolls, XP, skills, reputation and narrative unlocks. Separate shared loot policy from private rewards. Chests and rewards must be server-owned and idempotent. Daily/limited completion caps tracked with explicit reset time; no penalty merely for missing a daily.

Quest punishment proposals: no reward on failure, retry cooldown, loss of a disclosed contract deposit for optional high-risk contracts, or limited guild reputation loss for repeated serious breaches. No unexpected inventory wipe, permanent story lockout or punitive disconnect by default. Allow retry/reconnect grace, and distinguish failure, voluntary abandonment and misconduct. Story checkpoints recoverable.

## 7. Squads

Squad/clan separation, room permissions and future law are expanded in [Social & Multiplayer](SOCIAL_MULTIPLAYER.md).

Maximum six players including leader. Persistent squad identity and emblem are long-term proposals; first slice supports a two-player party under this cap. Guild is a separate larger institution (NPC guild system first, player-created clans later).

Management/coordination roles (may overlap with combat roles):
- Leader: membership, invitations, encounter start and captaincy.
- Strategist: plans routes, marks targets, suggests tactics.
- Attacker: damage coordination.
- Defender: protection and threat management.
- Supporter: healing, buffs, control and logistics.
- Optional flexible sixth slot, no mandatory role quota. A player can fulfill more than one role; class is not the same as assignment.

Squad workflows: invite/accept, leave, kick, leadership transfer, ready checks, shared markers, objectives and permitted loot policies. Proposed safeguards against kick-before-reward and disconnect loss; private stories remain isolated. Squad tournaments, rankings, emblems and rivalries later. No automatic collective criminal penalty for one member's action; accomplice liability only for verified participation, subject to rules.

## 8. Dragons and mythical companions

Bond and creature design is expanded in [Creatures & Dragons](CREATURES_DRAGONS.md).

Dragons are rare meaningful encounters, not common starter pets or guaranteed paid rewards. Long-term acquisition: rare quest chains, helping a dragon, discovering a hatchling/egg or completing a bond trial. Hostile adult/mythic dragons remain distinct from tameable young companions. No guaranteed taming of every dragon.

Proposed companion functions:
- Cosmetic/non-combat: follows, sits, emotes; no combat advantage.
- Utility/support: healing, buffs, detection or exploration help, balanced cooldowns.
- Combat: joins battle with limited independent actions, commands and ability costs.
- Legendary encounter: boss/story creature; not necessarily tameable.

Bond, temperament, life stage, element, rarity and abilities are candidate attributes. Proposed one active gameplay companion per player initially, visual/AI budget per squad and competitive restrictions. Companion actions follow owner legality, targeting and friendly-fire settings; no evasion of PvP rules through pets. Growth/evolution, riding, flying and breeding are later candidates, not promises. Asset license, originality, rig and animation feasibility are major gates.

## 9. Law, PvP, friendly fire and social identity

Players may be friendly, neutral, rivals or hostile; sanctioned PvP and criminal PvP are different rulesets. NPC interaction includes quests, dialogue, trade later, and combat against eligible NPCs. Do not make essential story/quest NPCs permanently killable in shared instances; use protected services, respawn or private consequences to avoid blocking others.

| Context | Proposed policy | Law outcome |
|---|---|---|
| Sanctuaries/guild hubs | Player damage disabled; critical service NPCs protected | None |
| Regulated duels | Mutual consent, explicit rules and boundary | Legal |
| Arena/tournament | Opt-in solo or squads, match-specific friendly fire | Legal |
| Designated contested zones | Clear entry warning and permitted engagement rules | Legal only within declared rules |
| Ordinary world outside safe zones | Illegal hostile attacks only where designated, not starter areas | Unlawful aggression / PK if qualifying kill |
| Private story | Party/co-op only; PvP off by default | None |

Friendly fire is an explicit mode, disabled by default for ordinary co-op and story; competitive rules or consenting group settings may enable it. Accidental friendly damage, lawful retaliation, duels and criminal attacks must not be conflated. Proposed law state: neutral -> aggressor -> wanted/player killer (qualifying unlawful kill) -> recovery via cooldown, bounty, restitution or other approved rules. Marking may include nameplate symbol, wanted notice, guard reaction, access restrictions and lawful bounty contracts. PK flags are per verified player; organized squad crime may produce a distinct squad notoriety marker only with verified participation. NPC law response depends on NPC category, region and circumstances. Exact attack/kill intent, self-defense, repeat offenses, redemption, penalties and safe-zone transitions need specification before any public PvP. Guardrails: anti-griefing, newbie protection, spawn protection, combat-log handling, no offline killing, anti-collusion bounty/reward rules and moderation/reporting. Do not allow arbitrary permanent loss of another player's progress. No harassment as a game mechanic.

Competitive long-term: consensual 1v1, small-team and up-to-6v6 squad matches, brackets/seasons, medals, ranking separate from guild rank, fair matchmaking and normalized/gear-based modes to be decided. No PvP in initial slice.

## 10. Progression and content cadence

Shops, equipment and blacksmiths are detailed as future systems in [Economy & Equipment](ECONOMY_EQUIPMENT.md).

Main chapters unlock subsequent quests and dimensional travel; side activities permit exploration without making the main narrative a daily grind. Separate character growth, skill unlocks, equipment and quest reputation. Optional recurring contracts and new authored content are future cadence, not automatic generation or a promised live schedule. Solo and squad story paths must both be viable. Preserve story state per player across private sessions.

## 11. Release boundaries

| Area | Vertical slice | Later expansion (not a promise) |
|---|---|---|
| Origin | Minimal onboarding and class choice | Celestial scene, custom creator, full story |
| World | One town + forest | Multiple worlds, gates, empires |
| Combat | Real-time move/aim/basic attack, one skill and dodge or block as feasible | Full roster, channels, synergy, both defensive actions |
| Camera | One elevated third-person view | Rotate/zoom, conventional third-person, first-person |
| Squad | Two simultaneous players; cap model 6 | Full six-player encounters/roles |
| Quest | One complete proof/reward loop, private story prototype after baseline | Chapters, daily, limited, dynamic events |
| Rank | Minimal rank display or promotion proof | All H–SSS ranks/subgrades |
| Dragon | One licensed animated encounter OR companion | Rare acquisition, multiple types and bonds |
| PvP / crime | Excluded | Legal duels, arenas, contested zones, PK law |

Keep master PLAN scope ceiling and G0 gate. No implementation until essential combat/control/camera, world/quest boundaries, asset feasibility, budget and test plan are approved. Build and test one system at a time; six-player, PvP and first-person each require separate acceptance gates. Architectural foundations should accommodate later systems without implementing speculative infrastructure.

## 12. Next decisions

1. Approve reincarnation/summoning premise, celestial guide and world tone (names and secret lore later).
2. Decide class selection permanence, personal skill access and respec.
3. Choose control bindings, aim model, combat pace, dodge/block and starting camera for slice.
4. Define guild rank subgrades and promotion rules, quest proof and failure rules.
5. Approve private story party eligibility and progression/replay rules.
6. Define PvP zone/legal matrix, friendly fire, NPC target categories and crime/redemption before competitive implementation.
7. Approve first dragon type and acquisition story; test rig and asset rights.
8. Set budget, target hardware, audience and acceptance criteria; no purchases without approval.

Record final decisions in GDD and PLAN; maintain detailed domain specifications before coding.
