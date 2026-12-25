import type { ThemeVariableDefinition } from './theme';

/**
 * Metadata and capability declaration stored in a package's `manifest.json`.
 *
 * @example
 * ```ts
 * import { defineManifest } from '@gravitydock/types';
 *
 * export default defineManifest({
 *   id: 'com.example.hello',
 *   name: 'Hello World',
 *   version: '1.0.0',
 *   author: 'Example Author',
 *   license: 'MIT',
 *   main: 'dist/index.js',
 *   permissions: []
 * });
 * ```
 */
export interface PackageManifest {
    /** Globally unique reverse-DNS package identifier matching `^[a-zA-Z0-9._-]+$`. */
    id: string;
    /** Human-readable display name. */
    name: string;
    /** Semantic version string (e.g. `'1.0.0'`). */
    version: string;
    /** Short summary of what the package provides. */
    description?: string;
    /** Author or organization name. */
    author?: string;
    /** SPDX license identifier (e.g. `'MIT'`, `'Apache-2.0'`). */
    license?: string;
    /** Minimum compatible Gravity Dock app version. */
    minAppVersion?: string;
    /** Relative path to the bundled sandbox entrypoint (typically `'dist/index.js'`). */
    main: string;
    /** Host capabilities required by this package. */
    permissions: PackagePermission[];
    /** Custom IO port types registered statically by the package. */
    ioTypes?: IOTypeRegistration[];
    /** Static Space Theme variable declarations. */
    themeVariables?: ThemeVariableDefinition[];
    /** Optional relative path to a bundled renderer UI module (typically `'dist/ui.js'`). */
    ui?: string;
    /** User-configurable settings rendered inside Gravity Dock Settings. */
    settings?: PackageSettingDefinition[];
}

/** Definition for a single configurable package setting exposed via `gravityDock.settings.get`. */
export interface PackageSettingDefinition {
    /** Setting key passed to `gravityDock.settings.get(id)`. */
    id: string;
    /** Human-readable field label. */
    label: string;
    /** Input control type. */
    type: 'string' | 'number' | 'boolean' | 'select' | 'password';
    /** Allowed choices when `type` is `'select'`. */
    options?: string[];
    /** Default value before user customization. */
    default?: any;
    /** Helper text displayed below the input. */
    description?: string;
}

/**
 * Capability permission enforced by Gravity Dock's main-process IPC bridge.
 * Request only the narrowest permissions your package needs.
 */
export type PackagePermission =
    | 'fs:read'
    | 'fs:write'
    | 'fs:manage'
    | 'fs:delete'
    | 'net:fetch'
    | 'clipboard:read'
    | 'clipboard:write'
    | 'query'
    | 'query:read'
    | 'query:write'
    | 'shell:exec';

/** Custom port IO type declaration in `manifest.json`. */
export interface IOTypeRegistration {
    /** Unique namespaced IO type ID (e.g. `'shell:env'`). */
    id: string;
    /** Display label shown in node inspectors and port tooltips. */
    label: string;
    /** Optional Tailwind accent token (e.g. `'amber-400'`). */
    color?: string;
    /** Optional list of other IO type IDs this type can connect to. */
    compatibleWith?: string[];
}

/** Runtime metadata tracked by Gravity Dock for an installed package. */
export interface InstalledPackageInfo {
    /** Parsed package manifest. */
    manifest: PackageManifest;
    /** Absolute path to the installed package directory. */
    path: string;
    /** Whether the package's sandbox script is currently loaded. */
    loaded: boolean;
    /** Nodes registered by this package. */
    nodes?: any[];
    /** Previewers registered by this package. */
    previewers?: any[];
    /** Interactive frontends registered by this package. */
    interactiveFrontends?: any[];
    /** Exporters registered by this package. */
    exporters?: any[];
    /** Space Theme sections registered by this package. */
    themeSections?: any[];
}
