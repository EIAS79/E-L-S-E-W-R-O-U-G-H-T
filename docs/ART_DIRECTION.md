# Elsewrought — Art Direction, Camera & Asset Feasibility

Version 0.2.0-draft | 2026-12-18 | P2 — Style direction selected, practical art approval pending
[Character Styles & Monetization](CHARACTER_STYLES_MONETIZATION.md) · [Character Art Pipeline](CHARACTER_ART_PIPELINE.md) · [Asset register](ASSET_REGISTER.md) · [UI wireframes](UI_WIREFRAMES.md) · [Combat](COMBAT_SYSTEM.md) · [First Adventure](FIRST_ADVENTURE.md) · [Master plan](../PLAN.md)

## 1. Visual goal and authority
**Director-selected visual direction (2026-12-18): semi-realistic stylized 3D fantasy**, with anime-influenced character faces/hairstyles alongside more natural-looking human avatars and room for original fantasy races. Characters should share a coherent semi-realistic anatomy/materials/lighting style rather than mixing incompatible cartoon/photoreal meshes. This replaces the earlier assumption that simple low-poly artwork defines the final aesthetic. Low-poly/free packs remain possible **engineering placeholders only**. In the first browser prototype, use an **elevated rotatable third-person** camera; switchable first/third-person is a later Director-approved target. Actual character samples, rig/animation compatibility, aiming scheme and final palette **not yet approved or imported**. See [Character Art Pipeline](CHARACTER_ART_PIPELINE.md).

Creative boundary: no depiction of gods/divine characters and no buildings or symbols representing a specific religion (including Christian church aesthetics). Ordinary fantasy magic, life/death powers, reincarnation, magical creatures, spirits, necromancy and neutral monumental architecture are permitted. Art review checks symbols, altars, religious windows/crosses, NPC character titles and misleading deity-like representation. No blanket prohibition on fantasy ruins or spectacular towers.

**Additional Director direction (2026-12-18):** character selection offers both **Semi-Realistic** and **Anime** presentation routes, each allowing original custom designs. The Anime route may later include **licensed purchasable existing-anime characters**, dependent on separate commercial rights. A style route can use different face meshes, materials/hair and controlled morph ranges, while sharing gameplay collision and as much rig/animation infrastructure as technically possible. Do not equate style switching with an effortless mesh conversion. First Knight asset may be a temporary engineering model; no actual anime crossover models or paid assets in first slice. See [Character Styles & Monetization](CHARACTER_STYLES_MONETIZATION.md).

## 2. Pillars and palette
- Readable action first: attacks, defense, silhouettes and ground targeting immediately understandable.
- One coherent asset ecosystem: prefer a consistent semi-realistic/anime-influenced character style and complementary world materials; avoid mixing incompatible low-poly and photoreal proportions and topology.
- Distinct places: Brackenford uses warm neutral stone/wood/linen, Mossveil forest uses natural greens and subdued blues, anomaly uses restrained cool teal/violet accents.
- Character identity: one reusable humanoid rig and silhouette, natural and anime-influenced face preset paths, modular equipment and future fantasy racial parts. Do not promise eight fully animated classes, face photos or full morph editor in slice.
- Immersion/performance: simple materials, baked lighting where practical, controlled vegetation, no expensive volumetrics, subtle atmospheric fog and accessibility settings.

Proposed color references (not brand canon): stone #77736A, wood #70543B, foliage #4B7755, water #4E8390, warm lantern #D5A36B, anomaly accent #7785B6, danger #C96659, UI parchment #DAD2BE, UI charcoal #252A2C. Contrast to be tested; no color-only objective, danger or team signaling. UI has both text/icon and color; minimize decorative effects that obscure telegraphs.

## 3. Camera and controls
First playable: elevated third-person perspective, approximately 35–55-degree pitch, view orbit rotation and zoom, character/aim visible. Recommend perspective projection with light damping, adjustable sensitivity, camera collision/occlusion avoidance, and cursor-ground targeting for initial combat; **must test** because right mouse is assigned guard and middle drag is proposed for orbit. Camera-relative WASD, no diagonal speed exploit. First-person view later needs distinct hands, near-field animations, target/visibility fair play and motion comfort; keep collision gameplay identical between views and prevent seeing through walls. Full camera-switch not a prototype gate.
Test camera for occluded enemy, wall camera clipping, marker readability, dense forest, narrow roads, 2-player overlap and color-blindness. No unreadable visual effects for attack warning; use shape/audio and pre-hit timing.

## 4. Environment module inventory
Town: spawn plaza, protected guild front and counter, small houses, path/road, signpost, fence, light props, one interactable NPC and checkpoint.
Forest: modular trees, plants, boulders, path, clearing, stream/pond or simple water, marker/ruin, controlled enemy spawn and return route.
Future set dressing: blacksmith forge/shop/restoration/training façades, cavern and one-floor dungeon prototypes, city skyline/gate travel, varied dimensional climates. Start with **few reusable modules** and deliberate sightlines rather than dozens of unique buildings.
No religiously identifying statues, crosses, stained-glass iconography or deity representations in purchased packs unless removed/reworked with appropriate rights.

