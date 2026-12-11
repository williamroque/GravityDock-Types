import type { ThemeVariableDefinition } from './theme';
import type { IOTypeDefinition } from './io';

export interface PackageManifest {
    id: string;
    name: string;
    version: string;
    description?: string;
    author?: string;
    main: string;
    permissions: PackagePermission[];
    ioTypes?: IOTypeRegistration[];
    themeVariables?: ThemeVariableDefinition[];
    ui?: string;
    settings?: PackageSettingDefinition[];
}

export interface PackageSettingDefinition {
    id: string;
    label: string;
    type: 'string' | 'number' | 'boolean' | 'select' | 'password';
    options?: string[]; // for select type
    default?: any;
    description?: string;
}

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
    | 'shell:exec';

export interface IOTypeRegistration {
    id: string;
    label: string;
    color?: string;
    compatibleWith?: string[];
}

export interface InstalledPackageInfo {
    manifest: PackageManifest;
    path: string;
    loaded: boolean;
    nodes?: any[];
    previewers?: any[];
    interactiveFrontends?: any[];
    exporters?: any[];
    themeSections?: any[];
}
