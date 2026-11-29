export type PixelDType = 'uint8' | 'uint16' | 'int16' | 'int32' | 'float32' | 'float64';

export type PixelBuffer =
    | Uint8Array
    | Uint16Array
    | Int16Array
    | Int32Array
    | Float32Array
    | Float64Array;

export type ColorModel = 'gray' | 'graya' | 'rgb' | 'rgba';

export interface FitsCard {
    key: string;
    value: unknown;
    comment?: string;
}

export interface FitsMeta {
    cards: FitsCard[];
    extname?: string;
    flippedY: boolean;
    cubeIndex?: number;
    wcs?: { crpix: number[]; crval: number[]; cd: number[][]; ctype: string[] };
}

export interface ImageMeta {
    source?: { format: string; path?: string; frame?: number; hdu?: number };
    fits?: FitsMeta;
    exif?: Record<string, unknown>;
    history: string[];
}

export interface TRImage {
    __image: 1;
    width: number;
    height: number;
    channels: 1 | 2 | 3 | 4;
    model: ColorModel;
    dtype: PixelDType;
    data: PixelBuffer;
    range?: [number, number];
    nodata?: number;
    meta: ImageMeta;
}

export interface ImageRef {
    __imageRef: 1;
    id: string;
    epoch: string;
    width: number;
    height: number;
    channels: number;
    model: ColorModel;
    dtype: PixelDType;
}
