# Elsewrought — Game Design Document

Version: 0.1.0-draft | 2026-12-13 | Stage: P1 — Product identity and GDD
Status: PROPOSED — awaiting Director review. No gameplay implemented.

[Master plan](../PLAN.md) | [Project overview](../README.md)

This public-facing draft records the design foundation and decisions still needed. Specific unpublished lore, names, art and commercially sensitive details should be kept out of this public repository until the owner chooses a suitable visibility policy. The master plan remains the scope and engineering gate authority.

## 1. Product identity

Elsewrought is a browser-first persistent multiplayer fantasy adventure RPG inspired by anime and Isekai. Players arrive in an unfamiliar world, explore connected 3D regions, undertake adventures, develop abilities and cooperate with other adventurers. Dragons and creature bonds are intended to be significant gameplay systems.

Tagline: Another world. Another you.

- Player fantasy: become an adventurer whose identity is shaped by the journey.
- Visual baseline: serious stylized 3D fantasy, elevated/isometric camera, coherent reusable assets.
- World baseline: shared towns, bounded outdoor regions and optional instanced encounters.
- Audience hypothesis: players who enjoy fantasy progression, cooperative PvE and discovery in shorter browser sessions. Age rating, languages, accessibility and device support remain open.
- No required Discord installation. Integration may be considered later.

## 2. Proposed differentiator — identity through discovery

Rather than permanently fixing character identity at creation, allow actions and meaningful discoveries to open new progression options. Starting archetypes provide a readable foundation. Later specializations can reflect learned abilities, completed trials and creature bonds. A sword user who studies magic could discover a hybrid path; a dragon bond could enable a different play style.

This is a hypothesis, not a claim of market uniqueness. The design must demonstrate meaningful decisions rather than grinding invisible counters.

Guardrails:
- Show actionable hints and prerequisites, even when some rewards are mysterious.
- Avoid irreversible early mistakes and excessive hidden grinding.
- Keep initial roles understandable and balanced.
- Offer at least one path to recover from a poor choice; exact respec rules are TBD.
- Prototype only one discoverable milestone in the slice if approved. Branching class trees, rare classes, procedural discoveries and dragon-based classes are later candidates, not promises.

## 3. Design pillars and core loop

| Pillar | Player benefit | Design test |
|---|---|---|
| Discovery | Curiosity is rewarded | Exploring an optional route produces a meaningful clue, encounter or reward |
| Identity | Progress reflects choices | Two archetypes play differently, not just with different numbers |
| Cooperation | Friends create opportunities | A pair can help each other without mandatory solo-blocking |
| Creature bonds | Dragons matter | A creature interaction changes a decision or encounter |
| Accessible immersion | Easy entry, clear controls | New player can enter and understand the loop without external instructions |

Core loop: discover quest -> explore -> encounter -> reward -> improve -> unlock new opportunities -> repeat. Towns provide a safe hub for quests and social interaction. Adventures should include a meaningful decision and clear outcome. Long-term retention must come from satisfying play, not compulsory daily streaks or pay-to-win pressure.

## 4. Decision workshop A — creative foundations

All choices below are open unless explicitly marked. Recommendations are starting hypotheses, not approvals.

| ID | Topic | Options | Recommended draft |
|---|---|---|---|
| G01 | Player origin | A: summoned from another world; B: mysterious arrival with fragmented memories; C: native of the world | B — preserves Isekai mystery and player identity |
| G02 | Class identity | A: fixed class; B: starter archetype with discoverable branches; C: fully classless skills | B — readable roles with a progression hook |
| G03 | Combat | A: real-time action; B: real-time cooldown/target-based hybrid; C: tactical turn-based | B — readable co-op with manageable animation/network scope |
| G04 | Dragons | A: companions; B: legendary bosses; C: companions and bosses | C long-term; one encounter or companion only in the slice |
| G05 | Multiplayer | A: shared zones with optional cooperative parties; B: private party-only worlds; C: seamless massive world | A — shared identity without requiring MMO-scale simulation |
| G06 | Tone | A: hopeful anime adventure with mystery; B: dark fantasy; C: whimsical/cartoon adventure | A with occasional serious danger |
| G07 | Controls | A: WASD + mouse abilities; B: click-to-move; C: both | A for desktop slice; evaluate alternatives after playtest |
| G08 | Camera | A: fixed elevated angle + zoom; B: freely rotating camera; C: third-person chase | A — readability and lower content burden |
| G09 | Social | A: PvE and opt-in parties first; B: PvP as a major pillar | A — defer PvP and public chat |
| G10 | Audience / devices / budget | Owner to specify | Desktop-first prototype; no paid assets or infrastructure without approval |

