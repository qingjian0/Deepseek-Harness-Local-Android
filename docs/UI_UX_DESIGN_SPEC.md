# DSH Mobile UI/UX Design Specification

> Status: design baseline / implementation contract
> Target: `qingjian0/Deepseek-Harness-Local-Android`
> Base: `dev`
> Strategy: preserve Soodok runtime and upstream behavior; build a thin, maintainable UI adaptation layer.
> Visual direction: Deep Mist — restrained, premium, mobile-first, technically capable without looking like a terminal dashboard.

## 0. Product decision

The product should feel like a polished AI workstation, not a settings launcher and not a clone of DSH Go.

- Keep the Soodok Android host, runtime, WebView/DSH frontend, extension system, device capabilities, permission model, and existing data flows.
- Borrow design principles from DSH Go (visual hierarchy, carefully measured geometry, quiet motion, clear execution states, polished empty/error states), not its code, brand assets, mascots, or proprietary visual identity.
- Do not rewrite the app in Flutter or replace the upstream DSH frontend merely to obtain a new visual style.
- Put new presentation behind stable adapters/tokens; do not fork business logic or duplicate authoritative runtime state.
- Existing features remain discoverable. Reorganize entry points; do not silently remove functionality.
- Preserve the existing seven-tap About/version developer-mode convention. Advanced diagnostics remain hidden until enabled.

## 1. Experience principles

1. One primary visual focus per screen.
2. Content before chrome: conversation, project, or task is visually dominant.
3. Progressive disclosure: ordinary users see outcomes and clear actions; advanced users can inspect details.
4. Runtime state is truthful and sourced from existing service state, never inferred from UI timers.
5. Permission and device actions explain what will happen before dispatch.
6. Empty, loading, offline, failed, and partial states are designed states, not raw exception text.
7. Motion is functional, short, interruptible, and disabled/reduced when system settings or performance require it.
8. All critical operations remain usable with large fonts, narrow screens, keyboard, accessibility services, and TalkBack.

## 2. Information architecture

### Primary navigation

Keep the five-destination model already supported by the bundled mobile-layout plugin:

- **会话** — conversation list, current chat, model/effort controls and tool execution.
- **自动化** — schedules and automation tasks.
- **插件** — installed extensions, catalog, toolchains, skills, updates and dependencies.
- **工作台** — projects, files, terminal and build tasks.
- **设置** — runtime status, device capabilities, permissions/security, data protection and appearance.

Do not add a second native navigation bar over the WebView. The runtime status remains a compact, persistent affordance in the top app chrome, not a separate destination. Keep the five destinations unless usage evidence justifies a later information-architecture change.

### Secondary structure

**我的**
- 运行环境：runtime lifecycle, Node/DSH readiness, service endpoints, ports, logs and repair entry.
- 设备能力：screen observation/actions, notifications, network, storage, sensors and execution channels.
- 权限与安全：per-capability grants, risk, confirmation policy, audit history.
- 数据保护：backup, restore, import/export.
- 外观与交互：light/dark/system, accent, text scale, motion preference.
- 关于：version, licenses, diagnostics entry point.

**Developer mode (seven taps on version)**
- raw endpoints/routes and MCP catalog
- service/port diagnostics
- WebView and bridge diagnostics
- runtime/container details
- logs, probes and experimental settings

Never expose secrets, tokens, raw authorization material, or sensitive message content in diagnostics by default.

## 3. Design tokens

All values are initial design tokens. Implement as shared Android resources/theme attributes and Web CSS custom properties where applicable. Do not scatter literal colors in screens.

### Color roles

Light:
- canvas: `#F3F6FA`
- surface: `#FFFFFF`
- surface-subtle: `#EAF0F6`
- surface-raised: `#E1E9F2`
- text-primary: `#263548`
- text-secondary: `#596A7D`
- text-tertiary: `#748397`
- accent: `#486B98`
- accent-container: `#E1EBF7`
- outline: `#D5DEE8`

