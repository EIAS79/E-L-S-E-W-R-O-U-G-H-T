# Elsewrought — Magic & Power System

Version 0.1.0-draft | 2026-12-13 | P1 — Magic and abilities
[GDD](GDD.md) · [World lore](WORLD_LORE.md) · [Character creation](CHARACTER_CREATION.md) · [Character progression](CHARACTER_PROGRESSION.md) · [Class ascension](CLASS_ASCENSION.md) · [Master plan](../PLAN.md)

## 1. Authority, purpose and scope

Director-approved foundations: natural mana, aetheric energy and dimensional energy; real-time action combat with aim, attack, dodge, defense, casting and cooldowns; class weapons and skills; personal skills; one balanced starter personal skill and chosen starting enhancement; racial abilities and independent racial evolution; class evolution connected to level, guild rank, skills, attributes and permanent resource capacity; rare branches hidden until discovery; solo/squad play and future lawful/unlawful PvP.

Aetheric Arts is the proposed umbrella term for magical techniques. All names, schools, mechanics, formulas, rarity labels, sample spells and numeric values in this document are delegated assistant design proposals, not playtested balance or final canon. No code, assets or gameplay tests have been produced. Public repository: no secret branch requirements, unreleased plot revelations, credentials or restricted assets. PLAN's first playable scope and G0 remain controlling.

The Director clarified that gods, divine characters and religiously identified symbols/buildings are excluded, but magic, including life/death, spirits and summoning, remains intact. Aetheric Energy replaces the former divine source label; all ordinary fantasy mechanics remain. See [Civilization Systems](CIVILIZATION_SYSTEMS.md).

## 2. Separate five concepts

- Source: where magical energy originates (natural mana, aetheric energy, dimensional energy).
- School: what the technique manipulates (fire, life, spatial, etc.).
- Damage type: how a particular damage component is mitigated (physical, elemental/magical or explicitly defined special type). Healing, movement, buffs and control need not deal damage.
- Skill ownership/category: weapon/class, racial, personal, companion, enhancement-derived or encounter/NPC ability.
- Resource: what is spent or required at cast time (HP, MP, SP or a later explicitly approved class resource).

Source is not a damage type, school is not a resource bar, rarity is not power, and class/race does not grant every spell in a school. A physical weapon may carry magical damage; an aetheric ability may be a physical shield; a dimensional skill may be utility rather than damage. Use stable IDs and explicit tags, not inference from spell names.

## 3. Three power sources

Natural Mana: life/environment energy; common magical foundation, weapon enhancement, elemental spells, healing and enchantment.
Aetheric Energy: fictional natural energy channeled through techniques, resonant materials, crystals and artifacts; supports protection, restoration, purification and other effects. It is not sourced from gods or divine characters.
Dimensional Energy: boundary/rift energy; spatial movement, anomalies, unusual personal skills and rare techniques. It is not automatically more powerful, and requires authored access/cost/constraints.

Most abilities consume existing MP or SP; aetheric/dimensional access can be a prerequisite, passive condition or specific skill effect rather than an extra meter. Class-specific gauges may be added only if they materially improve gameplay and are tested. Do not require all players to manage three magic pools. Natural, aetheric and dimensional sources may coexist in one technique, but each cost and effect must be explicitly defined. Primordial/celestial beings and dragons can possess powers beyond playable limits; lore scale does not authorize unlimited player abilities.

## 4. Schools and affinities (proposed)

| School | Main gameplay function | Example |
|---|---|---|
| Fire | Direct damage, burning, pressure | Ember Lance |
| Water/Ice | Slow, frost, area control | Frost Bind |
| Earth | Terrain-themed defense, barriers | Stone Ward |
| Wind | Mobility and displacement | Gale Step |
| Lightning | Burst and interruption | Spark Jolt |
| Light | Protection and purification | Radiant Aegis |
| Life | Healing and regeneration | Mending Pulse |
| Shadow | Concealment, curses, debuffs | Veil Mark |
| Death | Decay and life transfer | Grave Touch |
| Spatial | Bounded repositioning and dimensional utility | Rift Step |

