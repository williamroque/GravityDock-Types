/** Registration descriptor linking node type IDs to a custom previewer. */
export interface PreviewerDefinition {
    /** Node `typeId` values rendered by this previewer. */
    typeIds: string[];
    /** Owning package ID. */
    packageId: string;
}

/** Props passed to React previewer components registered in a package's `ui.ts` bundle. */
export interface PreviewerProps {
    /** Evaluated output value produced by the node. */
    data: any;
    /** Optional available container width in pixels. */
    width?: number;
    /** Optional available container height in pixels. */
    height?: number;
    /** Optional shared axis domain for combined plots. */
    globalDomain?: { x: number[]; y: number[] };
    /** Optional shared aspect ratio for combined plots. */
    globalAspectRatio?: number;
    /** Hide axis ticks/labels when embedding thumbnails or combined layouts. */
    hideAxes?: boolean;
}
