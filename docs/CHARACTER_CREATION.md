# Elsewrought — Character Creation & Reincarnation

Version 0.1.0-draft | 2026-12-13 | P1 — Character identity
[Character Styles & Monetization](CHARACTER_STYLES_MONETIZATION.md) · [GDD](GDD.md) · [World lore](WORLD_LORE.md) · [Character progression](CHARACTER_PROGRESSION.md) · [Class ascension](CLASS_ASCENSION.md) · [Master plan](../PLAN.md)

## 1. Director decisions and authority

Approved long-term requirements:
- Multiple independent character slots; five selected, but the Director asked what slots mean. Five is provisional until clarified/confirmed; use a configurable limit.
- Races have unique racial abilities, base attribute modifiers and racial evolution paths.
- Extensive appearance customization including voice, height, scars, markings and racial features.
- **New 2026-12-18 visual direction:** original semi-realistic stylized 3D with anime-influenced and natural humanlike customization on compatible rigs. Knight is first implemented class. Camera initially elevated third-person with switch to first-person later; 0 PLN initial spending. See [Character Art Pipeline](CHARACTER_ART_PIPELINE.md).
- A class assessment recommends a class with explanation; player can override and freely choose any available foundational class.
- One balanced starting personal skill, additional personal skills discovered through adventure.
- Choose one balanced starting enhancement.
- Race and class determine starting attributes; additional points freely allocated.
- Ordinary class branches are previewable; rare/secret branches concealed until discovered.
- Context-dependent balanced defeat/respawn penalties.
- Interactive, skippable onboarding with training specific to the selected class. Director delegates tutorial depth: use practical essentials first and learn advanced techniques through play.

Specific names, numerical values, scoring, racial paths, skill/enhancement examples, deletion/session policy and defeat rules below are draft recommendations, not approved balance or canon. Long-term requirements do not expand PLAN's first playable scope. Public repo; no private plot twists, credentials or restricted art.

## 2. Account and character lifecycle

A slot is space for one independent playable character on an account, not simultaneous party control. For example, a player may have a level 42 Knight and a separate level 17 Mage. Each character has its own identity, origin, appearance, race/evolution, class/evolution, inventory, currency, XP, attributes, skills, quests, rank, reputation, legal status, companions and squad membership. Account settings/accessibility, moderation restrictions and appropriate account-level entitlements may be shared; exact shared social/achievement features TBD.

Propose maximum five saved characters, configurable; one active character session per account initially. No automatic transfer of XP, items, quest proof or currency between characters. Future account-wide transfers need economic and anti-abuse design. Prevent repeatable starter rewards, bounty collusion, bypass of sanctions and same-account concurrent farming. Character-specific in-world crime and account-level moderation are separate.

Lifecycle: empty slot -> creation draft -> validated committed character -> active play / offline saved -> optional deletion pending -> deleted. Proposed autosave creation draft, resume/revise before confirmation, named character confirmation and reversible deletion grace period (duration TBD); no accidental one-click irreversible deletion. Account authorization for every character read/write, transactional slot/name reservation and starter grants, no duplicate creation on retry; character switching safely saves and closes active session. Name normalization, profanity moderation, uniqueness scope and retention policy TBD. No final account/auth design yet.

## 3. Opening flow

1. Account sign-in and character selection (prototype may use controlled test identity).
2. Enter private Threshold scene and meet the Warden of Beyond (provisional lore).
3. Choose origin: Reborn, Summoned, Rift-Touched (candidate origins from WORLD_LORE).
4. Choose race; view identity, traits, attribute tendencies and ordinary racial progression information.
5. Customize appearance and character name, preview model and voice if available.
6. Celestial assessment recommends a foundational class with reasons.
7. Compare classes, weapons, resource usage, strengths, weaknesses and ordinary ascensions; freely accept or override. Preview class before committing.
8. Preview class/race base attributes; distribute starter attribute points or use suggested allocation; permit saving unspent points.
9. Receive one balanced starter personal skill; preview effect, compatibility and limitations. Choose one balanced enhancement from clear alternatives.
10. Review/confirm choices, persist identity and starter equipment once; enter class-specific practice.
11. Complete or skip practice, arrive in Brackenford (working name) and learn guild registration, quest proof and first contract through play.

