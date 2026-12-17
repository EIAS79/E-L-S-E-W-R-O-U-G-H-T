# Elsewrought — Multiplayer, Squads, Clans & Law Boundaries

Version 0.1.0-draft | 2026-12-17 | P1 — Social and room rules
[Guilds & Quests](GUILDS_QUESTS.md) · [Civilization](CIVILIZATION_SYSTEMS.md) · [Combat](COMBAT_SYSTEM.md) · [TDD](TDD.md) · [Master plan](../PLAN.md)

## 1. Director-approved structure
Multiplayer shared environments with NPC adventurers and real players; social interaction; operational squads **up to six** with leader/strategist/supporter/attacker/defender roles; private story adventures restricted to solo or expressly invited squad; separate **persistent player-created clans**; NPC adventurers' guild independent of both; lawful duels/tournaments and unlawful player killing later. Friendly fire and law exist as designed rules, not license to grief. The details below are implementation proposals, not a social launch feature list.

## 2. Distinct scopes and membership
| System | Identity | Cap | Membership / permissions |
|---|---|---|---|
| NPC Adventurers' Guild | Institutional license/rank | Broad NPC-controlled world service | All registered adventurers, independent of clan |
| Clan | Persistent social organization | Many members; cap TBD | Founder/leader, officers, ordinary members |
| Squad | Current adventure party | **6 including leader** | Invited roster, leadership, active operations |
| Story instance | Authorized content session | solo or invited squad max 6 | Validated room roster snapshot/invitation |
| Shared zone | Public social simulation | Empirically tested room capacity | Authenticated eligible characters, zone rules |

Squadmates can belong to different clans; one clan can form several squads; guild rank is per character, not automatically shared by clan; joining a clan does not allow access to another person's private story. Guild is **not** a player-created clan and the project has no separate duplicate player-guild feature. A character can be in one active squad and provisionally one clan; an account can own multiple characters, each separately persistent; no multi-login to exploit same-account characters.

## 3. Squad roles and permissions
Leader: invite/kick/assign leadership, choose adventure, trigger ready checks and end session only under rules that protect progress. Strategist: non-binding markers and tactical plans; cannot remove players or spend shared assets. Supporter, Attacker and Defender: declared role badges and optional tactical UI, **not automatic character classes or forced slot quotas**. A member can fulfill multiple roles; role change not a stat boost. Squad formation invite -> pending -> accepted -> member; no silent joining. Designate successor on leader disconnect/exit after grace; preserve earned proof; a kick before guild hand-in cannot revoke legitimate loot or completed quest credit. Member size validated atomically under concurrency; invitation expiry and target identity checked server-side.

Ready checks include explicit cancellation and timeout. Squad leader cannot unilaterally change a private story's irreversible narrative choice after others accepted it unless content policy says so. Use story owner/quest instance context, participant confirmations and journal summaries. Private story progress can be personal even if a squad completes shared encounter. Keep each player's credentials and inventory separate.

## 4. Shared zones and private adventures
Zone types:
- Safe hub: player attacks disabled; essential NPC service immune; trading/social permitted according to later settings.
- Shared exploration: cooperative PvE, public events, discoverable inhabitants; no free-for-all PvP by default.
- Private story: session ACL exactly approved solo/invited squad; no external players, damage between squadmates off by default.
- Dungeon: explicitly private story floor or clearly marked public challenge floor; never allow entry solely via shared clan membership.
- Duel/tournament: isolated consented competitive session with boundary, score, death/revive and gear normalization rules.
- Contested zone: explicit later opt-in or clearly warned rule; starter town and quest path protected.

Rooms/instances have globally unique instance ID and server-enforced admission ticket tied to authenticated character, active membership/quest and expiry. Reconnection ticket refresh follows original authorization; revoked membership handling should preserve earned credit and safe return. Teleports, gates and spatial spells cannot bypass access checks. Zone selection/squad roster transfer must be atomic or compensating and not leave ghost characters. No client-entered room ID alone grants access.

## 5. Law and PvP proposal, deferred
Criminal status applies to **verified action**, not class, race, death magic, clan affiliation or gear. A Necromancer or Death Knight is not criminal by default. Region rules decide whether an attack is unlawful, sanctioned or exempt (e.g. accepted duel). Distinguish attempted aggression, actual damage, killing, self-defense, retaliation, disconnect and environmental accidents. Proposed local state: clear -> aggressor -> wanted after verified criteria, with bounded expiry/restitution and guard response; legal arena rankings entirely separate from H–SSS guild rank. No automatic collective clan criminality; any coordination penalties require proof of participation. Safe spawn and essential services always protected.

Friendly fire **off** in starter co-op and story; later explicit modes require clear consent and anti-abuse policy. No rewards for repeatedly killing a cooperating alt, bounty collusion, spawn camping or logout evasion. Ban/report system handles actual harassment; in-game punishment is not a replacement for moderation. Privacy controls for chat/clan invites/reporting, block/mute and player name review are prerequisites before a public multiplayer launch. No open chat in first slice.

## 6. Clans
Clan lifecycle: proposed creation eligibility -> unique filtered name/tag/emblem -> member invite/application -> role permissions -> social notices/event scheduling -> member leave/kick -> leadership succession/disband with safeguards. Never require clan membership for story progression or guild rank. No shared clan bank, territory wars, player taxes or alliances in first phase. Store clan audit actions with actor, target, time and reason; protect transfer of ownership and treasury (if later added). Handle inactive leaders and clan deletion with recoverable grace. Clan events may organize squads/dungeon attempts; they do not increase the six-player operational cap. Matchmaking and clans may support cross-region play only after latency/identity testing.

## 7. Chat and presence (future)
Proposed communication layers: limited squad messages/pings -> friends/clan text -> local world chat after moderation. Presence state should not disclose private location or story instance without consent. Do not pretend NPC adventurers are connected human players; NPCs clearly marked. Private messages, voice, file sharing, images, user-generated content and guild-channel moderation are outside slice. Protect against spam, harassment, impersonation, scams, invisible control characters, malicious Unicode tags and user-content-injected instructions if AI NPC dialogue later exists. Accessibility: mute/block/report, readable contrast and alternative text markers. Minimize retention and avoid publishing personally identifying information.

## 8. Minimum first two-player test
One shared zone session with two distinct test accounts/characters, safe town + forest, visible remote movement, single shared enemy with server-owned combat, two separate quest proof/rewards and consistent disconnect/reconnect. Squad UI can be a tiny member list with invite if needed to demonstrate cooperation; full clan feature not required. No real money, public chat, crime mechanics or competitive modes. A story-private room may be a subsequent small test where a third unauthorized client is correctly rejected; do not claim implemented before tested.

## 9. Threats, tests and open decisions
Test invite spam and race, six-member cap, wrong-player join, revoke and replay ticket, reconnect under leader loss, loot entitlement after kick, squad role permission, different-clan squad eligibility, NPC identification, owner-only presence, region law context, safe-zone attack rejection and client-forged criminal status. All server authoritative; use explicit bounded data schema and privacy audit. Clan member cap, matchmaking, storage, PvP consent details, chat rollout and moderation tooling remain future questions. G0 blocks coding until initial controls, core loop, first art assets, budget, TDD and TEST_PLAN approval; no separate social feature approval needed merely to finish documentation.
