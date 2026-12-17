# Elsewrought — Economy, Equipment, Shops & Crafting

Version 0.1.0-draft | 2026-12-17 | Long-term system proposal
[Character Styles & Monetization](CHARACTER_STYLES_MONETIZATION.md) · [Guilds & Quests](GUILDS_QUESTS.md) · [Civilization](CIVILIZATION_SYSTEMS.md) · [Progression](CHARACTER_PROGRESSION.md) · [Master Plan](../PLAN.md)

## 1. Scope and principle
Director wants blacksmiths, shops, character/class/skill progression places, cities and quests awarding loot/currency. Proposed economy: understandable resources, useful crafting, meaningful discoveries, limited inflation and no forced market grind. Exact gear rarity, costs and level progression remain unapproved. **Director confirmed optional real-money purchases for the future game**, including official anime appearances sold **only after licensing**. A purchased anime character will be an **appearance for an existing Elsewrought character**, retaining the same class, skills, character level, attributes, inventory and guild rank. No separate character slot, crossover skill or combat power is sold with that appearance. Other categories/prices/rights and operational rules remain undecided. The **0 PLN initial development budget remains**, with no monetization in first slice. Cosmetic-first and no-pay-to-win rules are recommendations, not new Director mandates. See [Character Styles & Monetization](CHARACTER_STYLES_MONETIZATION.md). No gods, divine characters or religious symbols/buildings; supernatural materials, runes and magical enhancements are permitted.

## 2. Currency, rewards and trade
Start with **one ordinary currency** (working name Crowns; replace if lore rejects), not five premium currencies. Optional crafting materials and guild credentials are **not currencies**. Guild medals are status proofs, not tradable points. All currency amounts are integer minor units with server ledger; no negative balance, rounding arbitrage or client-authored grants. Rewards from quests/monster encounters and sales; sinks from repairs, consumables, crafting, respec if later approved and cosmetic services. Model inflow/outflow to control inflation rather than inventing drop rates.

Initial economy no player-to-player trading or auction. Long-term trade, clan treasury and auction house require fraud prevention, provenance, duping prevention, fees and moderation; treat as separate gated milestones. Proposed (requires future approval): no paid XP, guaranteed rare dragons, competitive power or rank purchases. Any commercial model requires later Director decision and legal/privacy review.

## 3. Items and ownership
Items classified equipment, consumables, material, quest-bound proof, skill scroll, creature-care and cosmetics. Item definition is immutable/versioned (item_id, weight/stack, allowed class/race, gear slot, base stats/abilities, source, visual asset, rarity, sale value, bind policy). Owned item instance has unique id, owner character/account, quantity, durability, modifiers, acquisition ledger and state. Inventory and equipment snapshots are derived from canonical DB; never grant by trusting client item counts. Quest proof is an authoritative record even if represented visually by an item.

Equipment: mainhand/offhand, head, body, gloves, boots and accessories as long-term candidate slots. Prototype sword/shield and one reward item only; avoid wardrobe/skin clipping before rig proof. Class restrictions declared explicitly; race-class combinations viable without one optimal race. Equipment does not directly set evolution eligibility when permanent base stats/resource capacity required; see progression spec.

## 4. Rarity and balance
Proposed equipment rarity: Common, Uncommon, Rare, Epic, Legendary, Mythic. Rarity is scarcity/complexity, **not an automatic multiplier**. Baseline gear should remain usable at level-appropriate encounters. Unique properties can trade defensive, offensive and utility benefits. Avoid random rolls creating enormous skill gaps; if random modifiers exist later, publish ranges and ensure deterministic server rolling with audit/provenance. No mandatory loot boxes.

## 5. Settlement services
- **General merchant:** buy ordinary consumables, sell eligible items, clear displayed prices and buyback policy.
- **Blacksmith:** inspect compatibility, repair durability, craft basic sword/armor using verified materials, apply bounded upgrades; visible outcome, no hidden loss. Upgrade failure (if ever used) must be approved and disclosed.
- **Specialist shop:** class weapon, spell supplies, exploration tools and cosmetics; release later.
- **Training Academy:** skill learning and practice, points, loadout preview; cannot fabricate skill ownership.
- **Advancement Hall:** verify evolution conditions (level, guild rank, skills, attributes, permanent resource capacities and trial), show branch and commit once. Ordinary branches visible, rare/secret branches not leaked before discovery.
- **Restoration Center:** HP/MP/SP replenishment and status treatment through neutral fantasy healing; no religious institution.
- **Archive:** lore/scroll identification, quest clues, not a loot vending machine.
Tiny starter town can collapse several services into guild NPC/UI; a dedicated blacksmith NPC is not a hard requirement for first slice.

## 6. Durability, upgrades and death
Propose durability **not consumed** by normal ordinary movement; if later used, damage from intense combat or defeat is bounded, visible and cheap enough not to make beginners bankrupt. A broken item cannot vanish; repair restores usability. Starter slice no durability cost for death, no item loss, no trade. No automatic item theft through PK or disconnect. Multi-client equipment changes must not grant free HP refill or reset cooldowns.

Crafting flow: recipe unlocked -> preview required ingredients/currency and output -> server validate -> atomic consume once + output once -> log. Upgrade flow similarly idempotent. Explicit failure returns unchanged state; no partial materials taken on network timeout. All rewards and purchases use transaction/ledger with unique request ID. Stack limits and capacity checked before consuming inputs; overflow policy explicit.

## 7. Market and exploit controls
Prices/recipes are authored and versioned, with permitted discounts bounded by contract/reputation. Prevent buy/sell loops yielding free money, infinite-material crafting cycles, client-side price tampering, duplicate item IDs, overflows, race conditions, alt-character starter farms, guild reward duplication, refund abuse and paid power. Check item authenticity/ownership/class compatibility server-side on equip, sale, trade and upgrade. Record provenance for special items; restoration of lost inventory from backup needs auditable procedure.

## 8. Test and roadmap
Unit/integration: exact ledger conservation, no negative funds or quantities, retry/idempotency, concurrent purchase, invalid equipment, no stats from deleted item, repair cost, recipe rollback, inventory-full policy, vendor authorization, reconnect and backup restore. Performance: item state selective sync, not broadcast full inventory to nearby clients. First slice has one quest reward item and minimal inventory, no vendor economy required. Build a single shop transaction only after combat/quest persistence works; forge/upgrades later, trading/clan storage much later. Numeric prices and monetization need Director approval only when implementation is imminent.
