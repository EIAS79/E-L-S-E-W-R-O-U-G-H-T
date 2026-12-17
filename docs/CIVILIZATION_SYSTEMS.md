# Elsewrought — Civilization, Dungeons & Clans

Version 0.2.0-draft | 2026-12-13 | P1 — World systems
[GDD](GDD.md) · [World lore](WORLD_LORE.md) · [Magic system](MAGIC_SYSTEM.md) · [Master plan](../PLAN.md)

## 1. Director requirements and creative boundary

Director additions: populated empires, cities and towns with NPCs (including NPC adventurers); dungeons with levels/floors; clans distinct from guilds and squads; blacksmiths, shops, restoration/service locations and places to learn skills or evolve. The Director explicitly wants to avoid specific religions, gods and divinity in the game. This latest instruction supersedes incompatible earlier universe and character-creation decisions.

Clarified Director boundary: magic and supernatural fantasy are allowed, including life/death magic. The restriction concerns gods/deities, divine characters, and buildings or symbols that represent a religion (e.g. a Christian church). Do not depict a renamed god in an equivalent role. Do not extrapolate this into a ban on reincarnation, soul or spirit mechanics, summoning, necromancy, fictional magical rituals, fantasy terminology or the existing class system. Avoid religiously identified iconography in the art and UI; use neutral architecture. This is a creative product constraint, not a religious ruling. The earlier overly broad interpretation is superseded.

Proposed narrow adjustments: Warden of Beyond is a powerful finite ancient dimensional guardian, potentially a living entity or construct, not a god. The First Wrought are ancient finite beings with knowledge of dimensional forces; do not make them creators of existence or objects of worship. Primordial dragons remain powerful mythical creatures, not divine beings. Preserve all three magic sources' gameplay roles, replacing the source label Divine Power with Aetheric Energy (a fictional natural energy channeled through techniques, crystals and artifacts). A chosen starting enhancement is the neutral presentation of the previous blessing; preserve its benefits and selection. Keep Paladin, Necromancer, Death Knight, Healer and their existing class mechanics; Paladin is a magical protective knight without a religious order. The proposed Saint branch may use the neutral title Lifewarden, pending review. Keep reincarnation, multiple origins, life/death, soul, spirit and summoning as fictional fantasy; no blanket change to their mechanics. Church service becomes Restoration Center or Healing Hall; Advancement Hall and Training Academy retain separate progression functions. Neutral temple-like architecture is acceptable if not representing a religion. Specific names and aesthetic choices remain draft; review assets for religious imagery before release. No gameplay code or asset validation.

## 2. Living settlements

Settlement hierarchy (proposed): village -> town -> city -> imperial capital; independent cities and kingdoms can use same modular systems. Each has population, architecture, trade, law jurisdiction, guild branch or travel links, services and local quests proportional to scale. A starter town should be readable and walkable rather than a giant decorative city.

NPC categories:
- Residents: named or ambient inhabitants, everyday dialogue and small routines.
- Merchants/crafters: defined inventories, prices, interactions and service permissions.
- Guild staff: register, issue contracts, verify proof, rank promotion.
- Guards: patrol, warn, respond to eligible crimes under future law rules.
- NPC adventurers: simulated fictional residents with classes, ranks, equipment, routes and quest-like behavior. Clearly distinguish NPCs from actual connected players; no fake real-user accounts, misleading online counts or pretending automated dialogue is a human.
- Trainers/researchers: teach skills, assess class/race advancement, provide lore.
- Story characters: authored dialogue, private story variants and checkpoints.
- Enemies/creatures: distinct from non-hostile NPCs, with explicit targetability.

Proposed NPC behavior progression: authored idle/walk/dialogue -> scheduled local routines -> patrol/interaction -> controlled quest/encounter behavior. Avoid simulating every resident's full life or requiring generative AI for basic NPCs. Server authoritative interactions, state changes and transactions; client may render cosmetic ambient routines within budget. Essential shared services cannot be permanently removed by players. NPC damage/hostility governed by region and entity category; avoid griefing. Names, silhouettes and interaction indicators clarify real players, NPC adventurers, merchants and enemies. Story-specific NPC states may differ in private instances without corrupting shared services.

