import type { InputDefinition, OutputDefinition, PropertyDefinition, DynamicInputDefinition, DynamicOutputDefinition } from './property';

export type NodeAccentColor = 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose';
export type NodeAccentWeight = '50' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900' | '950';
export type NodeAccent = `${NodeAccentColor}-${NodeAccentWeight}`;

export interface NodeCategory {
    name: string;
    accent: NodeAccent;
    packageId?: string;
}
export interface NodeDefinition {
    typeId: string;
    displayName: string;
    nodeInterface?: 'execute' | 'render' | 'event' | 'interactive' | 'normal';
    category: NodeCategory;
    visible: boolean;
    packageId?: string;
    inputs: InputDefinition[];
    outputs: OutputDefinition[];
    properties: PropertyDefinition[];
    dynamicInputs?: DynamicInputDefinition;
    dynamicOutputs?: DynamicOutputDefinition;
    readonly allowVectorizeAny?: boolean;
    readonly previewable?: boolean;

    getInputs?(data?: Record<string, unknown>, connections?: any[]): InputDefinition[];
    getOutputs?(data?: Record<string, unknown>, connections?: any[]): OutputDefinition[];
    evaluate(inputs: Record<string, any>, properties: Record<string, any>): Promise<Record<string, any>>;
}

export abstract class BaseNode implements NodeDefinition {
    abstract readonly typeId: string;
    abstract readonly displayName: string;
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

    async evaluate(inputs: Record<string, any>, properties: Record<string, any>): Promise<Record<string, any>> {
        return {};
    }
}

export abstract class RenderNode extends BaseNode {
    readonly nodeInterface = 'render';
    abstract readonly category: NodeCategory;
    readonly visible: boolean = false;
}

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
    
    abstract register(nodeId: string, emit: (nodeId: string) => void): void;
    abstract unregister(nodeId: string): void;
}

export abstract class InteractiveNode extends BaseNode {
    readonly nodeInterface = 'interactive';
    abstract readonly category: NodeCategory;
    readonly visible: boolean = true;
}