Dark:
- canvas: `#171C25`
- surface: `#202733`
- surface-subtle: `#252F3C`
- surface-raised: `#2D3948`
- text-primary: `#E7EDF5`
- text-secondary: `#B5C1D0`
- text-tertiary: `#8E9BAD`
- accent: `#A7C3E8`
- accent-container: `#30445E`
- outline: `#394555`

Semantic roles:
- success: restrained green
- warning: amber
- danger: muted red
- info: blue
Semantic colors communicate state only. Never use them as decorative accents.

Color constraints:
- Neutral surfaces dominate; accent color is reserved for primary action, selected state, links and meaningful progress.
- All text/background combinations must meet WCAG AA where applicable (4.5:1 normal text, 3:1 large text and essential non-text controls).
- User-selected accents must be contrast-guarded in both light and dark themes.
- Support system theme and a small curated set of low-saturation accents before considering arbitrary theme packs.
- Do not use pure black or pure white as large page surfaces.

### Geometry and typography

- Base spacing unit: 4dp.
- Page horizontal inset: 16dp (12dp only for compact floating controls).
- Common card radius: 16dp; large surfaces: 20–24dp; compact chips: pill.
- Primary touch targets: at least 48dp.
- Screen title: 22–24sp / semibold; section title: 16–18sp / semibold; body: 14–16sp; metadata: 12–13sp but never use small text to carry essential state.
- Use tabular numerals for ports, sizes, durations and counters.
- Prefer a consistent icon family with 1.75–2dp stroke and matching filled selected states. Avoid mixing unrelated icon families.
- Avoid nested cards. Prefer spacing and grouped rows over excessive dividers.

## 4. Motion and feedback

- Standard transitions: 150–250ms; use a consistent easing family.
- Press feedback: subtle scale/tonal change, never a bounce by default.
- Expand/collapse: animate size and opacity without shifting unrelated content abruptly.
- Message streaming: stable text reveal; do not rebuild the entire conversation list on every token.
- Tool execution: quiet progress indicator and explicit state label.
- Success: brief confirmation then return to a calm state.
- Failure: preserve context and show one actionable recovery path.
- Respect Android animator scale and reduced-motion preference. Avoid continuous decorative animations, large blur surfaces, parallax and expensive per-frame WebView effects.
- Motion must not be required to understand state.

## 5. Screen specifications

### 5.1 Home / conversation landing

Purpose: make the next useful action obvious.

Order:
1. Compact top bar with DSH identity and runtime status.
2. Primary action: new conversation.
3. Recent conversations with title, short context and updated time.
4. Recent workspaces/projects.
5. Optional compact quick actions (terminal, extensions, device capabilities), personalized only from existing local state.

Do not show raw port numbers, route counts, permission matrices, or long diagnostic output on the landing screen. Do not fabricate readiness. If runtime is unavailable, show a compact explanation and a single repair/start action.

### 5.2 Conversation

Top bar:
- conversation list/back
- conversation title
- compact model/host indicator
- overflow actions

Message content:
- prioritize readable Markdown and content width
- distinct but restrained user/assistant treatment
- code blocks with language, copy and horizontal overflow handling
- tables scroll horizontally without breaking the page
- attachments have consistent previews and file metadata
- long tool traces collapse to a summary with an explicit expand action
- preserve source/citation affordances and accessibility semantics

Composer:
- anchored above keyboard and system insets
- grows with text up to a sensible maximum, then scrolls internally
- attachment/add action on the leading side; send/stop on trailing side
- model and reasoning controls in a secondary expandable row/sheet
- send state reflects actual dispatch state, not just button animation

Conversation interaction contract:
- allow composing while the assistant is working if the existing backend supports it
- distinguish queued, sent, cancelled and failed messages
- support interrupt/stop without losing already-rendered content
- auto-follow only when the user is already near the bottom; show a return-to-latest affordance otherwise
- never claim a tool succeeded before its real result arrives
- tool states: waiting, running, needs-confirmation, succeeded, failed, cancelled, unknown
- permission confirmation must name the capability, target and consequence

### 5.3 Workspace

