export interface OutputPin {
    name: string;
    label?: string;
    outputType: string;
}

export interface OutputPinsValue {
    mode: 'auto' | 'pinned';
    pins: OutputPin[];
}

export interface PropertyDefinition {
    name: string;
    label?: string;
    description?: string;
    type: 'string' | 'number' | 'boolean' | 'text' | 'filepath' | 'expression' | 'js-expression' | 'select' | 'style' | 'button' | 'strict-template' | 'export-template' | 'free-note' | 'project' | 'event-emit' | 'event-listening' | 'interactive-launch' | 'output-pins';
    styleType?: 'color' | 'size' | 'font' | 'select';
    category?: 'general' | 'style';
    defaultValue: unknown;
    step?: number;
    min?: number;
    maxAutoOutputs?: number;
    filters?: { name: string; extensions: string[] }[];
    options?: { label: string; value: string | number }[];
    getOptions?: (node: any, state: any, evaluator: any) => { label: string; value: string | number }[];
    dialogProperties?: string[];
    hidden?: boolean;
    isPrimary?: boolean;
}

export interface InputDefinition {
    name: string;
    label?: string;
    acceptsType: string | string[];
}

export interface OutputDefinition {
    name: string;
    label?: string;
    outputType: string;
    inferFromInput?: string;
    inferElementFromInput?: string;
    outputTypeProperty?: string;
}

export interface DynamicInputDefinition {
    baseName: string;
    acceptsType: string | string[];
    preserveStaticInputs?: boolean;
    countProperty?: string;
    minCount?: number;
}

export interface DynamicOutputDefinition {
    baseName: string;
    outputType: string;
}