## 3. Settlement services

| Location | Function |
|---|---|
| Adventurers' Guild | Registration, contracts, proof verification, ranks, notices |
| Blacksmith / Forge | Repair, upgrade, craft and inspect compatible weapons/armor |
| General shop | Consumables, materials and ordinary equipment |
| Specialist shops | Weapons, armor, alchemy, scrolls and creature supplies |
| Restoration Center | HP/MP/SP recovery, injury/status treatment, checkpoint or respawn service as approved |
| Advancement Hall | Class and racial evolution eligibility, trial access, confirmation |
| Training Academy | Learn/equip skills, practice class mechanics, trainers and respec if approved |
| Archive / Research Center | Maps, world knowledge, identified relics and dimensional research |
| Inn | Rest and local information; optional lodging/checkpoint |
| Clan Hall | Persistent clan administration, notices and optional social space |
| Gate Station | Validated travel, permits and discovery checks |
| Marketplace / Arena | Trade or legal competitions in later releases |

Use a non-religiously identified Restoration Center instead of a church. Restoration can include fictional life magic, healing, medicine and recovery; advancement is verified training and achievement. Services may share a building in small towns; one guild NPC can offer multiple menus in the slice. Avoid mandatory long walks for routine services and avoid pay-to-progress systems. All purchases, repairs, grants and upgrades validate inventory/currency and persist atomically; prices, crafting/repair failure and economy balancing belong in ECONOMY.md. Training and advancement preview skills, prerequisites, ordinary branches, compatible equipment and costs; hidden branches stay hidden until discovered. Server validates evolution eligibility; no client or NPC dialogue alone awards progression. Consider remote loadout preview, while permanent evolution happens at authorized location/trial. No new separate XP tracks for using facilities.

Detailed contract proof, floor eligibility and quest replay are in [Guilds & Quests](GUILDS_QUESTS.md); shop/forge economy in [Economy & Equipment](ECONOMY_EQUIPMENT.md); clan and squad permission details in [Social & Multiplayer](SOCIAL_MULTIPLAYER.md).

## 4. Dungeons and floors

Dungeon = bounded adventure location with an entrance, authored or controlled layout, encounter rules, objective, proof and reward. Dungeon tier/difficulty (e.g. H–SSS qualification), recommended character level, and floor number are three separate concepts. Floor 5 is not character level 5 or necessarily guild rank F. Proposed variants: ruins, caves, towers, underground labyrinths, abandoned facilities, dimensional rifts and creature lairs. Some dungeons open to public exploration; story and progression dungeons are private to a solo player or invited squad (max six), never unrelated players. Public entrances can be shared without enabling random invasion of private floors.

Example dungeon: The Buried Archive (working title)
- Entrance: confirm contract, recommended level/rank, party, difficulty, rules and rewards.
- Floor 1: scouting, simple mobs and discovery.
- Floor 2: branching routes, traps/puzzle and encounter.
- Floor 3: elite guardian/miniboss and checkpoint.
- Floor 4: resource/positioning challenge and discovery.
- Floor 5: final boss, proof, reward and exit.
Five floors illustrative only. Short dungeons may have one to three floors; long multi-floor towers later. Use stairs, gates, elevators or passage nodes, not mandatory loading per room. Floors can have distinct terrain, enemy sets, objectives, hidden rooms, chests and checkpoints. Bosses may occupy milestone floors; no requirement that every floor has one. Floor progression must not be a repetitive copy/paste stat increase.

Dungeon session lifecycle: eligibility -> create/join private instance or public zone -> enter floor -> complete objectives -> checkpoint/unlock next floor -> boss/final objective -> proof/reward -> exit/record. Save individual verified completion, session floor/checkpoint policy, boss state, loot rights and return location. Reconnect grace and host/leader departure rules; no indefinite reservation. Propose replay from permitted checkpoint, not free repeated unique reward. First-clear, repeatable and limited contracts explicitly differentiated. No automatic rank promotion from floor alone; guild verifies proof. Solo viable main-story dungeons and scalable squad encounters; optional high-difficulty group-only challenges clearly labeled. No forced PvP inside story dungeons. Friendly-fire off by default. Sanctioned competitive dungeons, if ever added, separate rules.

