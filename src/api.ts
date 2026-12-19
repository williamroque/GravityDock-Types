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

export type FreeNoteCellInput =
    | { kind: 'markdown'; raw: string }
    | { kind: 'image'; image: any; originalName?: string; widthPercent?: number };

export interface CreateFreeNoteInput {
    title: string;
    projectId?: string | null;
    cells?: FreeNoteCellInput[];
}

export interface AppendFreeNoteCellsOptions {
    position?: 'append' | 'prepend' | 'index';
    index?: number;
    appendToLastMarkdown?: boolean;
    markdownSeparator?: string;
}

export interface UpdateFreeNoteCellInput {
    noteId: string;
    cellId?: string;
    cellIndex?: number;
    cell: FreeNoteCellInput;
    mode?: 'replace' | 'append-markdown';
    markdownSeparator?: string;
}

export interface DeleteFreeNoteCellTarget {
    cellId?: string;
    cellIndex?: number;
}

export interface FreeNoteWriteResult {
    note: { id: string; title: string; project_id: string | null };
    cellIds: string[];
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

export interface ShellRunOptions {
    program: string;
    args?: string[];
    cwd?: string;
    env?: Record<string, string>;
    stdin?: string;
    shell?: boolean | string;
    nodeId?: string;
    displayCommand?: string;
}

export interface ShellChunkEvent {
    runId: string;
    nodeId?: string;
    stream: 'stdout' | 'stderr';
    text: string;
}

export interface ShellRunResult {
    stdout: string;
    stderr: string;
    rawStdout: string;
    rawStderr: string;
    exitCode: number | null;
    success: boolean;
    durationMs: number;
    aborted?: boolean;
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
        getTempDir?: (namespace?: string, replaceDir?: string) => Promise<string>;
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
        createFreeNote?: (input: CreateFreeNoteInput) => Promise<FreeNoteWriteResult>;
        addFreeNoteCells?: (noteId: string, cells: FreeNoteCellInput[], options?: AppendFreeNoteCellsOptions) => Promise<FreeNoteWriteResult>;
        updateFreeNoteCell?: (input: UpdateFreeNoteCellInput) => Promise<{ cellId: string; noteId: string; kind: string }>;
        deleteFreeNoteCell?: (noteId: string, target: DeleteFreeNoteCellTarget) => Promise<{ deleted: boolean; cellId?: string }>;
        watchTemplate: (templateIdOrAlias: string, callback: (event: { action: 'created' | 'updated' | 'deleted' | 'changed'; templateId: string; templateAlias?: string; recordId?: string }) => void) => () => void;
    };

    image?: {
        decodeNative: (payload: { bytes?: Uint8Array | ArrayBuffer; path?: string; extension?: string }) => Promise<NativeDecodedImage | null>;
    };

    document?: {
        printHtmlToPdf: (payload: {
            html: string;
            path?: string;
            pageSize?: 'A3' | 'A4' | 'A5' | 'Legal' | 'Letter' | 'Tabloid';
            landscape?: boolean;
            preferCSSPageSize?: boolean;
            displayHeaderFooter?: boolean;
            headerTemplate?: string;
            footerTemplate?: string;
            margins?: { top?: number; bottom?: number; left?: number; right?: number };
        }) => Promise<Uint8Array>;
    };

    shell?: {
        run: (options: ShellRunOptions) => Promise<ShellRunResult>;
        abort: (nodeId?: string) => Promise<boolean>;
        onChunk: (callback: (event: ShellChunkEvent) => void) => () => void;
    };
}
