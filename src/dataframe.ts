import type { PackageRef } from './ref';

export type DataframeDtype = 'number' | 'string' | 'boolean' | 'date' | 'object' | 'null' | 'mixed';

export interface DataframeRef extends PackageRef<'core:dataframe'> {
    __dfRef: 1;
    ownerPackageId: string;
    numRows: number;
    numCols: number;
    columns: string[];
    dtypes: Record<string, DataframeDtype>;
    approxBytes: number;
    sampleRows?: Record<string, unknown>[];
}

export interface DataframeArrowTransfer {
    __arqueroArrow: Uint8Array;
    columns: string[];
    numRows?: number;
}

export interface DataframeSliceRequest {
    ref: DataframeRef;
    offset: number;
    limit: number;
    sortBy?: string;
    sortDir?: 'asc' | 'desc';
}

export interface DataframeSliceResponse {
    columns: string[];
    numRows: number;
    offset: number;
    rows: Record<string, unknown>[];
}

export function isDataframeRef(val: unknown): val is DataframeRef {
    return Boolean(val && typeof val === 'object' && (val as DataframeRef).__dfRef === 1 && typeof (val as DataframeRef).id === 'string');
}

export function isDataframeArrowTransfer(val: unknown): val is DataframeArrowTransfer {
    return Boolean(
        val &&
        typeof val === 'object' &&
        (val as DataframeArrowTransfer).__arqueroArrow instanceof Uint8Array
    );
}
