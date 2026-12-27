<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/poyrazavsever/drape-ui/drape-branding/brand/logo-dark.svg">
    <img src="https://raw.githubusercontent.com/poyrazavsever/drape-ui/drape-branding/brand/logo.svg" width="294" alt="Drape UI">
  </picture>
</p>

# Drape UI

React components for Tailwind CSS v4 with typed package exports, theme presets and a shadcn-compatible source registry.

[Documentation](https://drapeui.com) · [Source](https://github.com/poyrazavsever/drape-ui/tree/drape-branding) · [Report an issue](https://github.com/poyrazavsever/drape-ui/issues)

> The Drape package name is pending publication. The install command below targets the upcoming release. To try it today, build this branch locally.

## Npm package

Use React 18 or later and Tailwind CSS v4. The CLI requires Node.js 22 or later.

```sh
npm install drape-ui
```

Add the preset once in the stylesheet that loads Tailwind. It registers the component classes and supplies light and dark tokens.

```css
@import "tailwindcss";
@import "drape-ui/preset.css";
```

```tsx
import { Button, Card, CardContent } from "drape-ui/atoms";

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

| Path                  | What it contains                                  |
| --------------------- | ------------------------------------------------- |
| `drape-ui`            | Component exports and the `cn` class helper       |
| `drape-ui/atoms`      | Buttons, fields, typography, badges and cards     |
| `drape-ui/molecules`  | Dialogs, tabs and other composed controls         |
| `drape-ui/organisms`  | Navigation, sidebars and page sections            |
| `drape-ui/themes`     | Theme tokens and the Drape Switcher configuration |
| `drape-ui/preset.css` | Tailwind sources, variables and styles            |

### Switch themes

The preset follows the `dark` class on the document root. To manage that class, install `drape-switcher` and wrap the part of the app that needs the controls.

```tsx
"use client";

import { ThemeProvider, ThemeSwitcher } from "drape-switcher";
import { drapeThemes } from "drape-ui/themes";

export function Appearance() {
  return (
    <ThemeProvider themes={drapeThemes} defaultTheme="system">
      <ThemeSwitcher variant="dropdown" />
    </ThemeProvider>
  );
}
```

### Own the source

Run `npx drape-ui init --mode registry` for the shadcn registry setup. Use this mode to edit components in your own codebase. To have the CLI add the package preset to an existing stylesheet, run `npx drape-ui init --mode package --css ./src/app/globals.css`.

### Moving from Poyraz UI

Replace `poyraz-ui` with `drape-ui` in package imports and CSS, including subpaths. Existing `--poyraz-*` customizations and theme exports remain available. Use `drapeThemes` for the Switcher provider and `drapeLightTheme.variables` or `drapeDarkTheme.variables` to inspect raw token values.

## Build locally

```sh
git clone --branch drape-branding https://github.com/poyrazavsever/drape-ui.git
cd drape-ui
pnpm install --frozen-lockfile
pnpm build:lib
pnpm test:package-exports
npm pack --ignore-scripts
```

Install the generated `.tgz` in a test project with `npm install /path/to/package.tgz`.

## Drape packages

[Drape UI](https://github.com/poyrazavsever/drape-ui/tree/drape-branding) · [Drape Switcher](https://github.com/poyrazavsever/drape-switcher/tree/drape-branding) · [Drape Image](https://github.com/poyrazavsever/drape-image/tree/drape-branding)

## License

MIT © Poyraz Avsever
