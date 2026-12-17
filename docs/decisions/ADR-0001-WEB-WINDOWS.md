# ADR-0001 — Shared Web + Windows Client Architecture

- **Date:** 2026-12-18
- **Status:** Director-approved platform target; implementation technology proposed, unverified
- **Owner:** Elsewrought Game Director
- **Supersedes:** Browser-only target from PLAN D-002 as the sole intended delivery platform
- **Links:** [Platform architecture](../PLATFORM_ARCHITECTURE.md), [Build and release](../BUILD_AND_RELEASE.md), [TDD](../TDD.md), [G0 review](../G0_REVIEW.md)

## Context
Elsewrought was browser-first TypeScript/React/Babylon.js with a Colyseus authoritative multiplayer backend. Director now wants both a browser-accessible game and an installable PC application, shared characters and progression, without doubling implementation cost or abandoning 0 PLN initial development budget.

## Decision
1. The officially intended initial clients are **Web Browser and Windows PC application**. Windows 10/11 64-bit support is a technical proposal pending device verification; macOS/Linux may be considered later, not committed.
2. Keep **one shared frontend/gameplay client** and **one authoritative server**. Both platform entry points use the same persistent character data, quest rewards and classes, including future semi-real/anime appearance profiles.
3. Build the browser client first; add packaged Windows **proof** after the first stable Babylon scene, before claiming the cross-platform game complete. No second engine or copy of combat rules for desktop.
4. **Tauri v2 + WebView2** is the preferred Windows wrapper to evaluate. The Director has approved two platforms, **not** mandated Tauri if tests reveal incompatibility. **Electron** is a fallback only after observed reasons. PWA is optional, not substitute for a Windows installer.
5. The initial prototype retains 0 PLN spend, no paid assets, no payment processing, no licensed anime crossover media, and no unilateral repository visibility change.
6. No offline MMORPG or local authority: installed application still connects to the game server.

## Rationale
- Reuse of combat, quest, render and UI logic cuts duplicate design and QA work.
- Server-owned accounts/HP/rewards guarantee that changing platform cannot change progression or confer advantage.
- Early desktop smoke testing detects WebView2 issues while they are still cheap to fix, avoiding a surprise at the end of development.
- The first prototype can run locally without recurring cloud fees; public online distribution remains a separately budgeted decision.

## Consequences
- The repo needs a platform adapter and desktop shell boundary, installer/config/update/version strategy, WebView2 rendering/input validation, and separate Windows QA.
- Native desktop shell adds Rust/Windows prerequisites plus integration complexity; cannot be counted as “free effort,” only zero initial cash.
- Full first-person camera and sophisticated semi-real/anime creator stay future; Knight/town/forest first.
- Future licensed existing-anime characters remain appearance-only and need official commercial rights, regardless of website/app delivery channel.
- Security risk rises if a privileged native shell loads remote scripts or exposes broad system APIs; enforce capability allowlists and local bundled code.
- Public installer code signing and hosted signed updates might require expenses; initial local packaging doesn't imply public-ready release.

## Rejected options for first implementation
- Separate Windows-only game engine and duplicated asset/combat pipelines: high maintenance and cross-platform divergence.
- Electron as default without benchmarking: larger bundled Chromium runtime; may be revisited for actual compatibility/graphics constraints.
- PWA-only as the entire desktop strategy: does not satisfy the Director's request for a traditional standalone installer.
- Browser-only until final release: hides desktop-specific rendering/auth/update risks too long.

## Validation / reevaluation triggers
- WebGL2 and camera/input controls must work in packaged Windows WebView2 on actual reference hardware.
- Browser and Windows build share exact protocol/client rules; one backend with two-client cross-platform quest and server persistence.
- A clean Windows installer runs without Node dev server installed; asset rights and compatibility logged.
- If WebView2 causes demonstrable frame-time, audio, pointer-lock, login or WebSocket failures that cannot reasonably be fixed, compare Electron with the same scene and log results.
- If desktop scope/cost threatens the first adventure, retain Windows as a target but postpone polished installer/update/public shipping until after core quest success.

## Remaining questions, not a reason to reopen platform choice
Director PC CPU/GPU/RAM, target Windows OS and launch audience; actual rig/scene license compatibility; first quest and aiming control details, G0 technical/test approvals. The Director did not explicitly approve hosting costs, macOS/Linux support or changing public repository visibility.
