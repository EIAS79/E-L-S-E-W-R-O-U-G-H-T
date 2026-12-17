# Elsewrought — Creatures, Dragons & Companion Systems

Version 0.1.0-draft | 2026-12-17 | P1 — Creature ecology and mechanics
[World lore](WORLD_LORE.md) · [Combat](COMBAT_SYSTEM.md) · [Class ascension](CLASS_ASCENSION.md) · [Civilization](CIVILIZATION_SYSTEMS.md) · [Master plan](../PLAN.md)

## 1. Approved vision and guardrails
Director requirements: multiple dragon species from animal-like drakes to exceptionally powerful primordial dragons; rare discovery quests and bonds; young tameable companions; cosmetic, support and combat variants; meaningful connection to Dragon Knight evolution. Dragons are not interchangeable collectibles. Named species, growth thresholds, rarity distribution and mechanics below are proposals. Do not copy Dragon Mania Legends art, names, unique designs or icons. The Director excluded gods/divine characters and religiously identified symbols, not fantasy creatures, spirits, life/death magic or summoning. Primordial dragon = exceptionally old/powerful finite mythical creature, not a deity.

## 2. Creature taxonomy, independent axes
- **Ecological family:** beast, drake, dragon, spectral creature, construct, humanoid hostile, rift-born etc.
- **Species:** authored biology, habitat, attacks, weaknesses, social behavior, possible growth.
- **Life stage:** hatchling, juvenile, adult, elder; not every species follows identical stages.
- **Intelligence:** animal, clever, sapient/sentient; species and age may vary, with ethical story consequences.
- **Encounter role:** ambient wildlife, neutral NPC, hostile mob, elite, boss, companion or story ally.
- **Affinity:** optional school/element combination; not identical to species rarity.
- **Rarity:** encounter/acquisition rarity, separate from combat power and intelligence.
- **Bond category:** cannot bond; can tame; cooperative pact only; non-combat friendship. Never guarantee taming any boss.
- **Access:** zone/gate/quest or progression requirement; can be discovered without immediate ownership.

Proposed dragon families: wild drakes (animal-like); lesser dragons (some eligible young companions); true dragons (often powerful or intelligent); ancient dragons (exceptional individuals); primordial dragons (rare narrative entities, not owned by default). These are categories, not an automatic evolution chain.

## 3. Creature encounter contract
Author each monster with stable id, model/rig/animation, senses, movement, collision, aggro radius, leash, target priority, attack warning and recovery, range/LOS, damage types, HP, defense, effects/resistances, loot/proof rules, reset and respawn conditions. Separate NPC narrative information from server combat state. Enemies respect safe towns, story instance permissions, disconnect cleanup, vertical height checks and navmesh boundaries. Loot and quest proof are server-issued; no multiple rewards for repeated defeat events.

First monster Mossfang is a working placeholder from COMBAT_SYSTEM; it is **not** a dragon. A dragon should not be made an easy disposable tutorial mob to satisfy a quota. One animated dragon encounter **OR** a companion demonstration is the maximum first-slice creature integration goal **after** combat and quest stability. If asset licensing/rigging fails, hold the dragon milestone without claiming it is implemented.

## 4. Bonding and acquisition
Potential authorized flows:
1. Quest reveals habitat/clue and confirms species/story context.
2. Player completes meaningful help, investigation or controlled nonlethal encounter.
3. For eligible animal-like species, taming/trust progresses through clear tasks; for sapient dragons, a voluntary pact or cooperative relationship, not forced ownership.
4. Server verifies bond eligibility, quest flag, character ownership, available active slot and proof.
5. Character receives a unique bond record and optional companion; cannot claim twice through reconnect or alternate clients.
6. Player chooses cosmetic/support/combat role only where species supports it; no implicit power from paying for the creature.
7. Upkeep, training and growth if added must not become mandatory chores that punish absence.

Rare acquisition should require mastery/discovery, not a blind randomized lifelong disadvantage. Mythic story bosses need not be bondable. An earned dragon bond can contribute to Dragon Knight advancement, but **another meaningful route** must exist if the quest was missed or species is time-limited, preventing irreversible lockout. Ordinary racial Drakari progression is separate from dragon ownership.

## 5. Companion rules
Long-term candidate **one active gameplay companion per character**; inventory may contain additional inactive bonds without simulating them. Cosmetic: follows, sits, emotes, no attack. Support: bounded heals, scouting, buffs or exploration utility. Combat: constrained attacks with cooldown, range, command/stance and maximum entity update budget. Summoner class entities are related but not identical: explicit per-player **combined controlled-entity budget** (companion + summons), preventing an army per player. Exact cap and ability slot rules TBD.

Commands: follow, stay, assist permitted target, passive, recall; complex tactical AI later. Companion actions have owner character_id, source entity_id, team/zone/legal policy and timeouts. Never attack protected NPCs, illegally bypass private story roster, loot without validated eligibility, damage allies with friendly fire off or teleport past dungeon restrictions. Owner disconnect/defeat causes defined passive/despawn behavior; reconnect restores bond but not duplicate entity. If a companion contributes to boss proof, attribution links to the actual owner and participation threshold; companions do not independently claim items/ranks. Competitive arenas may disable or normalize companion bonuses.

## 6. Growth, traits and evolution
Species-specific growth can unlock appearance, skills and new roles through bond milestones or quests. No automatic hatchling -> primordial. Proposed factors: approved species progression, level/bond rank, care/trust choices, learned skills and authored trials; prohibit unlimited repeated item use to farm affection. Rare branching transformations must remain achievable, clearly telegraphed once discovered and compatible with existing animations/rigs. Permanent pet loss on normal death not proposed. Mounting, flying, egg breeding, inherited stats and marketplace trading are deferred and must not be promised at launch. Unique dragon visuals require original or properly licensed assets.

## 7. Data model and anti-abuse
CreatureDefinition/version, SpawnDefinition, EncounterInstance, CreatureState, BondDefinition, CharacterBond (unique source/quest key), CompanionLoadout, GrowthMilestone, CommandState and RewardLedger. Spawn/AI/hit resolution server authoritative. Separate persistent bond identity from ephemeral world entity; stable owner identity, versioned state and idempotent claim. Validate species compatibility, cap, duplicate bond, transfer policy, pathing, ability budgets, damage and faction rules. No client-authoritative pets. Rate-limit commands; bound CPU and bandwidth in six-member squads.

## 8. Implementation sequence and acceptance
M2/M4: first enemy combat and AI. M6: one licensed dragon animated encounter OR simple companion following, never simultaneously unless budget proves feasible. Later: one eligible companion with follow/stay/recall, basic ability and persistent bond; then one genuine quest-based acquisition and one Dragon Knight progression test, then additional species. Acceptance: navmesh/leash, telegraph, disconnect, entity cleanup, duplicate bond/loot, wrong owner, protected NPC, six-member performance, rights records and consistent reconnect. No final companion economy or breeding before the base game works. Skill/release gate in PLAN unchanged.
