# Elsewrought — Guilds, Ranks, Quests & Dungeon Contracts

Version 0.1.0-draft | 2026-12-17 | P1 — Authoritative gameplay rules
[First Adventure](FIRST_ADVENTURE.md) · [Civilization](CIVILIZATION_SYSTEMS.md) · [Combat](COMBAT_SYSTEM.md) · [Master plan](../PLAN.md)

## 1. Authority and boundaries
Director requirements: an NPC-administered adventurers' guild with ranks H through SSS, subgrades, proof, badges, tags and medals; main and side quests, open-world, daily, static/limited, punitive and rewarding contracts; story content private to solo players or invited squads up to six; multilevel dungeons; NPC settlements. A player-created **clan** is not this guild and a squad is not either institution. Guild registration is accessible without clan membership. The system's exact formulas, contract examples, rank limits and names below are **proposals**, not approved content. Keep religion-neutral presentation: no gods, divine characters or religiously identified symbols/buildings. Supernatural life/death magic is permitted.

## 2. Guild membership and progression
- The Adventurers' Concord (provisional name) is a cross-border NPC-operated professional organization for contracts, proof verification, training, rank licenses and dispute resolution; local branches follow local laws. It is not a player clan.
- Rank order: H, G, F, E, D, C, B, A, S, SS, SSS. Rank is earned by verified work and trials, **not automatically by character level or class**. Exact subgrades open. Proposed UI: ordinary H–A use minus/base/plus (with entry H neutral), S/SS/SSS use major qualifying trials without subgrades until needed.
- Three distinct concepts: **character level** = XP-based growth; **guild rank** = certified adventurer standing; **clan reputation** = optional later group standing. None overwrites the others. Tournament ranking and criminal reputation are separate.
- Guild branch services: registration, quest listing, contract acceptance, reporting, proof verification, reward claim, ranked trial, license/medal display, authorized gate/contract access, dispute history and optional trainer referral.
- No pay-to-rank. Progress requires meaningful varied evidence, not repeatable easy-kill XP loops. High rank signals expertise, not invulnerability or social superiority.
- Proposed promotion gate: current-rank eligibility + qualifying contract set + one skill/experience milestone + rank trial for selected transitions. Display each unmet condition clearly. A challenging exam may be retried after a short cooldown; never arbitrary permanent lock.
- **Illustrative promotion**: H to G requires first investigation proof plus two different later starter contracts; G- etc. Values explicitly **not final**. Higher ranks require better evidence and increasingly distinctive encounters, exploration, leadership or team skill where appropriate. Solo path must exist for main progression.
- Rank badges/credentials can show certified tier, optional subgrade, issued medals and personal title. Clan tag and squad marker are distinct; privacy settings govern visible achievement detail. Do not use a medal as proof of skill unlock unless the actual eligibility rules say so.
- Failure of routine PvE or ordinary death does not erase guild rank. Misconduct sanctions, proven fraud and high-risk contractual breaches need explicit published rules and appeal; no surprise rank resets.

## 3. Quest categories and availability
| Type | Location/instance | Repeat policy | Purpose |
|---|---|---|---|
| Main story | Private solo/invited squad | Story checkpoint; reward once per eligible character | Narrative and progression |
| Side story | Shared or private as authored | Usually once | Settlement stories and character choice |
| Guild contract | Shared encounter or authorized private floor | Once or defined limited repeat | Proof, experience, rank qualification |
| Open-world | Shared zone | Clear event-specific rules | Exploration, discovery, local consequences |
| Daily/rotating | Shared/instanced | Fixed server reset time and daily cap | Optional return activities |
| Static/limited | Specified zone | One or N completions; cap visible | Controlled special rewards |
| Dungeon | Public entrance, private story floor or explicit public floor | Checkpoint/floor and boss eligibility | Staged multi-floor challenge |
| Hidden/discovery | Authored clues | Authored | Secrets, rare abilities, creature leads |
| World event | Shared zone, later | Event schedule | Larger cooperation |
| Competitive | Explicit opt-in PvP, later | Match policy | Lawful duels/tournaments |

No requirement to log in every day; never punish mere absence. Time-limited content must show exact reset/expiry clock and player timezone equivalence. Quest-board discovery can filter difficulty, rank, region, duration and solo/squad suitability.

## 4. Authoritative quest contract schema (design only)
Each quest has stable quest_id + version, display text, issuer NPC/location, category, min level/rank if any, required flags and gates, max party, zone or instance policy, repeat/lockout rules, objective definitions, proof source, rewards, failure/expiry handling, localization keys, accessibility hints, completion contribution policy and permitted abort/restart. Objective examples: reach marker, defeat eligible entity, examine anomaly, collect bound object, defend location, deliver report, clear floor, choose dialogue and submit evidence. Avoid objectives that depend on arbitrary player kill counts unless explicitly competitive.

