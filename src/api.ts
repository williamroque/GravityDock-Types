export interface FreeNoteCellData {
    id: string;
    kind: string;
    contentJson: any;
    attachmentPath?: string;
    decodedImage?: any;
}

export interface FreeNoteData {
    note: {
        id: string;
        title: string;
        project_id?: string | null;
    };
    cells: FreeNoteCellData[];
}

export interface NativeDecodedImage {
    width: number;
    height: number;
    channels: 1 | 2 | 3 | 4;
    dtype: string;
    data: Uint8Array | ArrayBuffer;
    exif?: Record<string, unknown>;
    format?: string;
}

export interface GravityDockAPI {
    registerNodes: (nodes: any[]) => void;
    registerPreviewers: (previewers: any[]) => void;
    registerExporters: (exporters: any[]) => void;
    registerThemeSections: (sections: any[]) => void;
    emitEvent: (nodeId: string) => void;
    progress?: (current: number, total: number, label?: string, detail?: string) => void;
    
    onEvaluateNode: (callback: (args: { typeId: string, inputs: Record<string, any>, properties: Record<string, any> }) => Promise<any>) => void;

    fs: {
        readFile: (path: string, encoding?: string | null) => Promise<any>;
        writeFile: (path: string, data: any) => Promise<void>;
        listDir: (path: string) => Promise<any[]>;
        stat: (path: string) => Promise<any>;
        copy: (src: string, dest: string) => Promise<void>;
        move: (src: string, dest: string) => Promise<void>;
        trash: (path: string) => Promise<void>;
        mkdir: (path: string, options?: any) => Promise<void>;
        zip: (sourcePaths: string | string[], destPath: string, overwrite: boolean) => Promise<void>;
        unzip: (zipPath: string, destPath: string, overwrite: boolean) => Promise<void>;
        watch: (path: string, options?: any) => Promise<string>;
        unwatch: (watchId: string) => Promise<void>;
        onWatchEvent: (callback: (watchId: string, eventName: string, path: string) => void) => () => void;
        getHomeDir?: () => Promise<string>;
        showOpenDialog?: (options?: any) => Promise<{ canceled: boolean; filePaths: string[] }>;
        showSaveDialog?: (options?: any) => Promise<{ canceled: boolean; filePath?: string }>;
    };

    dialog?: {
        showOpenDialog: (options?: any) => Promise<{ canceled: boolean; filePaths: string[] }>;
        showSaveDialog?: (options?: any) => Promise<{ canceled: boolean; filePath?: string }>;
    };

    net: {
        fetch: (url: string, options?: any) => Promise<any>;
    };

    query: {
        getTemplates: () => Promise<Array<{ id: string; name: string; alias?: string; schema_json: string }>>;
        getTemplate: (idOrAlias: string) => Promise<{ id: string; name: string; alias?: string; schema_json: string } | null>;
        getRecords: (templateIdOrAlias: string, projectId?: string | null) => Promise<any[]>;
        getRecord?: (id: string) => Promise<any | null>;
        getRecordById?: (id: string) => Promise<any | null>;
        createRecord?: (templateIdOrAlias: string, projectId: string | null, record: any) => Promise<any>;
        getFreeNote?: (noteId: string) => Promise<FreeNoteData | null>;
        watchTemplate: (templateIdOrAlias: string, callback: (event: { action: 'created' | 'updated' | 'deleted' | 'changed'; templateId: string; templateAlias?: string; recordId?: string }) => void) => () => void;
    };

    image?: {
        decodeNative: (payload: { bytes?: Uint8Array | ArrayBuffer; path?: string; extension?: string }) => Promise<NativeDecodedImage | null>;
    };
}
