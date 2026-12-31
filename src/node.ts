import type { InputDefinition, OutputDefinition, PropertyDefinition, DynamicInputDefinition, DynamicOutputDefinition } from './property';

/** Tailwind color palette name accepted for node category accents. */
export type NodeAccentColor = 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose';

/** Tailwind shade weight accepted for node category accents. */
export type NodeAccentWeight = '50' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900' | '950';

/** Combined Tailwind color token (e.g. `'sky-400'`, `'amber-500'`). */
export type NodeAccent = `${NodeAccentColor}-${NodeAccentWeight}`;

/** Visual grouping and accent styling for nodes in the node palette and Space canvas. */
export interface NodeCategory {
    /** Category label shown in the palette. */
    name: string;
    /** Accent color token applied to nodes in this category. */
    accent: NodeAccent;
    /** Owning package ID, populated for package-defined categories. */
    packageId?: string;
}

export type NodeHydrationPolicy = 'manual' | 'lazy' | 'disk-cache';

export interface NodeCacheKeySpec {
    /** Property names whose file size + mtimeMs are included in the cache fingerprint. */
    fileProperties?: string[];
}

/** Contract implemented by all Space graph nodes. */
export interface NodeDefinition {
    /** Globally unique node type identifier (e.g. `'my-pkg:greet'`). */
    typeId: string;
    /** Display name shown on the node header and palette. */
    displayName: string;
    /** Short human-readable summary of what this node does. */
    description?: string;
    /** Execution/rendering interface variant. */
    nodeInterface?: 'execute' | 'render' | 'event' | 'interactive' | 'normal';
    /** Palette category and accent color. */
    category: NodeCategory;
    /** Whether the node renders a preview directly inside the canvas. */
    visible: boolean;
    /** Owning package ID, set automatically when loaded from a package. */
    packageId?: string;
    /** Static input ports. */
    inputs: InputDefinition[];
    /** Static output ports. */
    outputs: OutputDefinition[];
    /** Editable inspector properties. */
    properties: PropertyDefinition[];
    /** Optional dynamically expanding input port specification. */
    dynamicInputs?: DynamicInputDefinition;
    /** Optional dynamically expanding output port specification. */
    dynamicOutputs?: DynamicOutputDefinition;
    /** Opt into automatic array vectorization for inputs. */
    readonly allowVectorizeAny?: boolean;
    /** Indicates that outputs support rich preview panels. */
    readonly previewable?: boolean;
    /** Controls whether core may hydrate this node lazily or via disk cache. */
    readonly hydrationPolicy?: NodeHydrationPolicy;
    /** Declares inputs included in the cache fingerprint for `disk-cache` nodes. */
    readonly cacheKey?: NodeCacheKeySpec;

    /** Computes active input ports given current node properties and connections. */
    getInputs?(data?: Record<string, unknown>, connections?: any[]): InputDefinition[];
    /** Computes active output ports given current node properties and connections. */
    getOutputs?(data?: Record<string, unknown>, connections?: any[]): OutputDefinition[];
    /** Evaluates the node and returns a map keyed by output port names. */
    evaluate(inputs: Record<string, any>, properties: Record<string, any>): Promise<Record<string, any>>;
}

/**
 * Base class for standard pure/data nodes in a Gravity Dock Space.
 *
 * @example
 * ```ts
 * import { BaseNode } from '@gravitydock/types';
 *
 * export class DoubleNode extends BaseNode {
 *   readonly typeId = 'example:double';
 *   readonly displayName = 'Double';
 *   readonly category = { name: 'Example', accent: 'sky-400' as const };
 *   readonly visible = false;
 *   readonly inputs = [{ name: 'Value', acceptsType: 'core:number' }];
 *   readonly outputs = [{ name: 'Result', outputType: 'core:number' }];
 *   readonly properties = [];
 *
 *   async evaluate(inputs: Record<string, any>) {
 *     return { Result: Number(inputs.Value ?? 0) * 2 };
 *   }
 * }
 * ```
 */
