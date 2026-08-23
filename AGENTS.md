# Agent instructions

## Design system

Always follow the design system defined in this project when building or modifying UI. Do not introduce ad-hoc colors, fonts, spacing, or typography that bypass the existing tokens.

### Source of truth

- **Semantic tokens & typography scale:** `src/design-system/tokens.css`
- **Custom color palettes:** `src/design-system/palettes.css`
- **Live reference:** `src/components/DesignSystemShowcase.tsx`

Read these files before changing styles or adding new UI.

### Rules

1. **Use semantic Tailwind classes** for colors: `bg-background`, `text-foreground`, `text-muted`, `border-border`, `bg-surface`, `bg-primary`, `text-primary-foreground`, `bg-accent`, `bg-inverse`, and status colors (`success`, `error`, `warning`, `info`). Avoid hardcoded hex/rgb values in components.
2. **Use palette classes** for scale shades when needed: `bg-primary-500`, `text-gray-700`, etc. New palettes must be added in `palettes.css`; add them to `customPalettes` in `DesignSystemShowcase.tsx` if you want them in the showcase.
3. **Typography:** body text uses `font-sans` (Sora); headings use `font-heading` (Brasika). Use the defined scale (`text-xs` … `text-display`) and `tracking-tight` for headings — do not invent custom font sizes.
4. **Icons:** use `iconoir-react`, consistent with the showcase.
5. **Extend, don't bypass:** if the design needs a token that does not exist yet, add it to the design system first, then use it in components.