Arcane is a proposed general tag for raw or unaligned magical techniques; not an eleventh independent mastery tree for now. Water and ice share a school initially; additional divisions require a genuine design need. Physical and draconic describe delivery/heritage, not automatically separate elemental damage schools. Mixed schools or neutral abilities are permitted. These names are placeholders, not unique-name/trademark clearance.

Affinity represents learned aptitude or a bounded modifier to compatible techniques, not exclusive ownership or automatic access. Race/class can grant starting tendencies and explicit techniques, while training, equipment and quests can develop compatible affinities. Do not permanently lock a player's element at creation. Propose at most two meaningful affinity specializations equipped/active initially when the system is implemented; exact switching, progression, caps and whether to use separate mastery values remain open. Avoid stacking multiple unconditional damage bonuses. Class compatibility and race-specific ability access still apply. No school automatically counters another globally; authored enemies may have visible, bounded weaknesses/resistances.

## 5. Ability ownership, learning and rarity

| Category | Acquisition / availability |
|---|---|
| Basic weapon action | Starter weapon/class; essential action |
| Class skill | Class progression, trainer, skill points or ascension; class eligibility |
| Racial ability | Race or racial evolution; independent of class |
| Personal skill | One balanced starter; later discoveries, quests, training and scrolls |
| Starting enhancement | One chosen balanced gift at creation; passive/situational proposed |
| Companion/summon skill | Owned or granted entity; explicit command/autonomy rules |
| Encounter ability | Authored NPC/boss/environment; not automatically player learnable |

Learning flow: discover skill -> preview requirements and effect -> qualify -> acquire once -> equip if compatible -> practice/upgrade -> optionally transform through approved evolution. Acquisition routes: trainer, character/class milestone, verified quest, scroll, relic research, creature pact or ascension trial. A dropped scroll is not automatic ownership; decide consumable versus unlock and validate once. Do not award rare starter jackpots. Ordinary branches show names/requirements; undiscovered rare/secret branches show non-spoiling hints where appropriate. Critical hidden metadata belongs in restricted content when available, not public repo or shipped client assets. Never require leaked knowledge or arbitrary luck for main story progression.

Proposed rarity labels: Common, Uncommon, Rare, Epic, Legendary, Mythic. Rarity means scarcity or acquisition complexity, not a universal damage multiplier. Common skills must remain relevant and rare skills may emphasize utility, unusual trade-offs or specialization. Ultimate is a category of high-impact action, not a rarity. Guild rank H–SSS is independent. No requirement to add gacha, paid rolls or rarity-dependent permanent advantage.

Skill progression: use a small bounded mastery ladder (illustrative I–V) and/or skill points, not another full XP economy for every spell. Class mastery may be a summary of meaningful skill milestones instead of a separate mandatory grind. Training, quest achievements and meaningful combat can earn progress; no farming invulnerable targets, allied self-damage, training resets or repeated trivial casts for durable rewards. Mastery can unlock alternate effects, efficiency or modest improvement with trade-offs. Rank, level, required learned/mastered skills and permanent attribute/resource thresholds connect to class ascension; racial evolution remains separate. Exact mastery thresholds, point grants, respec, scroll economy and skill caps TBD.

## 6. Loadout and skill presentation

Proposed long-term active loadout: basic attack, defense/dodge, four class ability slots, two personal ability slots, one racial slot, one ultimate slot (when unlocked), plus separate companion controls where needed. These are maximum candidate categories, not required hotkeys or a final UI. Enhancements generally passive; avoid activating too many buttons. First slice: basic attack, one distinctive class skill and defensive movement/action as feasible; one fixed personal skill only if within capacity. No ultimate, full loadout, summoning or elemental combo requirement.

