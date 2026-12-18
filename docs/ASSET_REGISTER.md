# Elsewrought — Asset Register & License Review

Version 0.2.0-draft | 2026-12-18 | P2 — Candidates only
[Character Art Pipeline](CHARACTER_ART_PIPELINE.md) · [Art direction](ART_DIRECTION.md) · [First Adventure](FIRST_ADVENTURE.md) · [Master plan](../PLAN.md)

## 1. What this register means
**Research only.** Each source below was found on the listed official publisher/creator page or a creator-controlled GitHub pack page on 2026-12-17; the **listed license** refers to that page's public claim, not a downloaded file-specific legal audit. No model file has been downloaded, imported, retargeted, optimized or tested. No project asset is approved or production-ready. **Director's updated target is semi-realistic stylized 3D with anime-influenced and natural-looking faces**; previous simplified low-poly character packs may only be engineering placeholders unless their visual compatibility is demonstrated. Budget is **0 PLN initially**. Some Quaternius packs may use a different QAL license, so never assume the publisher's whole catalog is CC0. Final license and compatibility must be checked against the exact pack/version and saved with the actual asset. No paid purchases without Director approval.

## 2. Asset candidates
| ID | Purpose | Candidate & source | Publisher-listed rights | Status / next check |
|---|---|---|---|---|
| A-001 | Town environment | [Quaternius Medieval Village MegaKit](https://quaternius.com/packs/medievalvillagemegakit.html) | Page lists CC0 | Candidate; verify precise downloadable subset/scale/GLB |
| A-002 | Main humanoid base | [Quaternius Universal Base Characters](https://quaternius.com/packs/universalbasecharacters.html) | Page lists CC0 | Candidate; rig, animation, Babylon and equipment compatibility **unverified** |
| A-003 | Character equipment appearance | [Quaternius Modular Character Outfits — Fantasy](https://quaternius.com/packs/modularcharacteroutfitsfantasy.html) | Page lists CC0 | Candidate; publisher states compatibility with base characters; test in engine |
| A-004 | Knight test actor | [Quaternius Animated Knight Pack](https://quaternius.com/packs/knightcharacter.html) | Page lists CC0 | Candidate; older visual style and animation/socket compatibility unknown |
| A-005 | Props, weapons and stalls | [Quaternius Fantasy Props MegaKit](https://quaternius.com/packs/fantasypropsmegakit) | Page lists CC0 | Candidate; exact download contents, material compatibility TBD |
| A-006 | Monster | [Quaternius Ultimate Monsters](https://quaternius.com/packs/ultimatemonsters.html) | Page lists CC0 | Candidate; select one creature and verify GLB/animations |
| A-007 | Alternate animated creature | [Quaternius Cute Animated Monsters](https://quaternius.com/packs/cutemonsters.html) | Page lists CC0 | Optional alternate; style/scale may be too cute |
| A-008 | Combat animations | [Quaternius Universal Animation Library 2](https://quaternius.com/packs/universalanimationlibrary2.html) | Page lists CC0 | Candidate; retargeting/source download tiers must be checked |
| A-009 | Future dungeon layout | [KayKit Dungeon Remastered](https://github.com/KayKit-Game-Assets/KayKit-Dungeon-Remastered-1.0) | Repo lists CC0 | Later alternative; visual compatibility separate |
| A-010 | Alternate avatar style | [KayKit Adventurers](https://github.com/KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0) | Repo lists CC0 | Alternative ecosystem; do not freely mix styles |
| A-011 | Alternate town | [Kenney Fantasy Town Kit](https://kenney.nl/assets/fantasy-town-kit) | Page lists CC0 | Candidate; matching rig and visual style TBD |
| A-012 | Prototype geometry | [KayKit Prototype Bits](https://github.com/KayKit-Game-Assets/KayKit-Prototype-Bits-1.0) | Repo lists CC0 | Placeholder only; no automatic use in final game |

**Special candidate note (2026-12-18):** A-002, A-003, A-004 and A-010 are **technical placeholder candidates**, not approved final character art. The new target may require sculpting/modifying a properly licensed humanoid, skin/hair shaders and compatible face morphs. No suitable free semi-realistic character rig has been verified. Do not copy any recognizable existing anime character, fan model or real-person likeness into this register without rights documentation.

No dragon entry is marked accepted: rigged/animated real-time suitability and commercial redistribution must be inspected first. No credible claim of a matched dragon license/animation pipeline is made here; do not use a model that cannot load into a realtime 3D engine.

## 3. Per-file approval record template
- Local asset ID and intended role:
- Pack title, author, website and **exact download URL**:
- Downloaded version/date, original filename, checksum:
- Exact applicable license/version and text copy path:
- Evidence of purchase/license/permissions/attribution, redistribution requirements:
- Modified by, modification log, derivative assets:
- File type and source geometry/rig/animations:
- Character scale, orientation, coordinates and skeleton metadata:
- Texture size, maps, material count, triangle count, draw calls:
- Legal iconography check (no gods/divine characters or religiously identified symbols), plus no unlicensed anime/real-person likeness:
- Browser GLB load, attachment/animation tests, performance profile:
- Status = candidate / license reviewed / technical pass / visual approval / approved for M#:
- Reviewer, decision date and blocking issues:

## 4. License/quality policy
CC0 licensing on publisher pages often permits commercial use, but still capture the exact license file associated with the downloaded asset. Other files inside ZIPs, demo scenes, music and fonts may have separate rights. Do not copy pack artwork from storefront preview into shipped UI without checking permission. Stock character packs are not evidence of exclusive ownership or unique design. Keep original credit/source in private asset provenance even if CC0 attribution is not legally required. Names such as Elsewrought and candidate place/monster names require separate trademark/brand review.
Avoid AI-generated third-party character likenesses, illegal copies and protected Dragon Mania Legends art/design. An original anime-influenced style is permitted; a direct recognizable anime character or costume needs authorization, even when obtained from a fan-made asset pack. Natural human-looking avatars are permitted without claiming to replicate a particular actual person. No user photo/voice import in the first playable. Verify religious-symbolism boundary manually, because asset pack licenses do not imply content suitability. Distinguish **availability**, **license permission**, **visual fit**, **rig compatibility** and **tested runtime integration** as five separate approval checks.

## 5. Immediate asset test to perform after G0
Download A-002 and A-003 or A-004; create one neutral character with one sword/shield and verify idle/walk/attack/guard in a minimal Babylon scene; separately test A-001 town module and A-006 one animated enemy. Log FPS, mesh/texture stats, animation joints, foot sliding, collision and ownership. If combinations fail, switch to a single compatible ecosystem rather than endlessly retargeting disparate assets. Do not purchase or merge assets before visual approval.


## 6. G0 follow-up screening — 2026-12-18
Publisher-page evidence reviewed; **no binaries downloaded, per-file audit or engine test performed**. Zero-cost tiers only. Candidates remain provisional, not approved final art.

| Candidate | Verified publisher evidence | Practical disposition |
|---|---|---|
| A-004 Animated Knight | [Publisher](https://quaternius.com/packs/knightcharacter.html): CC0, FBX/OBJ/Blend, animated Knight and accessories | Fallback; requires conversion/export of animated rig to glTF; exact guard/dodge and shield attachment unknown. OBJ does not preserve skeletal animation. |
| A-010 KayKit Adventurers 1.0 | [Creator repository](https://github.com/KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0): CC0 1.0 with LICENSE.txt, rigged animated characters, sword/shield accessories, glTF and 75 animations | Preferred first mechanical Knight candidate for fewer conversion/retarget steps. Pin the exact source revision; check individual mesh/animation files, actual Knight silhouette, guard/dodge clips and sockets. Low-poly only. Do not mix v1 assets with v2 animation assumptions. |
| A-001 Village | [Publisher](https://quaternius.com/packs/medievalvillagemegakit.html): CC0, glTF; only a portion is free | Select only free wall/roof/door modules; do not assume all 300+ pieces or source collisions are included. |
| A-006 Monsters | [Publisher](https://quaternius.com/packs/ultimatemonsters.html): CC0; format listing includes glTF, descriptive text lists FBX/OBJ/Blend | One non-divine creature as Mossfang stand-in; verify actual archive format and attack clip before choosing; do not assume glTF availability. |
| A-008 Animation Library 2 | [Publisher](https://quaternius.com/packs/universalanimationlibrary2.html): CC0, separate root-motion/in-place exports; only a subset free | Fallback only; exact free combat clips and retargeting must be verified. |
| A-013 Forest | [Quaternius Ultimate Nature](https://quaternius.com/packs/ultimatenature.html): CC0, FBX/OBJ/Blend; [KayKit Forest Nature](https://kaylousberg.com/game-assets/forest-nature-pack): free CC0 subset, glTF | Prefer KayKit free subset with A-010; use a few trees, rocks, shrubs; inspect actual download and visual fit. |

Recommendation: first mechanical test uses A-010, A-013 free KayKit subset, simple original graybox town/colliders and one rights-screened A-006 creature (or original geometric stand-in if clip/format unavailable). A-001 may replace graybox after fit check. No final art downgrade, no purchase, no crossover assets. The Director must accept temporary placeholder quality. Per-file license, checksum, rig/clip list, iconography, equipment attachment and Babylon import remain open. No runtime tests before G0 authorization.

## 7. Director approval and narrow import checkpoint — 2026-12-18
Approved free, rights-cleared temporary engineering assets and post-approval import testing; no final art approval. W1/W2 may begin with original primitive geometry, no third-party binaries required. Before each third-party import record source/archive/file hash, license text, redistribution/attribution, rig/clip list, iconography, material/attachment and Babylon WebGL2 import smoke. A-010/A-013/A-006 remain candidates only. Add jump/land/sprint/guard/dodge, preparation/release/recovery to first motion checklist; crouch/prone/climb deferred. No paid assets, unlicensed crossover, or false import pass. All file/import checks NOT RUN.