Difficulty: enemy mechanics, readable telegraphs, layout and resource management, not only HP inflation. Rank and level gates transparent; no excessive punishment for disconnects. Checkpoints, defeat/retry, party eligibility, reward attribution, daily/limited resets, private instance capacity and economy need detailed QUEST/COMBAT/TDD design. Prevent repeat chest claim, duplicate rewards after reconnect, floor skip by teleport, unauthorized joining and kick-before-reward. Server validates floor transitions, boss defeat, proof and claim; test normal, failure, replay and two-client cases. First slice remains town + forest, one enemy and one quest. Later prove one private one-floor dungeon before building multi-floor content.

## 5. Clan, guild and squad distinction

| Organization | Definition | Membership | Main purpose |
|---|---|---|---|
| Adventurers' Guild | Cross-border NPC-operated public institution | Registered adventurers, independent of clan/squad | Contracts, ranks H–SSS, verification, training |
| Clan | Persistent player-created social organization | Many characters; exact cap TBD | Long-term community, identity, collective achievements |
| Squad | Temporary or persistent operational party | At most six including leader | Active cooperative exploration, story, dungeon or competition |

Clan is not required for guild registration, solo play, class progression or squad membership. A squad may include characters from different clans. A clan may organize multiple squads but cannot increase the six-player story instance cap. Propose one clan per character initially; no account-level automatic membership; shared account sanctions cannot be bypassed through alternate characters. Player guilds mentioned in earlier documents are replaced by clans; use guild for NPC public institution to avoid duplication. Guild rank is individual achievement; clan standing and competitive ranking are separate.

Proposed clan features: name, tag, emblem, description, leader/officers/members, invite/application/accept/leave, role permissions, announcements, roster, event organization, clan achievements and optional hall. Membership cap, creation fees, eligibility, ownership transfer, inactivity succession and dissolution rules TBD. No compulsory clan daily tasks. Shared clan treasury/storage, territorial wars, alliances, clan rankings and faction control deferred until economy, law, moderation and concurrency are proven. No automatic criminal guilt for clan affiliation; verified individual actions matter. Clan notoriety if later approved requires explicit evidence/participation rules. Moderation/reporting for names, symbols, messages and behavior. Server validates membership, role permission, invitation expiry, capacity and unique name rules; audit consequential actions and prevent unauthorized transfers. No full clan system in first slice.

## 6. Roadmap, test and open decisions

- First playable: one starter town, one forest, one guild quest NPC (other ambient NPCs only if budget), basic safe interaction and quest proof, two simultaneous clients; no expanded city simulator, full shop/crafting economy, clan or dungeon suite.
- After core loop: add one merchant or trainer and limited NPC routines; prototype one private dungeon floor; test checkpoint, rewards, access isolation and reconnect; then expand floors.
- Later: implement Advancement Hall and skills with class/race lineage tests, blacksmith and shop economy, broader city services and populated regions; implement persistent clans after account/membership/moderation foundations.
- Review world lore, characters, visuals, UI, dialogue, titles, audio and assets for gods, divine characters or religiously identified symbols/buildings before release; ordinary fantasy magic remains allowed. Earlier Git history may retain superseded text in public commits; current main documents are authoritative. No destructive history rewrite or privacy change without owner approval.
- Open: exact clan cap, dungeon difficulty and floor rules, economy/repair costs, starter services, NPC schedules, origin and sensitive magic/title terminology, asset feasibility. All detailed values and names are proposals; Director requirement for the clarified no-deities/religious-symbolism boundary and new world systems is recorded. G0 unchanged. Next design work: first class kit and combat, then first quest, minimal town layout and dungeon prototype design, followed by assets and TDD.
