import type { PackageManifest } from './manifest';

/** Declarative `.gdtheme` file schema for reusable Space Themes (City Block View). */
export interface SpaceThemeFile {
    /** Optional JSON Schema pointer for editor autocomplete and validation. */
    $schema?: string;
    /** Format identifier; must be `'gravity-dock-theme'`. */
    format: 'gravity-dock-theme';
    /** Schema revision number; currently `1`. */
    schemaVersion: 1;
    /** Lowercase alphanumeric/hyphen theme identifier matching the folder name. */
    id: string;
    /** Human-readable display name. */
    name: string;
    /** Semantic version string (e.g. `'1.0.0'`). */
    version: string;
    /** Theme author or organization. */
    author: string;
    /** Short description of the theme aesthetic. */
    description?: string;
    /** Optional SPDX license identifier (e.g. `'MIT'`). */
    license?: string;
    /** Optional 3-6 hex colors displayed as gallery swatches. */
    previewSwatches?: string[];
    /** Map of Space Theme variable tokens to safe string or numeric values. */
    variables: Record<string, string | number>;
}

/** Identity helper providing IDE autocomplete and type checking for `manifest.json` definitions. */
export function defineManifest(manifest: PackageManifest): PackageManifest {
    return manifest;
}

/** Identity helper providing IDE autocomplete and type checking for Space Theme (`.gdtheme`) definitions. */
export function defineTheme(theme: SpaceThemeFile): SpaceThemeFile {
    return theme;
}
