# Elsewrought — Vertical Slice: First Adventure

Version 0.1.0-draft | 2026-12-17 | P1 — Playable acceptance contract
[Guilds & Quests](GUILDS_QUESTS.md) · [Combat](COMBAT_SYSTEM.md) · [World Lore](WORLD_LORE.md) · [Master Plan](../PLAN.md)

## 1. Goal and boundaries
Prove this end-to-end loop: **two real browser clients** enter the same playable town, accept a quest from an NPC, reach a nearby forest, fight a single creature species with authoritative action combat, investigate a marker, submit server-verified proof, receive persistent XP/item and reconnect without duplication or loss. This is a vertical slice, NOT a launched MMO, extensive character creator or full lore campaign.

Provisional setting/names from WORLD_LORE: Aurevia, Brackenford (riverside Valedran border town), Mossveil Wood and “A Disturbance on the Old Road.” They are draft story nouns, not approved final canon or trademark-cleared. No gods, divine characters or religiously identified structures/symbols. Isekai origins, Warden and dimension catastrophe need only a brief spoiler-light introductory mention; no expensive cutscene. No mandatory first-quest dragon, clan, multi-floor dungeon or shop economy. PLAN allows a separate animated dragon **encounter OR companion** after core stability, not both.

## 2. Player experience — 10–15 minute target hypothesis
1. Spawn at town entry/Threshold transition. Short text teaches movement, interaction, UI and a selected starter class (Knight), optional replayable practice. Five-slot HUD with one equipped functional skill; minimal assignment UI, no full skill tree or eight-class roster required.
2. Enter small safe plaza with visible guild sign/quest indicator. A protected guild NPC offers registration and low-rank contract. Display clear quest objective, rewards, expected risk and any costs (none for starter).
3. Accept contract once. Journal and waypoint identify forest path. Quest persists if client disconnects.
4. Traverse a readable road; reveal forest glade, stream and ruined marker. Two players can move together and see movement/animations without visible major desync. One hostile enemy type appears at controlled encounter site.
5. Enemy notices and telegraphs an attack; player can aim/basic attack/prepare one class skill with Q then left-click to execute when ready, guard and dodge. Both players can fight; eligibility respects support/participation rather than final hit.
6. Inspect stone marker (or collect server-issued anomaly proof) after encounter. The authoritative quest state moves to proof-issued; journal explains report-to-guild. Anomaly clue hints at dimensional instability without disclosing major revelation.
7. Return to guild NPC. Server validates exact proof/eligibility; hand-in commits XP, one bound inventory item, quest completion and guild first-contract flag **in one transaction**. Replay hand-in returns already-completed status, not duplicate rewards.
8. HUD shows level/XP and new item. Player may view inventory and quest history. Log out, reload, reconnect; progression, item and completed contract remain correct.

Failure: monster defeat respawns at valid checkpoint; first contract retryable without surprise XP/inventory loss. Disconnect resumes quest and preserved verified objective as designed, no double claim. If quest is completed but reward response is lost, status query returns committed reward deterministically.

## 3. Minimum world layout, not a city simulator
- Town scene ~one plaza, guild counter, short road, spawn/checkpoint; art scale to be decided after real models measured.
- Forest scene ~one winding trail, controlled glade/monster encounter, marker/stream, readable return route.
- Use bounded adjoining zones or one small scene with marked town/forest regions. Region transfer/server room complexity can be deferred if it jeopardizes first loop; **one shared session with protected hub** proves basic multiplayer.
- NPCs: one interactive guild receptionist only; optional background pedestrians after asset budgets. Merchant, blacksmith and training hall may be represented by closed façades/signs for later.
- Art: one humanoid rig, one sword/shield if Knight; one enemy model/animation, environment modular set, two-player visibility, simple effects and UI. Player clothing variations optional, no promise of custom morphology. Any dragon asset separate milestone.
- Accessibility: objective text plus marker, distinguish friend and enemy by silhouette/nameplate in addition to color, legible tutorial, no screen-shaking requirement.

## 4. Quest data sample (conceptual, not code)
- id: `quest.old_road_disturbance.v1`
- type: guild_contract + introductory_story
- giver/turn_in: `npc.guild_brackenford_receptionist`
- zone: `zone.brackenford`, `zone.mossveil`
- prerequisites: registered character, not already rewarded; class/race nonexclusive
- objective 1: visit forest marker approach region (server verifies position)
- objective 2: defeat `enemy.mossfang` in eligible encounter; group credit per policy
- objective 3: interact with `object.anomaly_marker` (server records proof, not client item forgery)
- objective 4: return to receptionist and submit report
- reward: small XP amount (tune), 1 usable item and guild first-contract credit; numeric values not yet approved
- failure: retry from checkpoint; no penalty beyond encounter reset
- repeat: one first-clear per character; developers can reset seeded test accounts, ordinary players cannot farm
- conditions: no public PvP, same-party friendly fire off, critical NPC immune.