Each learned skill card shows name, ownership/category, source/school, target shape, resource cost, cast time, cooldown, duration, range, effect, mastery/requirements, PvE/PvP restrictions and compatibility. Use plain-language tooltips plus exact stats on expansion. Show actual configured controls, accessibility options and clear unavailable reasons. Active loadout changes at safe locations/out of combat under proposed rules; cooldowns cannot be reset by unequipping/re-equipping.

## 7. Casting lifecycle (proposed contract for COMBAT_SYSTEM)

Input/aim preview -> server validates intent -> windup/cast -> commit/release -> hit/effects -> recovery/cooldown. Instant abilities may have zero cast time; cooldown remains independent. Channels reserve or consume resource according to declared periodic costs, with stop conditions. Cast time is preparation, cooldown is reuse delay, recovery is brief action commitment. Keep visible telegraphs and client feedback for responsiveness.

Validate ownership, loadout, eligibility, resource, cooldown, control state, target, range, line of sight where appropriate and zone/team/friendly-fire rules. Proposed for ordinary single-cast skills: reserve resource on accepted cast, consume at release and start cooldown at commit; pre-release interruption refunds reservation and may apply a small bounded interruption lockout if specified. After release, cost/cooldown remain even if target dodges or cast misses. Channel ticks consume explicitly declared amounts; cancel future ticks when interrupted. Resource reservation prevents concurrent overspend. Cooldown changes do not create negative intervals or permanent stun loops. Exact lockout, prediction, latency tolerance, animation, dodge, block and collision details belong in COMBAT_SYSTEM.md. Never let client-reported hits, cooldowns or resource values decide outcomes.

## 8. Resources and attributes

Keep HP/MP/SP under CHARACTER_PROGRESSION.md. INT primarily influences offensive spell power; WIS primarily influences mana capacity, healing and efficiency; STR physical output; VIT health; DEF physical defense; AGI mobility/attack responsiveness; DEX precision/critical mechanics; END stamina. Exact mapping and caps are proposed. Magic resistance is a derived stat (gear/passives/approved attribute contributions), distinct from DEF physical mitigation; do not make every stat scale everything. Costs, cooldown modifiers, regeneration and resistances bounded. HP-cost abilities require explicit safety/kill policy and cannot farm mastery by self-harm or friendly abuse. No new universal aetheric or dimensional attribute.

Permanent maximum HP/MP (and relevant SP), not current resource or temporary gear/buffs, are proposed for evolution eligibility. Resource changes clamp to maxima without granting free refill through swapping; state recovery rules are explicit. No formula is final until tested.

## 9. Damage, resistances and healing (illustrative)

Separate damage components by type and school; apply attacker modifiers once, target mitigation once and shields according to declared rules. Illustrative positive-resistance curve: reduction = R/(R+100), R >= 0. If base magic damage 120 and resistance 50, reduction 1/3 and damage 80 before shields/other effects. R=100 yields 50% reduction. Constant 100 and formulas are placeholders. Define separate bounded vulnerability multiplier (e.g. maximum +25% proposed) rather than feeding negative values into this curve. No generic player immunity from stacking; named encounter immunities must be telegraphed with alternative actions. Round once at documented step; no negative damage, divide-by-zero or excessive modifiers. Exact armor curve, resistance caps, shields, crit order, multi-hit, rounding and PvP coefficient TBD. Physical damage uses physical mitigation; magical component uses corresponding magical/elemental mitigation. Do not double-mitigate unless explicitly designed.

Healing is a separate effect with HP cap and clear target/team eligibility, no automatic overheal shield. Do not reward healing that did not restore real missing HP for mastery/credit. Damage-over-time, healing-over-time, shield, slow, root, stun, silence, mark and cleanse require duration, stack limit, refresh/replace policy and removal rules. Control resistance/diminishing returns and competitive caps prevent endless crowd control. First slice direct damage and one readable effect only as feasible; no giant resistance matrix.

## 10. Squad synergies and elemental reactions (future)