export abstract class BaseNode implements NodeDefinition {
    abstract readonly typeId: string;
    abstract readonly displayName: string;
    readonly description?: string;
    abstract readonly category: NodeCategory;
    readonly nodeInterface: 'execute' | 'render' | 'event' | 'interactive' | 'normal' = 'normal';
    abstract readonly visible: boolean;
    readonly packageId?: string;
    abstract readonly inputs: InputDefinition[];
    abstract readonly outputs: OutputDefinition[];
    abstract readonly properties: PropertyDefinition[];
    readonly dynamicInputs?: DynamicInputDefinition;
    readonly dynamicOutputs?: DynamicOutputDefinition;
    readonly allowVectorizeAny?: boolean;
    readonly previewable?: boolean;
    readonly hydrationPolicy?: NodeHydrationPolicy;
    readonly cacheKey?: NodeCacheKeySpec;

    /** Resolves static and dynamic input ports for this node instance. */
    getInputs(data?: Record<string, unknown>, connections?: any[]): InputDefinition[] {
        if (this.dynamicInputs && this.dynamicInputs.baseName) {
            const res: InputDefinition[] = [];
            if (this.dynamicInputs.countProperty) {
                const minCount = Math.max(1, Math.floor(this.dynamicInputs.minCount ?? 1));
                const propDef = this.properties?.find(p => p.name === this.dynamicInputs!.countProperty);
                const rawCount = data?.[this.dynamicInputs.countProperty] ?? propDef?.defaultValue ?? minCount;
                const count = Math.max(minCount, Math.floor(Number(rawCount) || minCount));
                for (let i = 1; i <= count; i++) {
                    res.push({ name: `${this.dynamicInputs.baseName} ${i}`, acceptsType: this.dynamicInputs.acceptsType || 'any' });
                }
            } else {
                const inbound = (connections || []).filter((c: any) => c.targetHandle && c.targetHandle.startsWith(this.dynamicInputs!.baseName + ' '));
                let maxIndex = 0;
                inbound.forEach((c: any) => {
                    const match = c.targetHandle.match(new RegExp(this.dynamicInputs!.baseName.trim() + ' (\\d+)'));
                    if (match) {
                        const idx = parseInt(match[1], 10);
                        if (idx > maxIndex) maxIndex = idx;
                    }
                });
                for (let i = 1; i <= maxIndex + 1; i++) {
                    res.push({ name: `${this.dynamicInputs.baseName} ${i}`, acceptsType: this.dynamicInputs.acceptsType || 'any' });
                }
            }
            if (this.dynamicInputs.preserveStaticInputs) {
                return [...this.inputs, ...res];
            }
            return res;
        }
        return this.inputs;
    }

    /** Resolves static and dynamic output ports for this node instance. */
    getOutputs(data?: Record<string, unknown>, connections?: any[]): OutputDefinition[] {
        if (this.dynamicOutputs && this.dynamicOutputs.baseName) {
            const outbound = (connections || []).filter((c: any) => c.sourceHandle && c.sourceHandle.startsWith(this.dynamicOutputs!.baseName + ' '));
            let maxIndex = 0;
            outbound.forEach((c: any) => {
                const match = c.sourceHandle.match(new RegExp(this.dynamicOutputs!.baseName.trim() + ' (\\d+)'));
                if (match) {
                    const idx = parseInt(match[1], 10);
                    if (idx > maxIndex) maxIndex = idx;
                }
            });
            const res: OutputDefinition[] = [];
            for (let i = 1; i <= maxIndex + 1; i++) {
                res.push({ name: `${this.dynamicOutputs.baseName} ${i}`, outputType: this.dynamicOutputs.outputType || 'any' });
            }
            return res;
        }
        return this.outputs;
    }

    /** Evaluates this node with resolved inputs and inspector properties. */
    async evaluate(inputs: Record<string, any>, properties: Record<string, any>): Promise<Record<string, any>> {
        return {};
    }
}

/**
 * Base class for nodes that produce visual output rendered by a previewer or layout.
 *
 * @example
 * ```ts
 * export class ChartNode extends RenderNode {
 *   readonly typeId = 'example:chart';
 *   readonly displayName = 'Chart';
 *   readonly category = { name: 'Visuals', accent: 'emerald-400' as const };
 *   readonly inputs = [{ name: 'Data', acceptsType: 'core:dataframe' }];
 *   readonly outputs = [{ name: 'Render', outputType: 'core:render' }];
 *   readonly properties = [];
 * }
 * ```
 */