The celestial guide is a finite ancient being or construct, not a god or divine character; see [Civilization Systems](CIVILIZATION_SYSTEMS.md). The guide introduces only necessary rules at each step. World map, mana sources, laws and guild customs are available as short explanations and a replayable codex. No mandatory lengthy exposition or full cinematic per origin. Origin is narrative identity, not a random power advantage. Race, origin and class are independently selectable unless explicitly approved content says otherwise. Do not equate origin rebirth with ordinary gameplay respawn.

## 4. Race and racial evolution (separate from class)

A race defines lineage, physical traits, racial ability and base attribute tendencies; class defines weapons, combat role, resource mechanics and class skills. Both have independent branching evolution, alongside character level, skills, guild rank and personal skills. Evolution of one does not automatically evolve the other. Any race may choose any foundational class by default. No species is inherently evil or criminal.

Illustrative roster, traits and paths; names and mechanics not final:

| Race | Attribute tendencies | Example racial ability | Example evolution paths |
|---|---|---|---|
| Human | Balanced; flexible allocation | Adaptive Resolve (brief resistance to control) | Ascendant Human; Runeborn |
| Elf | INT, WIS | Mana Focus (brief casting efficiency) | High Elf; Moon Elf |
| Dwarf | VIT, DEF, END | Stone Resolve (brief guard reinforcement) | Runeforged; Deepwarden |
| Beastfolk | AGI, DEX | Keen Senses (temporary clue detection) | Primal Kin; Spirit Kin |
| Drakari | STR, VIT | Scale Ward (brief elemental protection) | Wyrmkin; Ancient Drakari |
| Aethren | INT, WIS | Rift Sense (detect nearby anomaly) | Astralborn; Gatewarden |
| Umbrakin | AGI, INT | Veil Step (short evasive movement) | Duskborn; Veilwalker |

Racial branches may use level, racial quest, permanent attributes and lineage-specific achievements; exact thresholds, rank/skill requirements, hidden racial paths, respec and switching policy TBD. Racial progression is not class ascension and does not require choosing a specific class. Racial abilities have costs/cooldowns as appropriate; no permanent mandatory meta race. Proposed equal starting attribute budget with different distributions, no mandatory racial stat superiority. Validate all race/class combinations, especially stacking mobility, damage and regeneration. Distinguish lore powers from balanced player powers; no automatic flight, immunity, deity-like status or ownership of a dragon by ancestry. Race changes preserve story/account identity; evolved body changes require compatible equipment, animation, collision and accessibility. Prototype one rig and limited race options; full roster and racial branches later.

## 5. Appearance customization

**Director update 2026-12-18:** choose a **Semi-Realistic / Anime appearance route**. Both routes can make original customized avatars. A future **Licensed Characters** section in the Anime route may offer real characters from existing anime through purchases only where Elsewrought has obtained a commercial IP license. This is separate from original customization and not a promise of any particular franchise. The exact custom-style switch UX (creation-only, later appearance editor or live toggle) remains open. **Director decided (2026-12-18): a purchased, officially licensed anime character is an appearance preset applied to an existing Elsewrought character, not a separate save slot, class or skill line.** The character retains level, race, class, normal skills, equipment stats and progression. Rights-holder restrictions determine what visual edits are allowed. In all cases character level, class, XP, attributes, hitboxes and quests remain gameplay identity independent of rendering style by default. No copying recognizable existing anime designs via user-made unlicensed models or photos. See [Character Styles & Monetization](CHARACTER_STYLES_MONETIZATION.md).

Visual goal: enable natural human faces **and** anime-influenced face/eye/hair presets without splitting into incompatible animation systems. A semi-realistic shared rig and limited modular/morph targets are the long-term approach; **no guarantee** of arbitrary mixing of existing models. Users can construct broadly realistic faces, not a feature promising exact reproduction of an identifiable person. Official anime characters or recognizable likenesses require rights verification; fan-made models and freely accessible images do not constitute permission. No real-person photo/voice import or exact character copying in initial playable. Appearance morph range cannot change collision or class balance. See [Character Art Pipeline](CHARACTER_ART_PIPELINE.md) for milestones and legal gates.

Long-term editor: body preset/proportions, height within supported bounds, face, skin, hair/style/color, eyes, facial features, scars, tattoos/markings, racial horns/ears/tails/scales and selectable licensed voice sets. Preview rotate/zoom, lighting presets, outfit and voice sample. Accessibility includes keyboard-operable controls, text labels, readable contrast and reduced motion/audio controls. Voice selection means authored/appropriately licensed game audio, not cloning a real person's voice. Body proportions and cosmetic choices cannot create unfair hitboxes or reach; normalize gameplay dimensions or define validated race-specific collision with competitive constraints. No unbounded sliders or unsupported combinations. Equipment fit, rig retargeting, facial morphs, first-person hands, clipping, download size and animation testing are blockers to broad customization.

