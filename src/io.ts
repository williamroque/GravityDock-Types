/** Runtime definition of a registered port IO type. */
export interface IOTypeDefinition {
    /** Globally unique IO type ID (e.g. `'core:number'`, `'shell:env'`). */
    id: string;
    /** Human-readable label shown in port tooltips and inspectors. */
    label: string;
    /** Owning package ID (or `'core'` for built-in types). */
    packageId: string;
    /** Optional Tailwind accent color token (e.g. `'sky-400'`). */
    color?: string;
    /** Additional IO type IDs that may connect directly to this type. */
    compatibleWith?: string[];
    /** Element IO type ID when this type represents an array. */
    elementType?: string;
}

/** Built-in IO port type identifiers shipped with Gravity Dock. */
export type CoreIOType =
    | 'core:any'
    | 'core:cli-input'
    | 'core:data'
    | 'core:expression'
    | 'core:render'
    | 'core:shape'
    | 'core:controlflow'
    | 'core:number'
    | 'core:string'
    | 'core:path'
    | 'core:array'
    | 'core:number-array'
    | 'core:shape-array'
    | 'core:string-array'
    | 'core:data-array'
    | 'core:path-array'
    | 'core:event'
    | 'core:boolean'
    | 'core:dataframe'
    | 'core:dataframe-array'
    | 'core:quantity'
    | 'core:quantity-array'
    | 'core:currency'
    | 'core:currency-array'
    | 'core:location'
    | 'core:location-array'
    | 'core:typed-record'
    | 'core:typed-record-array'
    | 'core:query-render'
    | 'core:query-render-array'
    | 'core:image'
    | 'core:image-array'
    | 'core:document'
    | 'core:document-array';