Use explicitly authored combinations, not unrestricted element multiplication. Examples: Water/Ice setup + heavy weapon hit -> Shatter; Wind + Fire -> bounded flame spread; Earth barrier + Light -> fortified barrier; Shadow mark + physical precision hit -> tactical opening. Each reaction defines eligible target, contributor, timing, consumption, max trigger frequency, effect, zone policy and reward attribution. Distinguish ally synergy from friendly fire. Only approved skills participate; avoid infinite reaction chains, self-trigger loops, excessive bonus scaling or mandatory class compositions. Support and solo alternatives remain viable; squad size max six. Test one combination only after single-player abilities and two-client combat stable, then scale. Companion and summon abilities obey owner targeting/law rules and budgets; no bypass of resource or reaction limits.

## 11. Forbidden magic, dimensional risk and law

Forbidden is an in-world legal/social classification, not a synonym for dark or death magic. A necromancer or Death Knight can remain lawful. Regional restrictions and actual actions determine legal consequences; NPC dialogue/reputation may reflect local attitudes, not arbitrary automatic PK. Proposed high-risk spells may cause bounded instability or self-cost, clearly disclosed. No random irreversible corruption, forced class/race change or loss of character. Spatial abilities cannot bypass locked gates, private story membership, protected hubs, collision constraints or PvP restrictions. Illegal use of any school follows future LAW_AND_PVP rules; keep critical NPC services and beginner safety. No public PvP in slice.

## 12. Worked first-kit candidate and scope

Recommend Knight as first implemented class (not owner-confirmed final choice): shared humanoid rig, sword/shield, basic aimed sword strike, Guarded Strike as distinctive skill (physical damage + brief self-protection if feasible), dodge or block as feasible, optional fixed personal Second Wind. No new spell school tree required. Test explicit cost/cooldown and one readable effect before adding a Mage sample or Paladin evolution. Alternate Mage sample for later: Ember Lance (aimed projectile, MP cost, cast time/cooldown, direct fire damage). Numeric costs/damage/durations not approved; set in upcoming combat specification after reference stats are chosen. Use same ability lifecycle for physical and magical actions. No full class/evolution roster, rare skills, elemental reactions, companion combat, multiple dimensions, public PvP, full magic resistance tree or high-cost effects in first playable slice. Keep one town/forest, one enemy, two clients, proof/reward and persistence as PLAN requires. One dragon encounter OR companion remains separate slice scope ceiling.

## 13. Data definitions and acceptance

Proposed versioned content records: ability ID, category/owner eligibility, tags, school/source, learned requirements, equip rules, targeting/range/shape, cast/recovery/cooldown, costs/reservation, effect components, duration/stack policy, valid contexts, reaction rules, mastery/evolution links, animation/VFX/audio asset IDs and accessibility metadata. Separate public presentation from restricted discovery/award logic; server owns all eligibility, timing, resources, hit resolution, effect application and reward/mastery grants. Persist learned skills/loadout/mastery, not ephemeral projectiles; cooldown persistence policy TBD. Reconnect and zone transfer cannot reset restricted cooldowns or duplicate rewards. Define data-driven validation and migration before coding; no external AI or paid magic service required.

Acceptance plan (not executed): correct learn/equip gating; exact resource conservation and reservation/refund; cooldown, miss, interrupt and channel cases; range/LOS and team/zone rules; bounded resistance/crit/effect math; shields and healing cap; expiry/stack/cleanse; valid mastery once; no duplicate claims; ascension permanent capacity; reconnect/cooldown and loadout; accessibility/telegraph; two-client consistent outcomes; later reaction budget/loop checks and competitive balance. Performance/animation/VFX targets in ART_DIRECTION and TEST_PLAN. G0 still closed.

Next: draft first class kit and COMBAT_SYSTEM.md (movement, input, camera, attack/aim, hit/defense, resources, damage, death/recovery, enemy AI and network acceptance), then define first quest and asset feasibility. Practical budget/device/audience remain outstanding. No additional Director decision is required to draft the next specification.