Quest state machine (character-specific): LOCKED -> AVAILABLE -> ACCEPTED -> ACTIVE -> OBJECTIVES_COMPLETE -> PROOF_ISSUED -> TURNED_IN -> REWARDED -> ARCHIVED; FAILED, ABANDONED, EXPIRED, RETRYABLE branches. Protect transitions, log reason and timestamps, reject jumps. Client journal is **display**, not authority. Save and reconnect from server checkpoint. “Accepted” may be omitted for auto-tracked open world events, but each definition declares that behavior.

Proof types: **server-signed logical evidence record** keyed by quest/character/participation ID, physical trophy bound to quest, recovered unique artifact, witnessed interaction or verified boss-clear record. Even a visible inventory item is not trusted proof by itself. Hand-in checks the objective and proof on the server and consumes/locks the evidence atomically with reward. No claim more than once for the same eligibility key; replay rewards obey separate authored policy.

## 5. Squad and contribution credit
- Private story: instance admission is exactly the quest owner/authorized invited squad snapshot; no strangers; squad up to six including leader. Rejoin permissions and shared/individual story decisions documented per quest. Never force six players for main story.
- Shared hunt: combat contribution may be damage, healing of participants, tank mitigation/guard, control and objective interaction. No last-hit-only credit; apply proximity/presence bounds and anti-AFK detection. Do not demand a healer damage enemies to qualify. A squad may be split across floors; hand-in credit derives from recorded participation, not clan membership.
- Contract acceptance can be individual for shared contracts; story checkpoint progression remains per character. If an invited player has already advanced, show choice to replay with no duplicate unique reward. Late join, player kick, disconnect and leader transfer preserve earned eligibility.
- For an objective completed in a shared zone, use unique encounter/objective IDs; no double credit when rooms restart. Only first qualifying completion grants first-time XP/items; repeatable grants use per-period caps.
- Public floors and private floors must not silently mix; explicit rules before entry, clear route/return after reconnect and no teleport past boss/gate conditions.

## 6. Rewards, penalties and economy
Initial reward candidate: fixed XP, one bound equipment/material item, small currency grant, guild progress event and optional narrative flag. All rewards are versioned, idempotent ledger entries; server checks capacity and item ownership. If inventory is full, use deterministic claim queue/mailbox instead of losing earned items; mailbox is a future feature, so first slice should have sufficient capacity.

Routine failure: no success reward; checkpoint/reset allowed. Optional difficult contracts can include disclosed deposit or rank reputation risk, but not a surprise level wipe, irreversible story lock or hidden equipment deletion. Abandonment, disconnect and failed combat are different states. A disconnect alone must not trigger misconduct sanctions. Daily resets are server-side UTC timestamps (timezone display configurable), and repeat policy specifies interval versus calendar reset. No premium skips or paid ranking in slice.

## 7. Dungeon contracts and floors
Three independent labels: **character level** (player), **guild rank** (qualification) and **floor number** (depth), plus an authored **dungeon difficulty tier**. Dungeon listing states recommended level/rank, floor count (or unknown for discovery-type), time expectation, public/private mode, failure/retry, reward caps and PvP rules. Proposed path: accept contract -> gate eligibility -> enter authorized dungeon instance -> floors 1..N -> checkpoint -> boss/proof -> exit -> guild hand-in. Floor unlocks persist only as specified; do not assume completion of floor 3 implies arbitrary access to floor 30. Leader kick cannot steal claim. Unclear reward attribution is not acceptable. One private floor prototype must be proven before a multi-floor tower.

## 8. Guild NPC interaction
Receptionist can register the player and grant novice contract. Quest board lists categories and requirements; proof counter validates/report; examiner offers trial and visible eligibility; archive tracks medals and history. All interactions have server-side position, NPC identity, rate-limit and safe-zone checks. Essential service NPCs protected in shared zones. No model-generated dialogue required for transactions. A named NPC may also teach basic controls to minimize assets.

## 9. Metrics and acceptance
Test rank comparison incl. plus/minus, insufficient qualification, duplicate promotion, medal idempotency, every quest state transition, abandon/fail/reconnect, invalid evidence, two players completing same encounter with separate eligible rewards, stolen/kick-before-hand-in attempts, daily boundary, time expiry, replay reward lock, solo story without clan and unauthorized dungeon entry. Count first-adventure completion rate and time-to-understand proof; use playtests before ranking targets. No implementation until G0.

Next: [First Adventure](FIRST_ADVENTURE.md), then first economy services and TDD/test plan. Long-term guild details need not be implemented to prove one quest hand-in.