## 5. Characters, rigs, animation and VFX
Use one shared humanoid rig for first two characters as a **technical milestone**; it may be a visually rough free placeholder while the intended semi-realistic/anime-influenced aesthetic is evaluated. One initial Knight sword/shield rig and one enemy species need idle, move, telegraph, attack, hit and defeat. Required animation list: humanoid idle/walk/run (sprint optional), basic slash, skill strike, guard/defensive action, turn/hit/death, interact; dodge if included. Ensure animation names, frames, orientation and root motion match server motion. No long-term full facial/voice/body customization until rig/armor compatibility validated.
Equipment attachment sockets, hold/weapon pivot, collision proxy and shadow foot placement must be inspected in actual browser. Plan separate LOD/instancing before large settlements. One dragon **encounter OR companion** as later asset feasibility milestone; no copyrighted references or asset copying.
VFX: one sword swing trail/hit cue, enemy telegraph, quest proof indicator, low-cost anomaly shimmer; avoid bloom overload, flashing risks and particle spam. Audio licensed separately (or placeholders); include subtitles/text for cues.

## 6. Proposed GLB/Blender pipeline
Source license/download archived separately from public redistributed assets when terms require. Import FBX/Blend/glTF into Blender, normalize to meters and consistent coordinate conventions, apply transforms, create collision proxy, ensure materials/textures and animation names. Export glTF 2.0 binary GLB for Babylon, import through official loader; test handedness/orientation and skin weights, and verify retargeting. Filename pattern: world_category_asset_variant_version.glb; stable IDs in content data, not inferred file names. Asset register records upstream pack, author, license, source URL, original filename, modifications, export version, texture dimensions, poly counts, rig/animation compatibility, rights screenshot/hash and review status.
Texture trial: 512px–1024px typical for many small props, larger only if needed; texture compression formats and color space validated in target browsers. Mesh budgets are **measurement targets** not one-size-fits-all poly caps. Start measuring total scene triangles/draw calls, texture/GPU memory and frame times on user hardware before setting final polygon thresholds. Use instancing, merged static meshes, LODs, occlusion/visibility and lazy assets when profiling demonstrates benefit.
Browser baseline WebGL2; WebGPU optional future optimization, never sole rendering path. For first-zone compressed critical assets, proposal 20 MB ceiling; measure actual first-view transfer and adjust with director rather than silently sacrificing clarity. Proposed target 60fps on named midrange desktop, 30fps fallback on lower hardware; monitor p95 and worst spikes.

## 7. Asset acquisition candidates
Use [Asset Register](ASSET_REGISTER.md) for researched **publisher-claimed license listings**, candidate packs and remaining compatibility checks. Quaternius/KayKit packs may accelerate mechanical testing but **must not be treated as visually approved** for the selected semi-realistic look. A suitable compatible free humanoid with semi-realistic face morphs may not exist; verify before relying on it. Prefer one consistent character rig and carefully adapt environment assets only where the license permits. No pack downloaded, license copy captured, model imported or animation tested yet. Specific pack pages can have different license terms and free/paid contents; no blanket assumption from publisher FAQ. Any asset from marketplace must be inspected by asset/version and permitted distribution.

## 8. Proposed approval sample and mockups
Before mass production, prepare one **original visual sample** with a natural humanlike face preset and an anime-influenced face preset (both on a compatible rig if feasible), a Knight outfit, one town corner and forest clearing; verify lighting cohesion, attacks and equipment silhouette. A free low-poly mockup may demonstrate controls but does not approve the final appearance. The director approves this sample or provides explicit correction. UI layout drafts in [UI Wireframes](UI_WIREFRAMES.md); no images/art have been generated or approved. A selected moodboard screenshot must be original/appropriately sourced, with source recorded.

## 9. Art feasibility checklist and G0 blockers
[ ] Director approves one visual sample/moodboard direction, camera angle and HUD style.
[ ] One permitted rigged humanoid imported and correctly animated in target browser.
[ ] Natural-looking and anime-influenced character appearance paths demonstrated coherently, or separately scoped for post-slice expansion with no false claim that placeholder art meets target.
[ ] One enemy model imported with attack/readable telegraph.
[ ] Town/forest modules visually coherent in the same scene.
[ ] Asset source, exact license text, modification rights, available formats and restrictions stored in register.
[ ] No prohibited religious symbols/deity representation.
[ ] Camera/aim readability confirmed for proposed control scheme.
[ ] Device profile measured on actual reference hardware; no invented performance results.
[ ] Dragon candidate available for later M6 without delaying first quest.
Approved starting budget: **0 PLN** (no paid assets, providers or subscriptions). Open: laptop/desktop CPU/GPU/RAM, exact free rig feasibility and visual sample, final art/asset compatibility and review. A direction preference is not a finished production asset. No game code until G0.
