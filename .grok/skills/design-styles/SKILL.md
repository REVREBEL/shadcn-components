---
name: design-styles
description: Select and implement a visual aesthetic for web, mobile, product UI, editorial design, or brand illustration. Use for glassmorphism, neumorphism, skeuomorphism, retro design, retro futurism, Frutiger Aero, brutalism, neo-brutalism, brutalist typography, industrial brutalism, minimalist UI, illustration style, and cross-style theming architecture.
---

# Design Styles

Master router for aesthetic direction and implementation. Load only the guide(s) needed for the task; internal GUIDE.md documents are references, not independently invoked skills.

## Workflow

1. Identify the requested deliverable, existing brand, platform, design system, and aesthetic. If the aesthetic is ambiguous and materially affects the outcome, clarify or present concise options.
2. Select one primary aesthetic from the routing table. Read its full guide before applying its implementation instructions. For a comparison, load only the relevant alternatives; do not combine incompatible rules by default.
3. Load the shared theming reference when implementing tokens, theme switching, light/dark modes, or multiple brands. Preserve the selected aesthetic rather than importing generic example tokens unchanged.
4. Adapt examples to the actual framework, dependencies, assets, and target platform. Preserve the user’s requested deliverable format; do not turn advice into implementation unless requested.
5. Verify visual consistency, readable contrast, responsive behavior, keyboard and focus behavior, accessible semantics and reduced motion as applicable. Report actual verification separately from proposed checks.

## Instruction precedence

- User requirements and established brand direction define the visual intent.
- Accessibility, usability, platform requirements and existing implementation contracts constrain execution; never sacrifice them for a stylistic rule.
- The selected aesthetic guide supplies local visual DNA and implementation techniques. Its prohibitions and mandates do not apply globally.
- Shared theming architecture supports the chosen aesthetic. Optional complementary styles apply only when explicitly requested or clearly compatible.

## Specialist routing

### Dimensional and material design

- [glassmorphism](guides/glassmorphism/GUIDE.md) — Web and App implementation guide for Glassmorphism. Trigger when user wants a frosted glass effect, blurred backgrounds, transparency, or a sleek MacOS-like feel.
- [neumorphism](guides/neumorphism/GUIDE.md) — Web and App implementation guide for Neumorphism (Soft UI). Trigger when user wants soft shadows, extruded appearance, and light source simulation.
- [skeuomorphism](guides/skeuomorphism/GUIDE.md) — Web and App implementation guide for Skeuomorphism. Trigger when user wants UI to mimic real-world objects, realistic textures, or physical metaphors.

### Retro and nostalgic design

- [retro-design](guides/retro-design/GUIDE.md) — Web and App implementation guide for Retro Design (60s-80s). Trigger when user wants vintage aesthetics, warm muted colors, and nostalgic layouts.
- [retro-futurism](guides/retro-futurism/GUIDE.md) — Web and App implementation guide for Retro Futurism. Trigger when user wants vintage future concepts, 1950s space age aesthetics, or atompunk vibes.
- [frutiger-aero](guides/frutiger-aero/GUIDE.md) — Web and App implementation guide for Frutiger Aero. Trigger when user wants glossy gradients, early 2000s nature-inspired tech, glass, and water motifs.

### Brutalist design

- [brutalism](guides/brutalism/GUIDE.md) — Web and App implementation guide for Brutalism. Trigger when user wants a raw appearance, intentionally unfinished look, and rejection of standard design conventions.
- [neo-brutalism](guides/neo-brutalism/GUIDE.md) — Web and App implementation guide for Neo-Brutalism. Trigger when user wants thick borders, hard shadows, bright colors, and a playful yet structured look.
- [brutalist-typography](guides/brutalist-typography/GUIDE.md) — Web and App implementation guide for Brutalist Typography. Trigger when user wants huge fonts, raw presentation, and aggressive layout decisions.
- [industrial-brutalist-ui](guides/industrial-brutalist-ui/GUIDE.md) — Raw mechanical interfaces fusing Swiss typographic print with military terminal aesthetics. Rigid grids, extreme type scale contrast, utilitarian color, analog degradation effects. For data-heavy dashboards, portfolios, or editorial sites that need to feel like declassified blueprints.

### Minimalist and editorial design

- [minimalist-ui](guides/minimalist-ui/GUIDE.md) — Use when creating clean editorial interfaces with warm monochrome palettes, crisp borders, restrained motion, and flat bento layouts.

### Illustration and brand imagery

- [illustration-style](guides/illustration-style/GUIDE.md) — Define an illustration style guide with visual language, color usage, and application rules.

### Shared theming architecture

- [Theming architecture](references/theming-architecture.md) — CSS custom properties, theme switching, multi-brand token contracts and platform integration. Use independently for theming tasks or alongside a selected aesthetic.

## Routing distinctions

- Retro Design emphasizes warm analog nostalgia (60s–80s); Retro Futurism emphasizes imagined mid-century futures; Frutiger Aero emphasizes glossy early-2000s nature-inspired technology.
- Brutalism emphasizes raw structure; Neo-Brutalism adds bold colors and hard offset shadows; Brutalist Typography emphasizes aggressive type scale; Industrial Brutalist UI emphasizes rigid grids and tactical telemetry (also discoverable as brutalist-skill).
- Minimalist UI (also minimalist-skill) is the canonical editorial minimalism guide.
- For texture overlays, load Retro Design and its [noise texture](guides/retro-design/assets/noise-texture.png) and [film grain](guides/retro-design/assets/film_grain.png). These are supplied assets, not assumptions about target-project paths.

## Scope

Use this skill for aesthetic identity and style implementation. Visual Composition is complementary for spatial arrangement, hierarchy, perceptual principles and visual validation; it is not a required dependency. Do not load unrelated styles automatically.
