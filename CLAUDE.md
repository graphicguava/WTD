# WTD — What To Do

## Stack
Vite + React + TypeScript + Tailwind CSS v3

## Folder Structure
src/components/atoms        atomic components
src/components/molecules    molecule components
src/components/organisms    organism components
src/stories                 Storybook story files
src/styles/tokens.css       all design tokens as CSS variables

## Component Conventions
All components use class-variance-authority (CVA) for variants
All components use clsx for conditional classes
Icons come from lucide-react
Never use hardcoded hex values, always use Tailwind token classes
Every component must have a matching story in src/stories
Each story has a single Playground story with controls only

## Design Tokens
Tokens are CSS variables defined in src/styles/tokens.css
Tailwind consumes them via tailwind.config.js
Colour tokens: --color-bg, --color-surface, --color-border,
--color-text, --color-text-muted, --color-accent,
--color-accent-surface, --color-accent2, --color-accent2-surface
Radius tokens: --radius-sm (4px), --radius-md (8px),
--radius-lg (12px), --radius-full (999px)

## Figma Design System
https://www.figma.com/design/O6VLCpoPPmKJSNffXxAEsj/WTD-Design-System
Always read the Figma component via MCP before building it
Always read src/components/atoms/Checkbox.tsx first to
understand existing patterns before writing any new component

## Storybook
Already configured and deployed
Run locally with npm run storybook

## Component Library
shadcn/ui is installed and used for all UI components.
Custom components in src/components/atoms are from a 
previous approach and will be restyled later.
Do not build new components from scratch, use shadcn/ui 
components for everything.