# ELSEWROUGHT — Semi-Realistic Character Art & Customization Pipeline

Version 0.1.0-draft | 2026-12-18 | Character art architecture
[Character Styles & Monetization](CHARACTER_STYLES_MONETIZATION.md) · [Art direction](ART_DIRECTION.md) · [Character creation](CHARACTER_CREATION.md) · [Asset register](ASSET_REGISTER.md) · [G0 review](G0_REVIEW.md) · [Master plan](../PLAN.md)

## 1. Director's clarified visual direction
Approved: semi-realistic **stylized 3D fantasy**, with anime-influenced character appearances and the ability to make natural-looking human avatars as well as fantasy races. Characters need not be fully realistic or fully anime; a consistent middle ground is the project's **target aesthetic**. Knight is the first prototyped class; elevated rotatable third-person is first camera, with first/third switching later. Initial spend ceiling **0 PLN**. Reference development PC unknown. The final look depends on tested asset/rig compatibility and a Director-approved visual sample.

The Director mentioned possibly introducing real characters from existing anime, and designing real-life-looking people. These are **possibilities**, not unconditional approval to copy protected fictional or real persons. An exact recognizable anime character or officially branded costume/weapon/name is not a cheap shortcut; use it in distributable game content only if the relevant rights are documented (potential future licensed crossover). Noncommercial/free distribution alone does not grant those rights. Do not copy ripped assets, fan models with unverified derivative rights, faces, voices or signature designs. Similarly, recreating an identifiable real person requires appropriate consent/rights and privacy safeguards; original broadly human-like avatars and a player's manual construction of their own appearance need no likeness-upload workflow. No face-photo upload, automated 1:1 real-person impersonation or AI face-matching in the first playable. Public GitHub must contain no unlicensed copied character assets.

Relevant external references (verify at release):
- EUIPO on protected fictional character designs, trademarks and copyright: https://www.euipo.europa.eu/en/news/from-videogame-characters-to-ai-avatars-an-ip-story
- EUIPO on required rights for commercial game projects: https://www.euipo.europa.eu/en/news/game-on-navigating-intellectual-property-in-esports
- Blender morph/shape-key fundamentals: https://docs.blender.org/manual/en/5.2/animation/shape_keys/introduction.html
- EDPB personal-data processing basics: https://www.edpb.europa.eu/sme/learn-the-basics/data-protection-basics_en

**Director clarification 2026-12-18:** two explicit player-facing visual style routes, **Semi-Realistic** and **Anime**, not merely one fixed blend. Both offer original custom characters. An eventual Anime catalog can sell real characters from existing series only via official rights-holder licenses. A creator tab or later style editor is a proposal; actual immediate style switch remains undecided. **Director confirmed licensed existing-anime characters will be cosmetic playable appearances applied to existing characters, using their normal Elsewrought class and skills—not unique crossover classes or powers.** See [Character Styles & Monetization](CHARACTER_STYLES_MONETIZATION.md). See [Character Styles & Monetization](CHARACTER_STYLES_MONETIZATION.md) for product, IP, technical and optional-purchases boundaries.

## 2. Visual identity, not two incompatible games
**Character surfaces**: readable semi-real anatomical body proportions, appealing but not photoreal skin, moderate eye/iris stylization, believable hair masses, controlled highlights, consistent armor and cloth detailing, readable expressions and consistent face lighting.
**Anime influence**: optional softer/higher-volume hairstyle silhouettes, slightly enlarged eyes, expressive eye/eyebrow shapes, certain stylized nose/jaw presets, sharper heroic silhouettes and distinctive fantasy accents. These are optional choices; not forced onto every human.
**Natural-looking influence**: human facial proportions, noses, jaw shapes, lips, eye sizes and hairstyles, varied skin tones and face markings. Avoid photogrammetry requirements and realistic-person copying.
**Environment cohesion**: stylized realistic-enough town/forest architecture, color and lighting matched to character surfaces. A character should not look imported from a separate cartoon game while the environment looks photoreal. “Low-poly” is a performance technique, not the controlling visual identity; earlier “serious low-poly only” draft is superseded.

Do not promise that two arbitrary character packs can be mixed merely by applying the same shader. Proportions, texture definition, normals, topology, rig, animations, eyes and hair all contribute to cohesion. Asset candidates in ASSET_REGISTER may be suitable for mechanical tests but aesthetically insufficient for target quality.

## 3. Character creator: layered capability model
**Long-term creator goal**: a single consistent character system with humanlike and anime-influenced faces plus original fantasy racial features.
- Shared humanoid base skeleton/hitbox rules for compatible races; per-race horns/ears/tails/wings are attached variants or special rigs only when animation/collision budgets permit.
- Start with curated neutral face presets, eye and hair variations and skin tone/outfit material variations; user can choose natural or slightly more anime-like presets without changing combat class.
- Later: controlled shape keys/morph targets for eyes, brow, cheeks, jaw, nose, lips and certain body-shape ranges; keep parameters within rig/skin-weight limits. Hairstyle, color and materials independent of morphs.
- Later still: scars/markings, finer height/body ranges, customizable voice **licensed or recorded original voice sets**, facial expression animation, racial features and specialized outfit fitting; no cloning celebrity voices without permission.
- “Style intensity” (natural -> anime-influenced) is a UX metaphor only until matching compatible morph targets and materials exist. It should not be a post-processing toggle promising arbitrary conversion of any model.
- Character customization is **appearance only** by default. Eye size, height and body proportions must not increase hit reach, movement speed, dodge collision, attack power or visibility exploits. Bounding gameplay capsule stays consistent, adjust camera/culling/armor attachments.
- Avoid false “realistic-self portrait” claims: optional manual resemblance can be available later, subject to moderation/consent if recognizable public figures or another person.
- Persist a versioned appearance config and approved asset IDs, not user-uploaded photographs as gameplay character data in initial release. Any future photo-driven avatar system requires separate privacy and consent review.

