# @gravitydock/types

Shared TypeScript definitions, JSDoc API docs, authoring helpers, and JSON Schemas for Gravity Dock packages (`.gdpkg`), Space Themes (`.gdtheme`), snippet packs (`.gdsnip`), and stamp packs (`.gdstamps`).

## Installation

```bash
npm install --save-dev @gravitydock/types
```

## Authoring Helpers

Use `defineManifest` and `defineTheme` for instant autocomplete and type checking:

```ts
import { BaseNode, defineManifest, defineTheme } from '@gravitydock/types';

export const manifest = defineManifest({
  id: 'com.example.hello',
  name: 'Hello',
  version: '1.0.0',
  main: 'dist/index.js',
  permissions: []
});

export const theme = defineTheme({
  format: 'gravity-dock-theme',
  schemaVersion: 1,
  id: 'nord-frost',
  name: 'Nord Frost',
  version: '1.0.0',
  author: 'Example Author',
  variables: {
    'core.backgroundColor': '#2e3440'
  }
});
```

## Permission Documentation

Every privileged method on `window.gravityDock` carries an `@permission` JSDoc tag directly in `GravityDockAPI` so hover tooltips in your editor show the exact capability required in `manifest.json`.

## Bundled JSON Schemas

Reference schemas directly inside your JSON files for real-time validation:

- `./node_modules/@gravitydock/types/schemas/manifest.schema.json`
- `./node_modules/@gravitydock/types/schemas/package-entry.schema.json`
- `./node_modules/@gravitydock/types/schemas/theme.schema.json`
- `./node_modules/@gravitydock/types/schemas/snippet-pack.schema.json`
- `./node_modules/@gravitydock/types/schemas/stamp-pack.schema.json`
