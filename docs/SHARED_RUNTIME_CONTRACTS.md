# Elsewrought — Shared Client, Protocol & Persistence Contracts

Version 0.1.0-draft | 2026-12-18 | P3 — Interface-level design; no runtime implementation
[Platform architecture](PLATFORM_ARCHITECTURE.md) · [TDD](TDD.md) · [First Adventure](FIRST_ADVENTURE.md) · [Cross-platform QA](CROSS_PLATFORM_QA.md)

## 1. Purpose
Prevent divergent Web/Windows gameplay. This is a platform-neutral design contract for the first two-player Knight/quest slice; schema field types are **proposals**, not real API endpoints, compiled TypeScript definitions, database migrations, or deployed services. All client input and identities remain untrusted. Actual authentication design requires verification on both HTTPS browser and Windows WebView2 origins.

## 2. Versions and compatibility
```text
ClientBuildInfo {
  clientVersion: SemVer             // installed app or web build
  protocolVersion: integer          // message schema compatibility
  contentManifestVersion: string    // quest/asset definitions
  buildHash: string                 // immutable source build identifier
  platformLabel: "web" | "windows"  // diagnostics only, never trusted authorization
}
ServerCompatibility {
  protocolMin: integer
  protocolMax: integer
  activeContentVersion: string
  session: "valid"|"expired"|"revoked"
  action: "ok"|"refresh-required"|"update-required"|"maintenance"
}
```
The platform label changes render and window behavior only; it is not an authoritative party affiliation, a content eligibility override, or a store entitlement. A compatible stale client gets a clear refresh/update message rather than receiving inapplicable game events.

## 3. Character vs appearance schema separation
```text
CharacterIdentity {
  characterId: UUID
  accountId: UUID
  slotIndex: integer
  name: string
  raceId: string
  currentClassId: string
  level: integer
  xp: integer
  guildRank: string
  progressionRevision: integer
}
Appearance {
  characterId: UUID
  profileId: "semi_real"|"anime"
  originalPresetId: string
  selectedCosmeticPresetId?: string
  outfitVisualIds: string[]
  hairId?: string
  facePresetId?: string
  allowedMorphValues?: Record<string, boundedNumber>
  revision: integer
}
```
After the appropriate future license/sales gateway exists, an account entitlement may authorize a cosmetic preset ID. The character is **not cloned**, and changing appearances never changes underlying class/skill list/HP/XP, hitbox, inventory, guild credentials or story eligibility. Licensed anime characters, if rights acquired, are cosmetic appearances on existing characters. No store or licensed assets in 0 PLN slice.

## 4. Client intent protocol
Candidate reliable message envelope:
```text
CommandEnvelope {
  protocolVersion: integer
  requestId?: UUID             // durable mutation idempotency
  clientInputSeq?: uint64       // movement/input ordering
  sessionNonce: opaque          // server-issued; not a hardcoded client secret
  kind: limitedAllowedCommand
  body: typedValidatedFields
}
CommandResult {
  requestId?: UUID
  status: "accepted"|"rejected"|"already-applied"|"retryable"
  errorCode?: string
  serverRevision: integer
  serverTimeMs: integer
}
```
Allowed intents in initial slice: `move`, `aim`, `startAttack`, `guard`, `dodge`, `interact`, `acceptQuest`, `submitQuestProof`, `equipOwnedItem`, `joinRoom`, `leaveRoom`, `requestReconnect`. Never accept client-controlled `damage`, `xpGrant`, `guildRank`, `enemyKilled`, `rewardIssued`, `collisionBypass` or `teleport` authority. Position/move vector rates and action reach checked on server. `requestId` for operations with DB impact; input sequences for high-frequency commands. Do not retry every movement frame as a durable SQL transaction.

## 5. Server state/snapshot shape
```text
RoomSnapshot {
  roomId: string
  tick: uint64
  players: Array<{characterId, position, facing, actionState, hp, sp, displayAppearance}>
  enemies: Array<{spawnId, typeId, position, facing, hp, aiState}>
  objectiveHints: Array<{publicMarkerId, visible, progressState}>
}
```
The server exposes only data relevant to the authorized room. Inventory and hidden story flags never broadcast to unrelated players. `displayAppearance` contains approved visible cosmetic IDs, not license keys or private purchase order data. Client can interpolate movement visually, but combat/state transitions reconcile to server outcomes. Account IDs, login tokens, exact session credentials and hidden quest spoilers do not belong in public room snapshots.

