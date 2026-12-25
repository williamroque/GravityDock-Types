/** Reference to a package version required by a saved Space file. */
export interface PackageDependency {
    /** Reverse-DNS package ID. */
    packageId: string;
    /** Required semantic version range string. */
    version: string;
}

/** Serialized `.gdspace` file structure. */
export interface SpaceFile {
    /** Serialized graph nodes. */
    nodes: any[];
    /** Serialized graph edges/connections. */
    edges: any[];
    /** Space Theme records embedded with the Space. */
    themes: any[];
    /** Optional cached node evaluation outputs keyed by node ID. */
    cache?: Record<string, Record<string, any>>;
    /** Packages required to open and evaluate this Space. */
    dependencies?: PackageDependency[];
}

/** Result returned when validating a Space file's package dependencies. */
export interface DependencyValidationResult {
    /** `true` when every dependency is installed with a compatible major version. */
    valid: boolean;
    /** Dependencies not currently installed. */
    missing: PackageDependency[];
    /** Installed dependencies whose version conflicts with the requirement. */
    incompatible: {
        dependency: PackageDependency;
        installedVersion: string;
    }[];
}