export abstract class RenderNode extends BaseNode {
    readonly nodeInterface = 'render';
    abstract readonly category: NodeCategory;
    readonly visible: boolean = false;
}

/**
 * Base class for side-effecting nodes triggered via `Event` input/output ports.
 * Automatically appends `Event` (`core:event`) input and output ports if omitted.
 *
 * @example
 * ```ts
 * export class SaveFileNode extends ExecuteNode {
 *   readonly typeId = 'example:save-file';
 *   readonly displayName = 'Save File';
 *   readonly category = { name: 'IO', accent: 'amber-400' as const };
 *   readonly visible = false;
 *   readonly inputs = [{ name: 'Path', acceptsType: 'core:path' }];
 *   readonly outputs = [];
 *   readonly properties = [];
 * }
 * ```
 */
export abstract class ExecuteNode extends BaseNode {
    readonly nodeInterface = 'execute';
    abstract readonly category: NodeCategory;

    getInputs(data?: Record<string, unknown>, connections?: any[]): InputDefinition[] {
        const baseInputs = super.getInputs(data, connections);
        if (baseInputs.some(i => i.name === 'Event')) return baseInputs;
        return [...baseInputs, { name: 'Event', acceptsType: 'core:event' }];
    }

    getOutputs(data?: Record<string, unknown>, connections?: any[]): OutputDefinition[] {
        const baseOutputs = super.getOutputs(data, connections);
        if (baseOutputs.some(o => o.name === 'Event')) return baseOutputs;
        return [...baseOutputs, { name: 'Event', outputType: 'core:event' }];
    }
}

/**
 * Base class for trigger nodes that initiate execution chains via `emit(nodeId)`.
 *
 * @example
 * ```ts
 * export class IntervalNode extends EventNode {
 *   readonly typeId = 'example:interval';
 *   readonly displayName = 'Interval';
 *   readonly category = { name: 'Events', accent: 'violet-400' as const };
 *   readonly visible = false;
 *   readonly inputs = [];
 *   readonly outputs = [];
 *   readonly properties = [];
 *   register(nodeId: string, emit: (id: string) => void) { emit(nodeId); }
 *   unregister(nodeId: string) {}
 * }
 * ```
 */
export abstract class EventNode extends BaseNode {
    readonly nodeInterface = 'event';
    abstract readonly category: NodeCategory;

    getInputs(data?: Record<string, unknown>, connections?: any[]): InputDefinition[] {
        const baseInputs = super.getInputs(data, connections);
        if (baseInputs.some(i => i.name === 'Event')) return baseInputs;
        return [...baseInputs, { name: 'Event', acceptsType: 'core:event' }];
    }

    getOutputs(data?: Record<string, unknown>, connections?: any[]): OutputDefinition[] {
        const baseOutputs = super.getOutputs(data, connections);
        if (baseOutputs.some(o => o.name === 'Event')) return baseOutputs;
        return [...baseOutputs, { name: 'Event', outputType: 'core:event' }];
    }

    /** Called when an instance of this event node becomes active. */
    abstract register(nodeId: string, emit: (nodeId: string) => void): void;
    /** Called when an instance of this event node is removed or torn down. */
    abstract unregister(nodeId: string): void;
}

/**
 * Base class for nodes that launch a custom interactive UI frontend registered via `ui.ts`.
 *
 * @example
 * ```ts
 * export class SketchPadNode extends InteractiveNode {
 *   readonly typeId = 'example:sketch-pad';
 *   readonly displayName = 'Sketch Pad';
 *   readonly category = { name: 'Interactive', accent: 'cyan-400' as const };
 *   readonly inputs = [];
 *   readonly outputs = [{ name: 'Data', outputType: 'core:any' }];
 *   readonly properties = [];
 * }
 * ```
 */
export abstract class InteractiveNode extends BaseNode {
    readonly nodeInterface = 'interactive';
    abstract readonly category: NodeCategory;
    readonly visible: boolean = true;
}
