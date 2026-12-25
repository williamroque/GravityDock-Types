/** Numeric sample type stored in a `TRImage` pixel buffer. */
export type PixelDType = 'uint8' | 'uint16' | 'int16' | 'int32' | 'float32' | 'float64';

/** Typed array backing an image's interleaved pixel data. */
export type PixelBuffer =
    | Uint8Array
    | Uint16Array
    | Int16Array
    | Int32Array
    | Float32Array
    | Float64Array;

/** Channel layout model for `TRImage` buffers. */
export type ColorModel = 'gray' | 'graya' | 'rgb' | 'rgba';

/** Single FITS header keyword card. */
export interface FitsCard {
    /** FITS keyword name. */
    key: string;
    /** Parsed keyword value. */
    value: unknown;
    /** Optional inline comment. */
    comment?: string;
}

/** Scientific FITS metadata attached to astronomical images. */
export interface FitsMeta {
    /** Raw header cards. */
    cards: FitsCard[];
    /** Optional extension name (`EXTNAME`). */
    extname?: string;
    /** Whether vertical axis ordering is flipped relative to screen coordinates. */
    flippedY: boolean;
    /** Active cube slice index for 3D FITS data cubes. */
    cubeIndex?: number;
    /** World Coordinate System projection parameters. */
    wcs?: { crpix: number[]; crval: number[]; cd: number[][]; ctype: string[] };
}

/** Provenance and processing metadata carried by a `TRImage`. */
export interface ImageMeta {
    /** Original image source metadata. */
    source?: { format: string; path?: string; frame?: number; hdu?: number };
    /** Optional FITS metadata. */
    fits?: FitsMeta;
    /** Optional EXIF camera metadata. */
    exif?: Record<string, unknown>;
    /** Ordered list of transformation labels applied to this image. */
    history: string[];
}

/** Standard raster image payload passed between Gravity Dock nodes (`core:image`). */
export interface TRImage {
    /** Structural version marker. */
    __image: 1;
    /** Image width in pixels. */
    width: number;
    /** Image height in pixels. */
    height: number;
    /** Channel count matching `model`. */
    channels: 1 | 2 | 3 | 4;
    /** Color channel layout. */
    model: ColorModel;
    /** Numeric sample type. */
    dtype: PixelDType;
    /** Interleaved pixel buffer. */
    data: PixelBuffer;
    /** Optional `[min, max]` display range for high-dynamic-range buffers. */
    range?: [number, number];
    /** Optional sentinel value denoting missing pixels. */
    nodata?: number;
    /** Source and transformation metadata. */
    meta: ImageMeta;
}

/** Lightweight handle referencing a host-cached image buffer. */
export interface ImageRef {
    /** Structural version marker. */
    __imageRef: 1;
    /** Cache identifier. */
    id: string;
    /** Cache epoch token used for invalidation. */
    epoch: string;
    /** Image width in pixels. */
    width: number;
    /** Image height in pixels. */
    height: number;
    /** Channel count. */
    channels: number;
    /** Color channel layout. */
    model: ColorModel;
    /** Numeric sample type. */
    dtype: PixelDType;
}
