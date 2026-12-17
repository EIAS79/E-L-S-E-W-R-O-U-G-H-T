# Elsewrought — Art Direction, Camera & Asset Feasibility

Version 0.1.0-draft | 2026-12-17 | P2 — Visual design, proposed for Director approval
[Asset register](ASSET_REGISTER.md) · [UI wireframes](UI_WIREFRAMES.md) · [Combat](COMBAT_SYSTEM.md) · [First Adventure](FIRST_ADVENTURE.md) · [Master plan](../PLAN.md)

## 1. Visual goal and authority
Working style: **serious stylized low-poly 3D fantasy** with clean forms, readable silhouettes, textured-enough environments and expressive lighting, in a browser using an elevated third-person orbit camera. Avoid hyperrealism and exaggerated mobile-casual proportions unless Director prefers otherwise. Isometric feel is a presentation choice, not a requirement for an orthographic locked camera. First-person/third-person switching with full rotation remains a long-term Director requirement, not included in first slice. Visual style, environment moodboard and actual candidate models **not yet approved or imported**.

Creative boundary: no depiction of gods/divine characters and no buildings or symbols representing a specific religion (including Christian church aesthetics). Ordinary fantasy magic, life/death powers, reincarnation, magical creatures, spirits, necromancy and neutral monumental architecture are permitted. Art review checks symbols, altars, religious windows/crosses, NPC character titles and misleading deity-like representation. No blanket prohibition on fantasy ruins or spectacular towers.

## 2. Pillars and palette
- Readable action first: attacks, defense, silhouettes and ground targeting immediately understandable.
- One coherent asset ecosystem: prefer a consistent primary pack family, not mixing different low-poly proportions and texture styles indiscriminately.
- Distinct places: Brackenford uses warm neutral stone/wood/linen, Mossveil forest uses natural greens and subdued blues, anomaly uses restrained cool teal/violet accents.
- Character identity: compatible modular equipment and restrained class accent differences; avoid promises of eight fully animated class sets in slice.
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
Use one shared humanoid rig for first two characters, with possible color/helmet variation; one initial Knight sword/shield rig; one enemy species with idle, move, telegraph, attack, hit, defeat. Required animation list: humanoid idle/walk/run (sprint optional), basic slash, skill strike, guard/defensive action, turn/hit/death, interact; dodge if included. Ensure animation names, frames, orientation and root motion match server motion. No long-term full facial/voice/body customization until rig/armor compatibility validated.
Equipment attachment sockets, hold/weapon pivot, collision proxy and shadow foot placement must be inspected in actual browser. Plan separate LOD/instancing before large settlements. One dragon **encounter OR companion** as later asset feasibility milestone; no copyrighted references or asset copying.
VFX: one sword swing trail/hit cue, enemy telegraph, quest proof indicator, low-cost anomaly shimmer; avoid bloom overload, flashing risks and particle spam. Audio licensed separately (or placeholders); include subtitles/text for cues.

## 6. Proposed GLB/Blender pipeline
Source license/download archived separately from public redistributed assets when terms require. Import FBX/Blend/glTF into Blender, normalize to meters and consistent coordinate conventions, apply transforms, create collision proxy, ensure materials/textures and animation names. Export glTF 2.0 binary GLB for Babylon, import through official loader; test handedness/orientation and skin weights, and verify retargeting. Filename pattern: world_category_asset_variant_version.glb; stable IDs in content data, not inferred file names. Asset register records upstream pack, author, license, source URL, original filename, modifications, export version, texture dimensions, poly counts, rig/animation compatibility, rights screenshot/hash and review status.
Texture trial: 512px–1024px typical for many small props, larger only if needed; texture compression formats and color space validated in target browsers. Mesh budgets are **measurement targets** not one-size-fits-all poly caps. Start measuring total scene triangles/draw calls, texture/GPU memory and frame times on user hardware before setting final polygon thresholds. Use instancing, merged static meshes, LODs, occlusion/visibility and lazy assets when profiling demonstrates benefit.
Browser baseline WebGL2; WebGPU optional future optimization, never sole rendering path. For first-zone compressed critical assets, proposal 20 MB ceiling; measure actual first-view transfer and adjust with director rather than silently sacrificing clarity. Proposed target 60fps on named midrange desktop, 30fps fallback on lower hardware; monitor p95 and worst spikes.

## 7. Asset acquisition candidates
Use [Asset Register](ASSET_REGISTER.md) for verified **publisher-claimed license listings**, candidate packs and remaining compatibility checks. Quaternius and KayKit each have potential coherent style ecosystems; do not assume their textures/rigs work together. Prefer Quaternius medieval village, characters and props as initial candidate; KayKit dungeon kit as later alternative, not a mandatory style mix. No pack downloaded, license copy captured, model imported or animation tested yet. Specific pack pages can have different license terms and free/paid contents; no blanket assumption from publisher FAQ. Any asset from marketplace must be inspected by asset/version and permitted distribution.

## 8. Proposed approval sample and mockups
Before mass production, build an inexpensive **visual sample**: one character stands beside guild NPC in a small plaza; short transition to forest clearing; enemy telegraph against foliage; attack/dodge readability; HUD and quest marker visible. The director approves this sample or provides explicit correction. UI layout drafts in [UI Wireframes](UI_WIREFRAMES.md); no images/art have been generated or approved. A selected moodboard screenshot must be original/appropriately sourced, with source recorded.

## 9. Art feasibility checklist and G0 blockers
[ ] Director approves one visual sample/moodboard direction, camera angle and HUD style.
[ ] One permitted rigged humanoid imported and correctly animated in target browser.
[ ] One enemy model imported with attack/readable telegraph.
[ ] Town/forest modules visually coherent in the same scene.
[ ] Asset source, exact license text, modification rights, available formats and restrictions stored in register.
[ ] No prohibited religious symbols/deity representation.
[ ] Camera/aim readability confirmed for proposed control scheme.
[ ] Device profile measured on actual reference hardware; no invented performance results.
[ ] Dragon candidate available for later M6 without delaying first quest.
Open: budget, laptop/desktop GPU, exact art pack selection, final moodboard. This draft is not approval and does not authorize implementation until G0.
