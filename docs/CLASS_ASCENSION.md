# Elsewrought — Class Ascension

Version 0.1.0-draft | 2026-12-13 | Pre-production
[Game systems](GAME_SYSTEMS.md) · [GDD](GDD.md) · [Master plan](../PLAN.md)

## 1. Director requirement

Every foundational class has branching evolutions. The player chooses a foundational class during celestial onboarding, and advanced classes arise through evolution of that class, not as independent late character creation choices. Explicit examples: Knight -> Paladin, Death Knight or Dragon Knight; Healer -> Necromancer (a possible branch among others). Advanced abilities accompany evolution. The class assessment is advisory; ordinary evolution paths are previewable at creation while rare and secret branches remain hidden until discovery. Racial evolution is a distinct progression axis; see [Character Creation](CHARACTER_CREATION.md). The term Class Ascension, remaining branch names, progression requirements and precise mechanics are proposals awaiting approval.

The Director also requires evolution eligibility to connect character level, guild rank, skills, attributes and health/mana capacity. See [Character Progression](CHARACTER_PROGRESSION.md) for the attribute-point model, resource rules and example prerequisites. Permanent maximum capacities, rather than current HP/MP or temporary buffs, are proposed as the eligibility basis.

Paladin remains a magical protective knight, not a member of a religious order. Necromancer, Death Knight, spirit and life/death abilities remain ordinary fantasy. See [Civilization Systems](CIVILIZATION_SYSTEMS.md) for the narrow no-deity/religious-symbolism boundary.

## 2. Proposed evolution model

Foundational class -> qualifying level, rank, skills, attributes, resources and discovery -> branch trial/quest -> explicit player choice -> evolved class -> advanced abilities and future higher ascensions.

Preserve character identity, narrative progression, inventory ownership, guild rank, medals, squad membership and lawful/criminal status. Compatible foundational skills remain available; evolved branches add or transform skills, weapon options, passives, resources and gameplay. Incompatible equipment remains owned but cannot necessarily be equipped. Evolution changes playstyle rather than merely multiplying damage. Personal skills remain distinct, subject to compatibility and balance.

Proposed progression layers: character level (general growth); class mastery (skill proficiency and evolution qualification); guild rank (verified accomplishments). Avoid redundant grind tracks. A rare evolution requires meaningful achievements and telegraphed prerequisites, not random permanent advantages or arbitrary time gates. Higher ascensions are optional future content, not a launch promise.

## 3. Candidate class trees

| Foundational class | First evolution candidates | Distinctive roles |
|---|---|---|
| Warrior | Berserker; Swordmaster; Warlord | Risk/reward melee; precision counters; offensive squad support |
| Tank | Guardian; Fortress; Rune Sentinel | Ally interception; stationary defense; magical barriers |
| Healer | Lifewarden (proposed neutral name); Spirit Mender; Necromancer | Light-based healing; spiritual restoration; life/death magic and spectral support |
| Summoner | Beastmaster; Elementalist; Spirit Binder | Beast commands; elemental entities; spirit control |
| Mage | Archmage; Arcanist; Spellblade | Powerful spells; arcane control; close-range magical combat |
| Knight | Paladin; Death Knight; Dragon Knight | Light-based protection; cursed melee; draconic bond |
| Assassin | Shadowblade; Phantom; Venomblade | Stealth strikes; evasion/illusions; damage over time |
| Archer | Marksman; Arcane Archer; Ranger | Precision; enchanted projectiles; traps and wilderness utility |

Director specified Knight and Healer examples. All other branches and abilities are assistant proposals. Names are provisional and not trademark-cleared. Necromancer is a Healer lineage that manipulates the boundary between life and death; distinguish its life-transfer, resurrection-themed or spectral support from the Summoner's command of creatures. Death Knight is primarily frontline combat, not a duplicate Necromancer. Dragon Knight requires a meaningful draconic achievement; owning a specific rare pet should not create a permanent pay/luck gate. Exact requirements and alternative qualification routes TBD.

Candidate higher ascensions for Knight: Paladin -> Celestial Sentinel; Death Knight -> Dread Sovereign; Dragon Knight -> Dragon Sovereign. These names and depth are illustrative only.

## 4. Evolution and skill rules (proposed)

[Magic System](MAGIC_SYSTEM.md) defines draft skill ownership, affinities, learning, mastery and transformation; power-source or school affinity is not automatic eligibility for a class branch.

- Each evolution has a stable class lineage identifier, parent, prerequisites, granted/transformed abilities, permitted equipment, resource rules and trial definition.
- Skill evolution may change targeting, area, effects, cooldown, cast time or utility; balance trade-offs prevent strictly dominant branches.
- Example: Knight's Guarded Strike may become Radiant Guard (Paladin; protection), Grave Strike (Death Knight; life-drain) or Wyrm Strike (Dragon Knight; draconic effect). Exact stats TBD.
- Progress preview shows choices, role changes and requirements; hidden paths have discoverable clues and predictable eligibility.
- Only one active evolved branch per character at a time initially. Confirm before evolution, no forced choice, no automatic branch based on accidental conduct. Respec or retraining policy is open; propose a recoverable path so players are not permanently trapped. No simultaneous cross-lineage class stacking by default.
- All branches must be viable in solo story and cooperative play; support branches need an appropriate solo combat kit. Competitive balance, rare branch access and party synergy require separate testing.
- Evolution is not an increase in guild rank; guild promotion and class advancement have different meanings. PK/crime state is not synonymous with a dark-themed class.
- Class and skill names, prerequisites and branching definitions should be data-driven and versioned. Server verifies eligibility, ownership, trial completion and active loadout; applies evolution atomically and persists it once. Client previews but does not award evolution. Future migration must preserve player ownership.

## 5. Scope and gates

Draconic bond/evolution prerequisites and rarity caveats are expanded in [Creatures & Dragons](CREATURES_DRAGONS.md); advancement service location and gear compatibility in [Economy & Equipment](ECONOMY_EQUIPMENT.md).

[Combat system](COMBAT_SYSTEM.md) proposes the initial Knight kit and candidate class identities; it does not implement or finalize ascension.

Long-term design requirement: all foundational classes have evolutionary branches. First playable slice remains one initial class (up to three under PLAN scope ceiling), one basic attack and one distinctive skill. Do not implement all eight trees or higher ascensions initially. After combat and persistence prove stable, prototype one lineage with two branches and one evolution quest before scaling; test eligibility, skill replacement, equipment compatibility, reconnect, failed/duplicate requests, respec if approved and balance. No code before G0.

Open decisions: required mastery and level milestones; class switch/respec rules; exact number and depth of branches; role of rare quests, dragon bonds and personal skills; exact weapons, skill trees, stats and visual asset requirements. Director must approve the class matrix and detailed rules before implementation.
