<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/poyrazavsever/drape-ui/master/brand/logo-dark.svg">
    <img src="https://raw.githubusercontent.com/poyrazavsever/drape-ui/master/brand/logo.svg" width="294" alt="Drape UI">
  </picture>
</p>

# Drape UI

React components for Tailwind CSS v4 with typed package exports, theme presets and a shadcn-compatible source registry.

[Documentation](https://drapeui.com) · [Source](https://github.com/poyrazavsever/drape-ui) · [Report an issue](https://github.com/poyrazavsever/drape-ui/issues)

## Npm package

Use React 18 or later and Tailwind CSS v4. The CLI requires Node.js 22 or later.

```sh
npm install @drapeui/core
```

Add the preset once in the stylesheet that loads Tailwind. It registers the component classes and supplies light and dark tokens.

```css
@import "tailwindcss";
@import "@drapeui/core/preset.css";
```

```tsx
import { Button, Card, CardContent } from "@drapeui/core/atoms";

export function ProjectCard() {
  return (
    <Card>
      <CardContent>
        <h2>Design review</h2>
        <Button type="button">Open project</Button>
      </CardContent>
    </Card>
  );
}
```

### Choose an import

| Path                       | What it contains                                            |
| -------------------------- | ----------------------------------------------------------- |
| `@drapeui/core`            | Component exports and the `cn` class helper                 |
| `@drapeui/core/atoms`      | Buttons, fields, typography, badges and cards               |
| `@drapeui/core/molecules`  | Dialogs, tabs and other composed controls                   |
| `@drapeui/core/form`       | Form fields for React Hook Form (install `react-hook-form`) |
| `@drapeui/core/mermaid`    | Mermaid diagrams (install `mermaid`)                        |
| `@drapeui/core/organisms`  | Navigation, sidebars and page sections                      |
| `@drapeui/core/themes`     | Theme tokens and the Drape Switcher configuration           |
| `@drapeui/core/preset.css` | Tailwind sources, variables and styles                      |

### Switch themes

The preset follows the `dark` class on the document root. To manage that class, install `@drapeui/switcher` and wrap the part of the app that needs the controls.

```tsx
"use client";

import { ThemeProvider, ThemeSwitcher } from "@drapeui/switcher";
import { drapeThemes } from "@drapeui/core/themes";

export function Appearance() {
  return (
    <ThemeProvider themes={drapeThemes} defaultTheme="system">
      <ThemeSwitcher variant="dropdown" />
    </ThemeProvider>
  );
}
```

### Own the source

Run `npx @drapeui/core init --mode registry` for the shadcn registry setup. Use this mode to edit components in your own codebase. To have the CLI add the package preset to an existing stylesheet, run `npx @drapeui/core init --mode package --css ./src/app/globals.css`.

### Moving from Poyraz UI

Replace `poyraz-ui` with `@drapeui/core` in package imports and CSS, including subpaths. Form components now come from `@drapeui/core/form` and `Mermaid` from `@drapeui/core/mermaid`. Existing `--poyraz-*` customizations and theme exports remain available. Use `drapeThemes` for the Switcher provider and `drapeLightTheme.variables` or `drapeDarkTheme.variables` to inspect raw token values.

## Build locally

```sh
git clone https://github.com/poyrazavsever/drape-ui.git
cd drape-ui
pnpm install --frozen-lockfile
pnpm build:lib
pnpm test:package-exports
npm pack --ignore-scripts
```

Install the generated `.tgz` in a test project with `npm install /path/to/package.tgz`.

## Drape packages

[Drape UI](https://github.com/poyrazavsever/drape-ui) · [Drape Switcher](https://github.com/poyrazavsever/drape-switcher) · [Drape Image](https://github.com/poyrazavsever/drape-image)

## License

MIT © Poyraz Avsever
