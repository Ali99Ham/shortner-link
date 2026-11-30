---
name: "UI and shadcn/ui"
description: "Use when building, reviewing, or modifying UI in app/** or components/**. Enforces shadcn/ui components, the project's Base UI primitives, current shadcn APIs, and Lucide icons."
applyTo: "app/**","components/**"
---

# UI Guidelines

- Build all UI with shadcn/ui components and primitives. Prefer the shadcn component registry before authoring any custom component or styled wrapper.
- Do not create custom components if an existing shadcn/ui component or composition satisfies the need. Create a custom component only when it removes meaningful duplication or combines existing primitives for a genuinely project-specific responsibility.
- Before adding or modifying a component, inspect the live project configuration with `npx shadcn@latest info --json`.
- Before using or adding a component, run `npx shadcn@latest docs <component>...` and fetch the returned documentation. Use the current APIs; do not rely on memorized shadcn or Radix APIs.
- This project uses Base UI (`@base-ui/react`) rather than Radix primitives. Use `render` for custom triggers and follow the APIs shown by the current project docs. Do not assume Radix-only props such as `asChild`.
- Check `components.json` and `components/ui/` before adding anything. Do not re-add components that already exist.
- Install discovered components with npm: `npx shadcn@latest add <component>...`.
- Use imports through the configured aliases, primarily `@/components/ui/...`, `@/lib/utils`, and project-defined aliases from `npx shadcn@latest info --json`.
- Use Lucide from `lucide-react`. Icons inside buttons use `data-icon="inline-start"` or `data-icon="inline-end"`; do not add icon size classes.
- Use existing shadcn variants, sizes, and semantic Tailwind tokens. Use `cn()` for conditional classes.
- Use `gap-*` instead of `space-x-*` or `space-y-*`, and use `size-*` when width and height are equal.
- Build forms from `FieldGroup` and `Field`; use `FieldSet` and `FieldLegend` for grouped controls. For option sets, use `ToggleGroup` or an appropriate shadcn selection component rather than looping styled buttons.
- Use shadcn primitives for overlays, menus, tables, cards, tabs, alerts, empty states, loading states, separators, badges, tooltips, and navigation.
- Dialog, Sheet, and Drawer implementations must include a title. Avatar implementations must include a fallback.
- Keep UI code in Server Components unless interactivity or browser APIs require a Client Component. Add `"use client"` only at component boundaries that need it.
- Preserve accessibility, keyboard interaction, labels, validation states, focus behavior, and responsive layouts provided by shadcn primitives.
- Review every component added from a registry, verify its imports and composition, and correct any paths or APIs that do not match this project's configuration.

# Skill-Based Documentation and Up-to-Date APIs

- The shadcn/ui skill available in this project is the primary
  source of truth for shadcn/ui implementation guidance.
- You MUST consult the shadcn/ui skill before building, reviewing,
  or modifying UI components.
- Read the relevant skill instructions and reference files before
  implementing a component.
- Always use the latest APIs, patterns, props, and recommendations
  documented in the skill.
- Never rely on memorized knowledge, outdated examples, or previously
  learned Radix UI patterns when the project uses Base UI.
- When the skill does not cover a specific component or API,
  consult the latest official shadcn/ui documentation.
- Verify that the skill's recommendations are compatible with the
  actual project configuration and installed dependencies.
- Do not assume APIs or component properties without verification.
