# Elsewrought — Functional UI Wireframes (Text-Only)

Version 0.1.0-draft | 2026-12-17 | P2 — UX draft
[Art Direction](ART_DIRECTION.md) · [Character Creation](CHARACTER_CREATION.md) · [First Adventure](FIRST_ADVENTURE.md) · [Guilds/Quests](GUILDS_QUESTS.md)

## 1. Rules
This is functional structure, not an actual screen or approved visual design. Browser desktop first; UI should support keyboard navigation, readable labels, adjustable scale and reduced motion. Do not gate progress behind unreadable icons. HUD has to stay legible in both town and forest and during action. No religious iconography, gods or religiously identified building visuals; ordinary magic and life/death powers retained.

## 2. World/HUD
Top-left: character name, level, HP and MP/SP bars with text/tooltips. Upper-right: compact quest objective, current zone, optional minimap later. Center-world: aimed target reticle, contextual enemy warning/interaction prompt. Bottom center: primary attack, guard/dodge instruction, only implemented class skill, cooldown, resource cost and assigned hotkey. Lower-left: party members (2 in slice, 6 later) with health/connection indicators. Small non-modal notifications for quest progress, proof and reward. No full chat in slice. Loading/reconnect overlay reports reason and safe retry; do not hide behind permanent spinner.

## 3. NPC contract screen
Header: issuing guild NPC and clearly displayed starter rank/quest title.
Body: short story motivation (1–3 sentences), requirements, location, risk/recommended level, objectives, proof format, time/attempt policy and exact rewards/penalties.
Actions: Accept / Decline; when completed Submit Verified Proof / Close; if not eligible, disabled action with explicit reason. All buttons focusable and screen-reader labels; accepting is idempotent on retry. Do not bury rewards or penalties in a hidden accordion.

## 4. Quest journal
Active / Available / Completed tabs, optional discovery and dungeon tabs later. List shows title, quest type, priority, progress (objective # of #), zone, current step. Detail panel displays issuer, objective list, proof state, party credit status, reward and next step. Confirm abandon with exact consequences. Reconnect restores journal from server; no optimistic permanent completion on unconfirmed client reply.

## 5. Inventory/loot
Left: body slots on character silhouette with tooltips and equipped stats. Right: sortable item grid, count/stack, bound/tradeable status and equipment restrictions. Details: use/equip/unequip/compare, value/source/rarity and relevant compatibility, plus inventory capacity. Item reward animation can be skipped. All selection/actions require server response; UI can predict benign feedback but must reconcile on failure. Only basic item display/equip needed in first slice.

## 6. Squad panel
List of 1–6 roster, role/leader tag, HP, connection state and instance eligibility; minimal invite/accept/leave when implemented. No unapproved guild/clan authority. Quest proof and loot status available per member if privacy/consent permits. In a private story, explicitly show authorized attendees and whether the content will advance their personal checkpoint.

## 7. Character creation / advancement (later)
Slots show character identity, class/race/level, empty/create state and safe deletion controls; five selected provisionally. Origin/race/customization stepper -> advisor questionnaire with explanations -> free class choice -> points -> one personal skill -> one starting enhancement -> review -> optional class-specific tutorial.
Advancement Hall shows visible ordinary branches, requirements by level/rank/mastery/attributes/permanent HP/MP/SP and required trial; undiscovered rare branches withheld. Confirming evolution is explicit and server-authenticated, never a cosmetic button-only change.

## 8. Shop and crafting (later)
Merchant: list of items, quantities, buy/sell price, item effects, current currency and confirm; errors explain insufficient funds or unavailable item. Blacksmith: ingredient grid, output preview, exact costs, durability repair and transparent outcome; no hidden RNG. All transactions idempotent and logged. Restoration Center: HP/MP/SP/status treatment with neutral visual language.

## 9. Dungeon (later)
Entrance panel: name/tier/floors, level/rank requirement, solo/squad policy, private/public access, PvP consent, checkpoint and reward caps. In dungeon, show floor and objective separate from character level or guild rank. Retry/fail/exit must not destroy already earned proof. Party ready-check before restricted transition.

## 10. UI states and test contract
For every screen: idle, loading, success, inline failure, offline/reconnect, insufficient permission, content unavailable, keyboard focus, readable zoom, reduced motion and error recovery. Use stable IDs for localizations, not text comparison; English baseline, additional languages later per audience decision. First prototype needs HUD, NPC contract, quest journal, basic inventory, party status and reconnect/loading. Styling approval pending; wireframe not a rendered interactive design.
