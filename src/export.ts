/** Rendering options passed to a package-defined exporter. */
export interface ExportOptions {
    /** Target file format extension (e.g. `'svg'`, `'png'`, `'pdf'`). */
    format: string;
    /** Export resolution in dots per inch. */
    dpi: number;
    /** Background fill color token or CSS hex string. */
    backgroundColor: string;
    /** Optional explicit output width in pixels. */
    width?: number;
    /** Optional explicit output height in pixels. */
    height?: number;
    /** Active Space Theme variable map for theme-aware exports. */
    themeVariables?: Record<string, string>;
}

/** Contract implemented by exporters registered via `gravityDock.registerExporters`. */
export interface ExporterDefinition {
    /** File formats handled by this exporter. */
    supportedFormats: string[];
    /** Serializes `data` according to `options` and returns the encoded output string. */
    export(data: any, options: ExportOptions): Promise<string>;
    /** Owning package ID, set automatically by the host. */
    packageId?: string;
}