## 5. Authoritative data and transaction invariants
Tables/records conceptually: character, character_session, quest_progress (character_id + quest_id + revision), encounter_instance, participant_eligibility, proof_record, reward_ledger (unique character_id + quest_id + reward_kind), inventory_item (stable instance ID), experience_event (idempotency key) and guild_credential. Domain fields and persistence ownership described in TDD.

- Server accepts intent `acceptQuest` only near authorized NPC and if eligible; returning `alreadyAccepted` on retry.
- Server controls enemy HP and defeat events, objective trigger positions, proof issuance and boss/monster eligibility.
- On turn-in, lock/compare quest state and proof, issue XP/item, mark rewarded and record unique ledger **atomically**; if partial external side effects are ever needed, use transactional outbox.
- Repeating same input/request ID or reconnecting yields identical final state. A malicious client cannot forge proof, XP or loot, move through walls, join private story instance or change another character’s quest.
- Group encounter validates both players separately; later group story may use private instance with exact invited roster, but full isolation can remain separate milestone if not in first slice.

## 6. Candidate encounters and first tuning
Knight kit from COMBAT_SYSTEM: basic slash, Guarded Strike and one defensive action. Candidate Mossfang: 60 HP, armor 10, 18 raw attack, 0.6s telegraph, 0.8s recovery, reach 1.7m, leash 12m. Values illustration only; balance toward a readable 10–20s encounter including approach/defense. Two players shouldn't trivialize the monster entirely; initially do not artificially scale enemy per extra player unless measured. Clarity, hit feedback and learning are more important than dramatic VFX.

## 7. Screens and acceptance checks
Screens: sign-in/test access, loading/error/reconnect, spawn/tutorial prompt, HUD HP/MP/SP and five slots (one functional skill), journal/objective tracker, NPC dialogue/contract, party status, inventory/reward, safe logout. Full guild ranks, quest generator, shop/forge, clans, dungeons and rare skill trees excluded.

Acceptance suite:
- A fresh test character can start and finish without privileged commands; optional tutorial skips correctly.
- One client attacks/guards, second client sees plausible animation and resulting HP; enemy telegraphs, can be dodged/guarded as declared.
- Quest state persists after closing the tab before and after proof, after hand-in and after reward.
- Two clients each get eligible credit; disconnect mid-fight cannot multiply boss/quest rewards; simultaneous hand-ins cannot issue two items or duplicate XP.
- Attempted wrong-NPC hand-in, out-of-range interaction, forged proof and direct reward call fail.
- Essential guild NPC does not receive illegal damage; safe zone rules enforced.
- Collect frame-time/bandwidth stats on stated hardware, record screenshots/video and accessible controls; tests must be executed later, no claim of completion now.
- Test one genuine two-client session and staged latency 100–150ms RTT; do not confuse mock unit tests with real network acceptance.

## 8. Feature cut line
Critical: session and movement, town/forest, guild NPC, accept/proof/turn-in, one enemy, one attack/one skill/guard/dodge, two-client visibility, saved character/quest/item, load and reconnect.
Optional after critical passes: dragon encounter OR companion, second class sample, background NPC, limited shop, private story demo, extra creature type, deeper character customizer.
Not in slice: full emperor capital, multi-floor dungeon, clan system, auction/trading, eight classes, mature magic trees, scalable open world, PvP, mobile, live service.

## 9. Director-facing approvals still needed at G0
Approve the first 10–15-minute journey and basic quest fantasy, Knight as first implemented class (or nominate another), elevated third-person/cursor aim initial camera, stylized assets, spending ceiling and scope; test/tech specs must also be accepted. All can be reviewed **together** rather than a new questionnaire for every document. Progress to asset/technical drafts without waiting for detailed lore approvals.

## 10. Director acceptance — 2026-12-18
Approved introductory journey and gameplay defaults, provisional names, 10–15 minute target hypothesis; jump/sprint/dodge, five-slot hotbar and Q preparation/LMB release, one functional skill, basic persistent inventory; no XP/item loss on introductory defeat. Two-client participation and transactional quest rewards remain mandatory. Full backpack yields clear pending hand-in with no partial reward; proof retained separately. Optional dragon only after core proof. No gameplay or runtime evidence yet.