Use a workspace landing page with project/file/terminal/build entry points, not a terminal-first screen.

Project card:
- project name and path (path secondary)
- Git status if available
- last activity
- one primary open action

Files:
- search, sort and file-type icon
- preview/edit/open-with actions
- clear import/export affordances
- permission errors explain the missing access and next step

Terminal:
- multiple sessions/tabs if supported by existing PTY layer
- distinguish command input from output
- copy/select text; preserve scrollback
- show exit status and running state
- avoid decorative terminal chrome

Build:
- task state, progress when genuinely available, concise error summary
- expandable full logs
- build artifact with size/time and install/share actions where supported

### 5.4 Extensions

Tabs/filters:
- 已安装
- 市场
- 工具链
- 技能
- 更新

Extension row/card:
- name, icon, one-line purpose
- version and install/enabled state
- dependency/readiness indicator
- one clear primary action

Detail:
- description, version/source, dependencies, permissions, configuration, changelog
- installation/update progress with cancellable state if supported
- explain dependency failure and provide a repair/retry path
- keep plugin, extension/toolchain package and runtime command concepts distinct

### 5.5 Runtime and service status

Use a status overview followed by grouped details:
- DSH engine
- Node runtime
- Web UI / WebView bridge
- Linux workspace/container (only if installed/enabled)
- local services and ports
- storage/cache

Each component has a real state: unavailable, stopped, starting, ready, degraded, failed, unknown. Show timestamp/last check when useful. Avoid a single green badge that hides partial failure.

Primary actions should be context-aware: start, stop, retry, repair, view logs. Confirm destructive actions.

### 5.6 Device capability center

Group capabilities by user intent, not raw endpoint count:
- screen observation
- screen interaction
- notifications
- files/storage
- network/connectivity
- system/execution
- sensors/media (when present)

Each capability displays:
- current availability
- required Android permission/channel
- risk level
- policy (automatic / ask / blocked, only where supported)
- last relevant error
- configure/test action

Never present a capability as ready solely because its toggle is enabled; combine actual permission and service readiness. Screen actions must show confirmation and audit context consistent with the existing authorization implementation.

### 5.7 Settings and developer mode

Ordinary settings are grouped by user goal: appearance, conversation, runtime, extensions, device/privacy, data and about. Avoid a wall of switches.

Developer mode remains hidden behind seven taps on version. It adds diagnostics without changing ordinary navigation. Do not create a second source of truth for ports, runtime status, capability policy or feature visibility.

## 6. Android and WebView implementation boundaries

The project contains both native Android screens and a WebView-hosted DSH frontend. Treat them as two renderers of one design language, not as one shared component tree.

Native layer:
- shared theme/resources, typography, spacing, shape, icon and reusable row/card/sheet components
- native system permission flows and device/runtime management remain native
- feature entry points should use existing host APIs/facades; UI must not directly instantiate engine internals

Web layer:
- inject/maintain a small token stylesheet and narrowly scoped adapter styles
- prefer CSS custom properties and stable layout primitives
- avoid broad selectors that depend on fragile upstream DOM structure
- isolate compatibility fixes behind feature detection/polyfills
- avoid `:has()`, `color-mix()`, CSS anchor positioning and other unsupported CSS as the only implementation path when Chrome 85 compatibility is required
- do not add a second WebView per screen or expensive observers per message
- upstream frontend updates must be checked against adapter selectors and screenshots

Bridge:
- use existing, typed host bridge contracts
- do not expose privileged engine objects or tokens to page JavaScript
- keep UI state derived from authoritative host/runtime events
- do not duplicate engine state in local UI preferences

## 7. Accessibility, localization and responsive behavior

- Minimum touch target 48dp.
- Support font scaling to at least 1.3 without clipping or forced single-line overflow.
- TalkBack labels for icon-only controls; correct selected/disabled/progress semantics.
- Do not communicate state by color alone.
- Respect safe areas, edge-to-edge insets, IME, gesture navigation and display cutouts.
- Narrow phones: single-column layout, bottom navigation, bottom sheets.
- Expanded width: navigation rail/sidebar and two-pane conversation/workspace where useful.
- Use window size classes rather than device model checks.
- Keep all user-facing strings in existing localization resources; do not introduce hardcoded Chinese-only labels in shared components.