## 4. Prototype character pipeline at zero cost
Stage A: Use available licensed free rigged humanoid and one Knight animation set strictly as engineering placeholders; accept they may not match the final semi-real aesthetic. Keep status prominently **placeholder**. Do not lock visual direction because a free stylized pack is convenient.
Stage B: Define a one-character target look sheet (front, 3/4, full body) with neutral/no copyrighted identity: natural facial preset and an anime-influenced facial variant. Use an original concept or permissively licensed reference. Check silhouettes, skin, hair, lighting and equipment in the engine before approving art direction. No need to produce polished assets for eight classes.
Stage C: Validate one rig: Blender scene and GLB export, idle/walk/run/basic strike/guard/hit/death, sword and shield attachment sockets, camera-relative facing, feet placement and collisions. If existing free rig incompatible with look target, redesign the limited asset approach rather than adding incompatible packs.
Stage D: Test face-variant architecture on the **same underlying rig** (two compatible presets, not dozens of morph sliders), and return to it after the first multiplayer loop succeeds.
Stage E: Expand customization/racial features only after tested animation/asset quality and performance.
No model downloaded, generated, imported or evaluated yet. A €0/0 PLN initial budget is possible for a rough prototype, not proof that final semi-real characters, voice acting, AAA-style customization and public hosting can be supplied for free.

## 5. Technical model proposal
Presentation record fields (not final): baseRigId, speciesId, bodyPresetId, facePresetId, optional morphWeights, skinMaterialId, hairMeshId, hairMaterialId, eyeMaterialId, outfitParts[], markings[], voiceSetId, cosmeticVisibilityFlags, appearanceVersion. Server validates allowed IDs, compatible meshes/races/rig, weight ranges and ownership; gameplay collisions and balance canonical separate from appearance. Client loads prepared GLB base and attachments, instantiates assets, applies bounded morph weights, and ensures skeleton/animation retarget compatibility. Avoid per-player unique mesh downloads until measured. Save appearance config persistently, allow client-side look preview without altering server combat authority. Accessibility options must allow reduced flashing, readable contrast and camera comfort.
Before selecting morphology approach, check the exact base mesh topology and animation targets. Shape keys/blend shapes can interpolate facial features but do not solve fundamentally incompatible topologies or rigged armor automatically. Plan LOD and NPC visual simplification; a populated empire with hundreds of semi-real faces is more expensive than one-player look demo.

## 6. Licensing, likeness and moderation gates
- Do **not** ship recognizable copyrighted anime protagonists, their exact names, branded costumes, signature weapons or ripped/fan-made 3D reproductions without proof of proper authorization. Merely changing colors/names or using the game for free is not a safe licensing strategy.
- Original anime-influenced archetypes, generic hair styles and broad stylistic traditions can inform original designs without copying protected expression. Check character combinations for overly close imitation during art review.
- Real-life people: an original character with realistic proportions is not a likeness license problem by itself. A digital duplicate of an identifiable person (especially photo/voice-derived) requires rights and privacy assessment. Do not ingest photos/voice until legal/privacy/security and moderation review.
- If future players can upload custom meshes, faces or costume designs, implement uploader rights representations, takedown/report process, filtering, security scanning and limits; **no upload feature in first slice**.
- Exact asset rights listed per file/version in ASSET_REGISTER, not implied by site reputation or free price. Art direction boundary on gods/divine characters and religiously identified symbols remains intact; supernatural life/death magic stays.

## 7. Definition of visual feasibility and Director checkpoint
Pass when:
1. One legitimate reusable humanoid rig and Knight motions run in browser and are mechanically correct, with exact license evidence.
2. One **original** natural-looking and one anime-influenced face preset share skeleton/animation/camera without breaking equipment or hitboxes (can be second-stage proof after mechanical prototype).
3. Environment, face and equipment look coherent in a simple daylight/night scene, by Director subjective review.
4. Avatar loads on named reference GPU and meets measured test targets; no theoretical FPS claim.
5. The final target appearance and any limitations have been shown and explicitly approved; a low-poly placeholder does not count as final art sign-off.

**Open:** final face/skin proportions, rig availability, PC CPU/GPU/RAM, art sample, future commercial plans, and which IP licenses (if any) become affordable/available, with actual crossover appearance art and permitted edits. The appearance-only integration model is now decided. No need to decide all of these before writing additional design documentation; licensing/asset G0 sign-off required before shipping derivative characters.