## 6. First quest and reward ledger
Stable identifiers, illustrative:
- `quest.old_road_disturbance.v1`, `npc.guild_brackenford_receptionist`, `enemy.mossfang`, `object.anomaly_marker`.
- `QuestProgress(characterId,questId,state,objectiveRevision,contentVersion)`, `EncounterParticipation(characterId,encounterId,eligible)`, `Proof(characterId,questId,proofId,serverIssued)`.
- `RewardLedger(characterId,questId,rewardType,grantId,requestId)` with unique per eligible award and `InventoryItem` ownership.
- Server turn-in transaction atomically validates proof, inserts unique reward grant, adds XP/item and transitions to rewarded. If request repeats or desktop reconnects after a lost response, return committed result and no second item.
- No platform-specific quest copies, inventory tables or per-client save files. Durable character state resides server side; Windows local settings store only nonsecret UI preferences.

## 7. Auth/session switching
Distinguish account session from active character room ownership. Web auth cookie/HTTPS origin and Tauri local app origin may differ; define secure web/login handshake and session exchange **after** real WebView2 tests rather than assume sharing browser cookies. Propose single active **character** session: if a user joins on Windows while already in Web, show explicit conflict/takeover flow and safely revoke old room authority, without deleting recorded quest progress. Room reconnection resumes server-owned objective state; it is not a login token grant or proof of account ownership. Private story roster validated on server independently of platform.
Common error codes: AUTH_REQUIRED, SESSION_EXPIRED, ACCOUNT_FORBIDDEN, CHARACTER_NOT_OWNED, ALREADY_ACTIVE, ROOM_ACCESS_DENIED, PROTOCOL_MISMATCH, ACTION_COOLDOWN, NOT_IN_RANGE, NOT_ELIGIBLE, QUEST_PROOF_INVALID, REWARD_ALREADY_GRANTED, SERVER_UNAVAILABLE. User-facing text clear and localizable; never show raw session/token values.

## 8. World and asset metadata
```text
AssetManifest {
  version: string
  buildHash: string
  objects: Array<{
    contentId: string
    uri: allowedBundledOrTrustedURL
    sha256: string
    byteSize: integer
    mimeType: string
    licenseAssetId: string
    critical: boolean
  }>
}
```
The downloaded GLB/texture/audio content is **data**, not executable JS. Local game code bundled in Windows app; browser JS served from controlled site. Content authoring and versioning shared; verify actual IP license rights before including in desktop installer or web CDN. No anime fan model without rights. Asset hashes and exact filenames may change with build, while stable content IDs preserve inventory and quest references.

## 9. Desktop-specific capability safety contract
- No direct Rust/native access from normal gameplay code, except through narrow typed adapter where necessary.
- No arbitrary shell execution, file-system scanning, webcam/microphone permission or remote HTML running under privileged capabilities.
- `requestFullscreen`, `exitFullscreen`, `openApprovedExternalLink`, `getClientBuildInfo`, `getGraphicsSettings`, `notifyUpdateAvailable` are optional adapter operations. Errors must not crash game session.
- Configured CSP limits scripts, frames, connect-src and asset sources; origin, OAuth redirect, WebSocket paths and update endpoints approved separately.
- Installer and updater signing keys **never** included in client repo or local runtime diagnostics.

## 10. Tests to generate at implementation
Protocol enum and invalid payload tests; stale client version; movement seq replay; out-of-range attack; forged XP proof; same requestId duplicate reward; concurrent quest claims; cross-platform login takeover; character ID unchanged after appearance switch; web vs desktop state snapshots same schema; room snapshots hide private fields; desktop plugin permissions narrow. All unimplemented and NOT RUN. Add test fixtures to packages/protocol and packages/game-rules once G0 permits source code. The goal is to create an **executable contract** next, not to grow this design file forever.