## 8. Migration strategy

Do not perform a full UI rewrite. Use incremental, reversible slices:

1. Inventory actual screens, navigation entry points, existing theme resources, WebView frontend version and bridge events on the current `dev` branch.
2. Introduce tokens and reusable components without changing behavior.
3. Apply tokens to the app shell and top-level navigation.
4. Refine conversation/composer and tool-state presentation.
5. Refine runtime status and repair surfaces.
6. Refine extensions and device capability center.
7. Refine workspace, settings and onboarding.
8. Add screenshot/golden coverage and WebView compatibility checks.
9. Only then consider native replacement of any WebView surface, and only with measured benefit.

Every slice must preserve current feature access and existing data flows. Prefer new files and adapters; minimize edits to large upstream-owned files. Do not merge unrelated runtime fixes into UI commits.

## 9. Acceptance checklist

Visual:
- [ ] light and dark screenshots for every changed primary screen
- [ ] no nested-card overload or arbitrary accent-color use
- [ ] consistent spacing, typography, icon stroke and component geometry
- [ ] 360dp width and 1.3 font scale do not clip essential controls
- [ ] expanded-width layout remains balanced

Interaction:
- [ ] navigation destinations and back behavior remain correct
- [ ] composer remains visible with IME and gesture navigation
- [ ] streaming does not cause list-wide jank or unwanted auto-scroll
- [ ] tool states match actual backend results
- [ ] permission prompts identify capability and consequence
- [ ] retry/repair actions are real and report their result

Compatibility and safety:
- [ ] supported WebView baseline remains functional
- [ ] upstream frontend update does not silently break adapter styles
- [ ] no privileged bridge material is exposed to page JS
- [ ] TalkBack and touch target checks pass
- [ ] existing runtime, plugin, device and backup regression tests pass

Performance:
- [ ] no additional WebView instances for cosmetic changes
- [ ] no per-token full-screen recomposition/rebuild
- [ ] no always-running decorative animations
- [ ] memory/startup impact measured before/after

## 10. Explicit non-goals

- Rewriting the application in Flutter.
- Replacing the Soodok runtime or upstream DSH frontend.
- Copying DSH Go source, logos, mascots, illustrations or protected assets.
- Adding a theme marketplace or large theme-pack system in the first iteration.
- Showing raw engine internals to ordinary users.
- Reorganizing security/permission behavior as a visual-only change.
- Claiming visual completion before light/dark screenshots and real-device review.

## 11. First implementation slice

The first code slice is the Web Deep Mist theme adapter only. It changes semantic theme tokens and leaves navigation, chat transport, message rendering, runtime lifecycle, permission dispatch and plugin installation untouched.

The next layout slice should reuse the already-bundled `@xiaopb/dsh-mobile-layout@0.4.12` Floating (悬浮) preset rather than rebuilding its five-destination navigation, composer, drawers, sheets, IME coordination or back-stack behavior. Any changes to that plugin should be made in its own source repository with its existing tests and compatibility checks, then packed through the established profile-plugin pipeline.


## 12. Verified repository baseline (2026-11-30)

The first implementation must respect the actual repository structure; the following was checked on `dev`:

- The native host main screen is `app/src/main/res/layout/activity_main.xml`: a full-screen WebView with a floating dynamic-island/status overlay and boot splash. It is not currently a four-tab native app shell.
- The Android host therefore must not grow a second bottom navigation over the DSH Web UI. The four-destination information architecture in §2 describes the **DSH product navigation**, to be implemented in the Web UI layer if/when the upstream frontend provides a supported seam.
- The WebView-hosted DSH frontend itself is not present as ordinary HTML/CSS source under `app/src/main/assets`. That directory currently contains a small set of Android compatibility plugins/scripts and catalogs (including `chat-anchor-fallback`, `chat-perf`, `resume-reconnect`), not the complete upstream frontend source tree.
- Native appearance already has a substantial shared theme system: `colors.xml`, `values-night/colors.xml`, `md3_palettes.xml`, `md3_shapes.xml`, `md3_dimens.xml`, `themes.xml`, `ThemeAccent`, `Accent`, `AccentTint`, and `ContrastColor`.
- Theme selection already supports system/dynamic color and blue/teal/violet/amber palettes. A new parallel palette or another independent preference store would be a regression.
- The bundled `vendor/mobile-layout/` artifact is `@xiaopb/dsh-mobile-layout@0.4.12`; it is a user-space profile plugin installed through `ProfilePluginProvisioner`, not a native Activity shell. It already provides Native / Classic / Floating presets, five destinations (会话 / 自动化任务 / 插件 / 工作台 / 设置), a floating composer, drawers, bottom sheets, IME coordination, responsive tablet behavior and accessibility handling.
- Its preset fallback is **Classic (融合)**, not Floating; the Floating preset is an explicit user choice stored as `dshm-layout-preset=v2`. The capsule dock is another optional choice and defaults to transparent.
- The native `official_mobile_ui` preference currently defaults to `false`; do not silently rewrite existing user preference. Keep the plugin user-manageable and recommend enabling it, then selecting Floating (悬浮) in its own layout selector.
- Native activities and layouts are numerous; the first slice should not mass-edit them. The host overlay has carefully engineered hit targets, elevation and insets; preserve those constraints.

### Corrected token implementation rule

The color values in §3 are **visual targets for evaluation**, not permission to introduce a second color system. First map the Deep Mist direction onto the existing Material 3 palette/ThemeAccent pipeline. Reuse existing semantic attributes and contrast guards. Only add a new semantic role if a concrete screen needs one and the role cannot be expressed by an existing token. Do not rename or bulk-recolor existing resources in the first slice.

### Corrected implementation boundary

The first UI code slice is now:
1. preserve the existing native Accent/ThemeAccent/MD3 pipeline;
2. use the official Web `ctx.theme.overrideTokens()` service rather than CSS selectors;
3. reuse the existing mobile-layout Floating preset for navigation and touch interactions;
4. inspect official slots and the mobile-layout source before changing page structure;
5. polish the native dynamic-island/status overlay only after screenshot baselines and its geometry tests are understood.

Do not implement a second native bottom navigation. Do not inject broad CSS based on guessed DOM selectors.


## 13. First implementation slice: Deep Mist Web theme adapter

The first visual implementation is a host compatibility plugin at
`app/src/main/assets/android-plugins/deep-mist-theme/`.

- It injects the official DSH `theme` service and calls `ctx.theme.overrideTokens()`.
- It supplies explicit light/dark values for semantic `--dsw-alias-*` tokens.
- It does not edit React components, depend on generated class names, patch the DOM, or change the persisted light/dark/system preference.
- The token layer is owned by the plugin lifecycle; disposal restores the upstream theme values.
- It is registered in the generated Android overlay and deployed beside the other host compatibility plugins.
- The built-in plugin probe checks its three-file package contract, deployment entry, Web platform declaration, DSH engine floor, and use of the official theme API.

The Android-native theme pipeline remains separate and unchanged in this slice. The native host's existing Accent/ThemeAccent/MD3 resources continue to own native Activities, dialogs, onboarding and the floating status overlay. Do not force the Web palette into native resources or create a second native preference store.

### Scope and limitations of slice 1

This slice is a **visual foundation**, not the completed UI redesign. It does not yet change navigation, message layout, composer behavior, workspace information architecture, extension cards, or device capability pages. The bundled mobile-layout plugin already owns most touch-layout behavior; future refinements should extend or configure that plugin instead of duplicating its navigation and gesture machinery.

Because the theme adapter is mounted by the Android compatibility overlay, it is on by default for this Android build. Its implementation uses the official reversible token-layer API; a user-facing appearance toggle is a separate follow-up decision and must not be implemented by writing directly to the profile while the engine is running.