Store versioned preset/morph IDs and bounded values rather than arbitrary uploaded geometry. Preview in isolated scene; reset/undo and review before commit. Later cosmetic editing service proposed; permanent identity/race change rules TBD. Use reusable modular rig and presets first; no expensive universal procedural character creator until assets and performance prove feasible.

## 6. Celestial class assessment

Purpose: recommend gameplay style, not classify personality or restrict access. Short interactive in-world questionnaire (proposed 5–7 questions, target under two minutes; optional skip to class list). Topics: frontline/ranged preference, damage/protection/healing/control, fast precision vs deliberate defense, magic vs weapons vs creature command, solo vs squad support, risk and timing. Use deterministic transparent scoring across available classes, no sensitive personal questions or external AI service required.

Illustrative scoring: each answer adds 2 points to strongest related class and 1 to an adjacent class; sum scores; show top 1–3 candidates with contributing reasons, not fake calibrated probabilities. Ties display alternatives using stable ordering; no answer gates a class. Actual question weights require playtest and approval. Example preference protecting allies with shield + frontline resilience suggests Tank, with Knight as an alternative if balanced attacks/support preferred. A recommendation is advisory; player may inspect every available class, reject, retake or choose freely. Do not force class from race or origin. No randomized exclusive skills or enhancements based on assessment.

Class preview includes identity, core weapon, combat range, difficulty estimate, role, sample actions, resource use, strengths/tradeoffs, ordinary evolution branches and a non-spoiling indication of undiscovered possibilities. Rare/secret branch names/requirements hidden until discovered; no inaccessible fake class advertised as playable. Client presentation must not grant entitlement to unreleased classes. Optional training preview before final class confirmation; after confirmation, early retraining/respec is proposed but rules open.

## 7. Starting kit, attributes, personal skills and enhancements

Start at proposed level 1; entry guild rank assigned on registration (H baseline, exact subgrade TBD). Class/race base stats + free starting attribute pool; grant same total budget with different distributions as a balance hypothesis. Preview derived HP/MP/SP and attack/defense; no formula final. Suggested allocations are optional, editable and can leave points unspent. Use [CHARACTER_PROGRESSION.md](CHARACTER_PROGRESSION.md) for stat definitions and permanent ascension checks. Starter weapon and armor suit chosen class; minimal skill kit includes basic action, defense and one distinctive class skill subject to first-slice scope.

One starter personal skill is required, not a rare randomized reward. Proposed presentation: the guide recommends one from a small balanced universal or compatible pool, with equal-power alternatives available if approved. Example candidates: Second Wind (small stamina recovery), Clear Mind (brief resource efficiency), Steady Resolve (brief control resistance). Exact assignment/choice policy open; separate personal skill from class skill, racial ability and enhancement. Later personal skills acquired via quests, discovery and training. No permanent jackpot at creation.

Choose one balanced enhancement. Proposed passive/situational candidates: Enhancement of Resolve (small out-of-combat recovery benefit), Insight (minor resource efficiency under bounded conditions), Passage (small noncombat travel utility). Equalized power budgets and meaningful alternatives; no exclusive rare branch or permanent high damage multiplier. Exact effects, costs, swap rules and stacking caps TBD. Clearly show selected enhancement and personal skill separately; avoid a single optimal race/class/skill/enhancement combination. Starter grants must be idempotent and server-owned. Prototype can use one fixed starter skill and defer a full enhancement menu until approved gates.

## 8. Interactive class-specific training

Approach: short mandatory-to-understand information, optional hands-on tutorial, contextual hints and optional repeatable advanced practice. No mandatory long lecture. Skipping training must not prevent entering the story or grant an unfair reward advantage. Proposed total 3–6 minutes for common + class module, optional advanced practice separate; measure with first-time playtests. Resume/skip/replay from pause menu or guild trainer; on-screen hints use actual configured inputs. Private safe training scene, controlled targets, no PvP, no durable damage/penalty, no farming real rewards, no unrelated players.

