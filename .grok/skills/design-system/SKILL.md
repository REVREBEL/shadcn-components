---
name: "design-system"
description: >-
  Design, implement, audit and govern design systems, including token architecture, accessible color palettes, theming, component patterns, icons, motion, naming, localization, and artifact theme selection.
---
# Design System Master Router

Use this entry point to select specialist guidance. Inspect existing project standards and requirements first. Load only the relevant guide(s), then follow their local resources. User requirements, accessibility, established project contracts and actual runtime capabilities govern specialist advice. Treat examples as starting points, not verified project output. Do not require external agents or tools; use equivalents where available. Keep artifact styling separate from production system engineering.

## Routing

### System architecture and engineering
- [design-system-architect](guides/design-system-architect/GUIDE.md) — Design system architect: token hierarchies, theming strategies, component library design, Figma-to-code pipelines, and design governance. Use when working with design system architect.
- [design-system-patterns](guides/design-system-patterns/GUIDE.md) — Build scalable design systems with design tokens, theming infrastructure, and component architecture patterns. Use when creating design tokens, implementing theme switching, building component libraries, or establishing design system foundations.

### Design tokens and standards
- [design-token](guides/design-token/GUIDE.md) — Define and organize design tokens (color, spacing, typography, elevation) with naming conventions and usage guidance. Use when working with design token.
- [design-token-audit](guides/design-token-audit/GUIDE.md) — Audit design token usage across a product for consistency and coverage.
- [naming-convention](guides/naming-convention/GUIDE.md) — Establish a naming convention system for design elements, components, and tokens with clear rules and examples.

### Color and theming
- [color-palette](guides/color-palette/GUIDE.md) — Generate complete, accessible colour palettes from a single brand hex. Produces 11-shade scale (50-950), semantic tokens, dark mode variants, Tailwind v4 CSS output, WCAG contrast checks. Use whenever the user supplies a brand hex and asks for a palette, mentions setting up a design system, wants Tailwind theme colours from a brand colour, or asks to check colour accessibility / contrast.
- [theming-system](guides/theming-system/GUIDE.md) — Design a theming architecture that supports brand variants, dark mode, and high-contrast modes with token mapping.
- [theme-factory](guides/theme-factory/GUIDE.md) — Apply curated color and typography themes to presentations and visual artifacts (legacy alias: design-system-generator).

### Component and interaction standards
- [pattern-library](guides/pattern-library/GUIDE.md) — Structure a pattern library entry with problem context, solution pattern, usage examples, and related patterns.
- [icon-system](guides/icon-system/GUIDE.md) — Create an icon system specification covering grid, sizing, naming, categories, and implementation guidance.
- [motion-system](guides/motion-system/GUIDE.md) — Define a motion system with duration tokens, easing vocabulary, and reduced-motion handling for consistent animation across a product.

### Governance and lifecycle
- [design-system-governance](guides/design-system-governance/GUIDE.md) — Define how a design system evolves — contribution models, versioning, change management, and deprecation. Use when working with design system governance.

### Internationalization and localization
- [localization-design](guides/localization-design/GUIDE.md) — Design interfaces that adapt gracefully to multiple languages, writing directions, and cultural contexts.

## Supporting resources
- [Palette CSS template](guides/color-palette/assets/tailwind-colors.css) — validate generated pairs before use.
- [Theme showcase](guides/theme-factory/theme-showcase.pdf) and [Theme Factory index](guides/theme-factory/GUIDE.md) — ten theme specifications.

## Verification
Validate token resolution, theme switching, component states, accessibility, localization and build output as relevant. Report actual evidence and unresolved issues.
