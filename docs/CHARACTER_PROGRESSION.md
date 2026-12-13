# Elsewrought — Character Progression & Attributes

Version 0.1.0-draft | 2026-12-13 | Pre-production
[Class Ascension](CLASS_ASCENSION.md) · [Game systems](GAME_SYSTEMS.md) · [GDD](GDD.md) · [Master plan](../PLAN.md)

## 1. Director requirements
Class evolution is connected to character level, guild rank, learned/mastered skills, attributes and health/mana capacity. Players earn points and distribute them among attributes, including strength, intelligence, agility and defense. Starting attributes are determined by class and race plus freely distributable starting points; racial evolution and racial abilities are separate from class ascension. See [Character Creation](CHARACTER_CREATION.md). Exact attribute roster, point economy, formulas, eligibility values and balance remain proposals. No application code exists.

## 2. Connected progression
- Character XP/level represents overall growth; leveling grants distributable attribute points (proposed).
- Attribute allocation changes the build, resource capacity and combat performance; points are not interchangeable with XP or guild rank.
- Skills have unlock prerequisites and may gain mastery through meaningful use/training; avoid incentivizing repetitive artificial skill spam.
- Guild rank H–SSS with subgrades reflects verified achievements and contracts; it is not automatically granted by level.
- Class ascension requires a branch-specific combination of character level, guild rank, skills/mastery, permanent attributes and maximum resource capacity, plus relevant trial or achievement where appropriate.
- Equipment, personal skills, dragon bond and reputation remain separate but may interact with progression. Do not require every system for every branch.
- Proposed skill points are a separate budget from attribute points; exact acquisition, upgrading and branching rules TBD.

## 3. Proposed primary attributes

| Attribute | ID | Function |
|---|---|---|
| Strength | STR | Physical damage and heavy weapon eligibility |
| Intelligence | INT | Spell power and magic damage |
| Agility | AGI | Movement/attack responsiveness and mobility |
| Vitality | VIT | Maximum HP and physical resilience |
| Defense | DEF | Physical mitigation and guard effectiveness |
| Dexterity | DEX | Weapon precision and critical hit potential |
| Wisdom | WIS | Maximum MP, healing and mana efficiency |
| Endurance | END | Maximum stamina and recovery |

Names and effects are provisional. Luck, charisma, perception or other attributes only if they serve a distinct purpose. No mandatory random misses on correctly aimed hits by default; precision may govern spread or weapon-specific benefits instead. Avoid AGI/DEX overlap, VIT/DEF/END overlap and excessive mobility/attack-speed stacking. Use bounded scaling, diminishing returns or caps where justified. Distinguish invested attributes from derived combat statistics.

## 4. Resource model

[Magic System](MAGIC_SYSTEM.md) distinguishes power sources from spent resources and proposes bounded resistance and casting costs. Natural mana, aetheric energy and dimensional power do not imply three separate universal meters.
HP: health, damage and survival. MP: mana, magical skills. SP: stamina, dodge, sprint, block and physical abilities. Class-specific resources may be added later. Maximum values derive from class/level/base attributes and equipment/effects; current values change during play. Regeneration, death, respawn, healing, resource costs and recovery rules TBD. Do not require a player's current HP/MP to stay high to retain evolution or eligibility; use permanent maximum capacity for progression checks. Temporary buffs/equipment swapping cannot satisfy permanent ascension thresholds unless explicitly designed. Distinguish permanent eligible maxima from displayed effective maxima including temporary modifiers.

Illustrative formulas, not balanced: maxHP = classBaseHP + levelGrowthHP + VIT contribution; maxMP = classBaseMP + levelGrowthMP + WIS contribution; maxSP = classBaseSP + END contribution. Damage, armor, magic resistance, critical chance, cooldown modifiers and movement speed are derived stats. Exact coefficients, caps, rounding, regeneration and damage formulas require combat specification and playtesting.

## 5. Point allocation (proposed)
Earn attribute points through level-ups; selected permanent milestone rewards may grant extra points if balanced. Example only: level-up grants 5 points; level 20 starting at level 1 earns 95 points from 19 level-ups, excluding starter/milestone awards. Players allocate whole points, can preview resulting stats and confirm; no overspending. Unspent points persist. Example Knight allocation of 10 points: STR 3, VIT 3, DEF 2, WIS 2; total 10. Separate base, invested, equipment and temporary modifiers. Class-dependent base stats are proposals. Consider a retraining/respec mechanism; validate evolution requirements and avoid accidentally invalidating an earned class. Do not require paid respec. Skill point grants/upgrade costs TBD and distinct from attribute points.

## 6. Illustrative ascension requirements (not final)
All requirements in a branch must pass, unless an explicit alternative route is defined. Example values are placeholders to illustrate different builds, not a balance commitment; validate affordability with the point budget and starter stats before approval.

| Requirement | Knight -> Paladin | Knight -> Death Knight | Knight -> Dragon Knight |
|---|---|---|---|
| Character level | 20 | 20 | 25 |
| Minimum guild rank | D | D | C- |
| Required skill | Guarded Strike mastery 3 | Guarded Strike mastery 3 | Guarded Strike mastery 4 |
| Attribute focus | DEF, WIS, VIT | STR, INT, VIT | STR, END, VIT |
| Permanent resource capacity | HP + MP thresholds | HP + MP thresholds | HP + SP thresholds; MP if relevant |
| Trial | Protection mastery trial | Death magic trial | Draconic recognition |

Numerical attribute/resource thresholds are TBD. No implication that one branch is strictly stronger. Rare requirements should have reliable achievable routes and no permanent luck/pay gate. Show unmet requirements, preserve personal identity/story/inventory/guild rank, and apply advancement only after explicit player confirmation. Acquired class should not disappear from temporary stat changes. Retraining rules must account for permanent prerequisites; propose maintaining earned unlocks and validating current equip/skill access separately.

## 7. Data and acceptance requirements
Server owns XP awards, rank, skill mastery, point balance, allocation, resource calculations and ascension eligibility. Allocate and persist atomically; use nonnegative integers for points, stable attribute IDs, versioned rules and deterministic calculations. Validate spend against balance and allowed stats; reject duplicate reward/spend requests; recompute derived stats on approved changes; clamp current resources to new maxima without creating free healing exploits. Store base/invested/gear/temporary state separately or derive from canonical records; do not trust displayed client values. No formula implementation before detailed rules and G0 approval.

Tests: point conservation, no negative or duplicate spend, reconnect persistence, equipment/buff removal, bounded derived stats, correct rank order and subgrades, skill prerequisite checking, permanent resource checks, successful/failed evolution, no double claim, respec behavior and class/skill compatibility. Balance tests cover solo, squad and later PvP; support builds remain viable.

## 8. Scope and open decisions
First slice: minimal XP/level, small attribute subset or data model and one resource/skill flow as needed; the full eight-stat system and all evolutions are not required to prove the first quest. Add a complete allocation screen and one tested two-branch lineage after combat/persistence. Existing PLAN scope ceiling and G0 remain in force. Director must approve roster, point grants, skill progression, formulas, branch prerequisites, respec, resource costs and initial stat display. No tests or implementation completed yet.