For G03, cooldown/target-based real-time means movement and encounters occur continuously, with readable windups, range checks and skill cooldowns. It is not a turn-based or purely action-dodge system. Avoid promising both modes for the slice. Technical and visual suitability must still be verified.

## 5. Proposed first-player journey

This is a functional outline, not final story or public marketing copy.
1. Open browser; establish a test identity and enter the world.
2. Arrive in the starting town; learn movement and interaction through a short task.
3. Meet the guild quest giver and choose a starter archetype (if approved).
4. Accept one quest and travel to an adjacent forest.
5. Learn attack and one distinctive skill against a readable enemy.
6. Complete the objective alone or with a second player.
7. Claim XP and one item; optionally encounter one discovery clue or dragon-related milestone.
8. Return to the guild, inspect progress and reconnect later with the earned state intact.

Target: a short complete adventure, initially 10–15 minutes as a playtest hypothesis. Do not write full lore until G01 and tone are approved.

## 6. Initial gameplay systems — provisional

### Characters and progression
- Three candidate archetypes: Warrior (durability/melee), Mage (ranged magic), Assassin (mobility/burst). Use one compatible rig and start implementation with one class before expanding within the scope ceiling.
- Minimum prototype attributes: health, damage and one relevant resource/cooldown system. Exact formulas, XP curve, level cap and equipment slots require balancing.
- Distinguish character level, class mastery and guild rank conceptually; avoid implementing three redundant XP bars. Slice uses one progression measure.
- Death/respawn, respec, loot distribution and scaling rules must be approved and tested before coding their systems.

### World and exploration
- One starting town and adjacent forest for the slice.
- Safe town, clear travel boundaries, predictable spawns and optional discovery point.
- Separate zone capacity and world continuity: persistent character identity across zones, not necessarily every player in a single simulation.
- Larger geography, kingdoms, dungeon types, lore and named NPCs belong in later world design.

### Combat and encounters
- One basic attack, one class-specific skill, one initial enemy with a readable attack cue.
- Clear target feedback, range, cooldowns, health, damage and failure/respawn feedback.
- No PvP in the slice. Avoid mandatory long grind and unfair level gaps.
- Choose one combat model after G03; co-op reward ownership and enemy behavior must be specified.

### Dragons
- Long-term candidate: both companions with meaningful abilities and rare hostile dragon encounters.
- Slice: one appropriately licensed animated dragon as an encounter OR companion, depending on approved scope and asset feasibility. Do not implement both at once.
- No breeding, large creature collections, flight or evolutionary trees until core loop is proven.
- Original creature identity; no copied Dragon Mania Legends art or names.

### Multiplayer and social
- Two independent players in a shared town and forest, party invite/accept/leave, cooperative objective and reconnect.
- Party rewards must be understandable and resistant to duplicate claims. Exact rules TBD.
- Public chat, player trading, guild management, moderation systems and competitive features deferred until justified.

## 7. Vertical slice acceptance

| Criterion | Evidence |
|---|---|
| Onboarding | New tester reaches quest giver and can move without external instructions |
| Combat | Tester can identify attack, cooldown, hit feedback and failure state |
| Differentiation | If two archetypes are implemented, their skills change a meaningful decision |
| Cooperation | Two independent clients complete one objective and receive correct rewards |
| Persistence | Reconnect preserves earned progression and inventory; no duplicate reward |
| Visual direction | Director approves one representative scene with compatible assets |
| Discovery | If approved, one optional clue or milestone opens a clear progression opportunity |
| Performance | Measure against master plan targets on a named reference device; document deviations |

Scope ceilings and exclusions in PLAN.md remain binding. If the optional discovery milestone threatens the baseline multiplayer loop, defer it and record why. No coding before G0 approval.

## 8. Open decisions and next deliverables

- Director reviews G01–G10 and confirms or edits the differentiator, pillars and core loop.
- Record approved choices and rationale in the GDD / decisions register; reconcile D-005 through D-014 in PLAN.md.
- Workshop B: world premise, starting region, guild role, first quest, class abilities and progression rules.
- Workshop C: art direction, asset compatibility and UI wireframes.
- Technical design and test plan after foundational gameplay choices.
- Gate G0 remains closed: no application code, final art, tests or deployment have been produced.

Revision rule: proposals must be clearly marked; do not convert recommendations into approved canon without Director confirmation.
