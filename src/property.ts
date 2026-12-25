/** Descriptor for a pinned dynamic output port. */
export interface OutputPin {
    /** Internal port name used as the key returned by `evaluate`. */
    name: string;
    /** Optional display label shown on the node canvas. */
    label?: string;
    /** IO type identifier emitted by this output port. */
    outputType: string;
}

/** Stored property value for `output-pins` properties. */
export interface OutputPinsValue {
    /** `'auto'` infers outputs dynamically; `'pinned'` uses `pins`. */
    mode: 'auto' | 'pinned';
    /** Explicit list of output ports when `mode` is `'pinned'`. */
    pins: OutputPin[];
}

/** Editable property displayed in a node's inspector panel. */
export interface PropertyDefinition {
    /** Property key read inside `evaluate(inputs, properties)`. */
    name: string;
    /** Optional human-readable label. */
    label?: string;
    /** Optional helper description shown in the inspector. */
    description?: string;
    /** Control type rendered for this property. */
    type: 'string' | 'number' | 'boolean' | 'text' | 'filepath' | 'expression' | 'js-expression' | 'select' | 'style' | 'button' | 'strict-template' | 'export-template' | 'free-note' | 'project' | 'event-emit' | 'event-listening' | 'interactive-launch' | 'output-pins';
    /** Sub-type hint when `type` is `'style'`. */
    styleType?: 'color' | 'size' | 'font' | 'select';
    /** Inspector tab grouping; defaults to `'general'`. */
    category?: 'general' | 'style';
    /** Initial value assigned when creating a new node instance. */
    defaultValue: unknown;
    /** Increment step for numeric controls. */
    step?: number;
    /** Minimum value for numeric controls. */
    min?: number;
    /** Maximum auto-inferred output pins for `output-pins` controls. */
    maxAutoOutputs?: number;
    /** File extension filters for `filepath` dialogs. */
    filters?: { name: string; extensions: string[] }[];
    /** Static option list when `type` is `'select'`. */
    options?: { label: string; value: string | number }[];
    /** Dynamic option resolver for context-dependent `select` controls. */
    getOptions?: (node: any, state: any, evaluator: any) => { label: string; value: string | number }[];
    /** Electron dialog property flags for `filepath` pickers. */
    dialogProperties?: string[];
    /** Hide this property from the inspector UI. */
    hidden?: boolean;
    /** Highlight this property as a primary control on the node card. */
    isPrimary?: boolean;
}

/** Static or computed input port definition for a node. */
export interface InputDefinition {
    /** Port name used as the key in `inputs` during `evaluate`. */
    name: string;
    /** Optional display label shown on the canvas. */
    label?: string;
    /** Accepted IO type identifier(s) (e.g. `'core:number'` or `['core:string', 'core:number']`). */
    acceptsType: string | string[];
}

/** Static or computed output port definition for a node. */
export interface OutputDefinition {
    /** Port name used as the key in the object returned by `evaluate`. */
    name: string;
    /** Optional display label shown on the canvas. */
    label?: string;
    /** IO type identifier emitted by this port. */
    outputType: string;
    /** Input port name whose connected type should be forwarded to this output. */
    inferFromInput?: string;
    /** Input port name whose array element type should be forwarded to this output. */
    inferElementFromInput?: string;
    /** Property name whose value determines the dynamic output type. */
    outputTypeProperty?: string;
}

/** Configuration enabling variadic input ports on a node. */
export interface DynamicInputDefinition {
    /** Prefix used to name generated ports (e.g. `'Item'` -> `'Item 1'`, `'Item 2'`). */
    baseName: string;
    /** Accepted IO type identifier(s) for each generated port. */
    acceptsType: string | string[];
    /** Keep static `inputs` alongside generated dynamic inputs. */
    preserveStaticInputs?: boolean;
    /** Optional numeric property name controlling exact input count. */
    countProperty?: string;
    /** Minimum generated input count when `countProperty` is set. */
    minCount?: number;
}

/** Configuration enabling variadic output ports on a node. */
export interface DynamicOutputDefinition {
    /** Prefix used to name generated ports (e.g. `'Branch'` -> `'Branch 1'`). */
    baseName: string;
    /** IO type identifier emitted by each generated port. */
    outputType: string;
}
