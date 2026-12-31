export interface PackageRef<TKind extends string = string> {
    __gdRef: 1;
    kind: TKind;
    id: string;
    epoch: string;
    ownerPackageId?: string;
    approxBytes?: number;
    /** Optional ephemeral fields stripped when persisting to cache_json. */
    ephemeralKeys?: string[];
}

export function isPackageRef(val: unknown): val is PackageRef {
    return Boolean(
        val &&
        typeof val === 'object' &&
        (val as PackageRef).__gdRef === 1 &&
        typeof (val as PackageRef).id === 'string' &&
        typeof (val as PackageRef).epoch === 'string'
    );
}

export const STALE_REF_ERROR_CODE = 'GD_STALE_REF';

export class StaleRefError extends Error {
    readonly code = STALE_REF_ERROR_CODE;
    readonly refId?: string;

    constructor(refId?: string, message = 'Referenced data is no longer in memory.') {
        super(message);
        this.name = 'StaleRefError';
        this.refId = refId;
    }
}

export interface SerializedRefArtifact {
    format: string;
    bytes: Uint8Array;
    meta?: Record<string, unknown>;
}

export interface ClipboardPayload {
    text?: string;
    html?: string;
    imagePngBase64?: string;
    imageBitmap?: {
        width: number;
        height: number;
        channels: number;
        dtype: string;
        data: ArrayBufferView;
    };
}

export interface RefProvider {
    /** Materialize a handle for cross-package transfer. */
    resolve?: (ref: PackageRef, options?: Record<string, unknown>) => Promise<unknown>;
    /** Convert a handle to a clipboard payload for core clipboard nodes. */
    toClipboard?: (ref: PackageRef) => Promise<ClipboardPayload | null>;
    /** Optional disk-cache serialization for 'disk-cache' nodes. */
    serialize?: (ref: PackageRef) => Promise<SerializedRefArtifact | null>;
    /** Optional disk-cache restoration returning a fresh live PackageRef. */
    deserialize?: (artifact: SerializedRefArtifact) => Promise<PackageRef | null>;
    /** Release handle IDs no longer referenced by any space. */
    release?: (ids: string[]) => void;
    /** Package-defined handle RPCs (e.g. 'sliceRows', 'renderTile', 'exportToFile'). */
    action?: (action: string, ref: PackageRef, params?: Record<string, unknown>) => Promise<unknown>;
}