Common module: move, rotate camera/aim, attack, defensive action/dodge, read HP/MP/SP and cooldown, interact, understand target/telegraph. Use brief prompts followed by practice; successful actions acknowledge progress. Offer retry/help on failure and skip at each step. Only teach mechanics available in the implemented version.

| Class | Tailored exercise |
|---|---|
| Warrior | Aim melee strike; time attack and dodge; manage stamina |
| Tank | Face attack, block, protect simulated ally; learn mitigation |
| Healer | Target wounded simulated ally, heal, manage mana and practice safe solo attack |
| Summoner | Summon, direct/reposition creature and manage resource/cooldown |
| Mage | Aim ranged spell, read cast/windup, move to safety |
| Knight | Combine sword strike and guard; protect ally then counter |
| Assassin | Approach, burst at opening, evade/disengage; avoid forced stealth if unavailable |
| Archer | Aim and release projectile, maintain spacing, reposition |

Teach essentials specific to chosen class only. Advanced skill combos, optimal builds, ascensions, other races, advanced aiming and squad strategy are learned later through guild training, quest prompts, codex and real encounters. No expectation that a new player memorizes every mechanic. Initial guild quest reinforces combat, proof and reward. Race-specific ability, starter personal skill and enhancement introduced when relevant, not all at once. Tutorial content data-driven by class/skill IDs. Track tutorial completion per character separately from account familiarity; experienced players may skip new character tutorial, but can replay. First slice one implemented class module, not eight.

## 9. Death and respawn (direction approved; details proposed)

| Circumstance | Proposed consequence |
|---|---|
| Threshold/training | Immediate safe reset, no persistent loss |
| Ordinary PvE | Respawn at valid checkpoint; possible small bounded durability cost or short recovery, not both by default |
| Story encounter | Retry from checkpoint; no loss of already earned permanent progress |
| Squad combat | Downed/revive window if later approved, otherwise checkpoint respawn |
| Sanctioned PvP | Match-defined defeat, respawn or elimination; no ordinary inventory loss |
| Unlawful PvP victim | Protected respawn, no additional punitive loss imposed on victim |
| Criminal/PK defeat | Separate law consequences under future LAW_AND_PVP specification |

No permanent character deletion, forced rebirth, level reset, class/race devolution or random inventory wipe by default. Explain risk before contracts or contested zones. Penalty and recovery values, revive, checkpoint eligibility, resource restoration, disconnect and combat-log behavior remain open. No public PvP in slice. Server validates defeat/respawn; prevent duplicate drops/rewards and infinite resource refill exploit. Training resets never farm durable rewards.

Cosmetic selections and account purchase entitlements must remain distinct from character identity, class and permanent progression. Unequipping a skin restores the underlying custom avatar without losing XP, quest completion, inventory or slot occupancy. The exact character art must be properly licensed before it appears in the game. No cosmetic purchase integration in the 0 PLN slice.

## 10. Data, quality and scope

Suggested records: account, character slot, character identity, appearance configuration, origin/race/class lineage IDs, base/allocated attributes, resources, personal skill, enhancement, tutorial checkpoint, starter grants and creation status. Separate authored content definitions from mutable character state; version choices and validate prerequisites on server. Character data belongs to account; private drafts not visible to others. Preserve progress on disconnect and schema migration. No external paid service or personal profiling needed for assessment.

Acceptance cases: capacity and authorization, create/resume/retry without duplicate kit, select any implemented class despite recommendation, transparent tied recommendations, validate appearance and attributes, no negative/unspent point errors, independent characters, skip/replay tutorial, class-specific training, safe respawn, reconnect, no secret class unlocked by client, accessible navigation and measured performance. Later test every supported race/class combination, equipment fit, audio rights and first-person camera. No tests run yet.

First playable: controlled account/test identity; one character/rig, limited preset appearance, one implemented foundational class (expand within PLAN cap), minimal onboarding/optional practice, starter allocation as feasible, one personal skill as capacity allows, one quest and two players. Full five-slot UI, all seven races, racial evolution, extensive customization, all class modules, full enhancements and hidden branches are separate later gates. No game code until G0; approve concrete combat inputs, class sample, visual asset feasibility, budget, hardware and test plan first.

Magic, combat and first-quest specifications are already drafted; next: review G0, inspect real free character rig/asset compatibility and implement only after gate authorization. Confirm five slots, race paths, starter personal skill selection policy, enhancement effects, point budget and exact tutorial/respawn rules before their implementation. Named lore and examples remain provisional.
