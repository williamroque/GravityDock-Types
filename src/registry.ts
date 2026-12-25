/** Renderer registration metadata associating node and previewer IDs with a package. */
export interface RendererDefinition {
    /** Node `typeId` values provided by the package. */
    typeIds: string[];
    /** Node `typeId` values with custom previewers. */
    previewerTypeIds: string[];
    /** Owning package ID. */
    packageId: string;
}

/** Registration descriptor for interactive node UI frontends. */
export interface InteractiveFrontendDefinition {
    /** Interactive node `typeId` values handled by this frontend. */
    typeIds: string[];
    /** Owning package ID. */
    packageId: string;
}
