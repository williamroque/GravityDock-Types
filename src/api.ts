import type { RefProvider } from './ref';

/** A single cell payload returned when reading a Free Note. */
export interface FreeNoteCellData {
    /** Unique cell identifier. */
    id: string;
    /** Cell kind identifier (e.g. `'markdown'`, `'image'`). */
    kind: string;
    /** Raw JSON representation of the cell content. */
    contentJson: any;
    /** Optional absolute path to an attached file on disk. */
    attachmentPath?: string;
    /** Optional pre-decoded image buffer payload. */
    decodedImage?: any;
}

/** Full Free Note record returned by `gravityDock.query.getFreeNote`. */
export interface FreeNoteData {
    /** Note metadata. */
    note: {
        id: string;
        title: string;
        project_id?: string | null;
    };
    /** Ordered cells belonging to the note. */
    cells: FreeNoteCellData[];
}

/** Cell descriptor accepted when creating or updating Free Note cells. */
export type FreeNoteCellInput =
    | { kind: 'markdown'; raw: string }
    | { kind: 'image'; image: any; originalName?: string; widthPercent?: number };

/** Input payload for `gravityDock.query.createFreeNote`. */
export interface CreateFreeNoteInput {
    /** Title of the new Free Note. */
    title: string;
    /** Optional project ID to attach the note to. */
    projectId?: string | null;
    /** Initial cells to populate in the note. */
    cells?: FreeNoteCellInput[];
}

/** Placement options for `gravityDock.query.addFreeNoteCells`. */
export interface AppendFreeNoteCellsOptions {
    /** Where to insert new cells; defaults to `'append'`. */
    position?: 'append' | 'prepend' | 'index';
    /** Zero-based index used when `position` is `'index'`. */
    index?: number;
    /** Merge consecutive markdown input into the last markdown cell when possible. */
    appendToLastMarkdown?: boolean;
    /** Separator inserted between merged markdown blocks. */
    markdownSeparator?: string;
}

/** Input payload for `gravityDock.query.updateFreeNoteCell`. */
export interface UpdateFreeNoteCellInput {
    /** Target Free Note ID. */
    noteId: string;
    /** Target cell ID (takes precedence over `cellIndex`). */
    cellId?: string;
    /** Zero-based cell index fallback when `cellId` is omitted. */
    cellIndex?: number;
    /** Replacement or appended cell payload. */
    cell: FreeNoteCellInput;
    /** Update mode; defaults to `'replace'`. */
    mode?: 'replace' | 'append-markdown';
    /** Separator inserted when `mode` is `'append-markdown'`. */
    markdownSeparator?: string;
}

/** Target selector for `gravityDock.query.deleteFreeNoteCell`. */
export interface DeleteFreeNoteCellTarget {
    /** Target cell ID. */
    cellId?: string;
    /** Zero-based cell index fallback. */
    cellIndex?: number;
}

/** Result returned after creating or appending Free Note cells. */
export interface FreeNoteWriteResult {
    /** Saved note metadata. */
    note: { id: string; title: string; project_id: string | null };
    /** IDs of the created or inserted cells. */
    cellIds: string[];
}

/** Decoded raster image buffer produced by the native host image decoder. */
export interface NativeDecodedImage {
    /** Image width in pixels. */
    width: number;
    /** Image height in pixels. */
    height: number;
    /** Number of interleaved color channels. */
    channels: 1 | 2 | 3 | 4;
    /** Underlying sample dtype (e.g. `'uint8'`, `'uint16'`, `'float32'`). */
    dtype: string;
    /** Raw pixel bytes. */
    data: Uint8Array | ArrayBuffer;
    /** Optional parsed EXIF metadata. */
    exif?: Record<string, unknown>;
    /** Detected source image format. */
    format?: string;
}

/** Options for `gravityDock.shell.run`. */
export interface ShellRunOptions {
    /** Executable path or shell command string. */
    program: string;
    /** Positional arguments passed to the executable. */
    args?: string[];
    /** Working directory override. */
    cwd?: string;
    /** Additional environment variables merged into the process environment. */
    env?: Record<string, string>;
    /** Optional text written to stdin. */
    stdin?: string;
    /** Whether to run through a shell, or an explicit shell binary path. */
    shell?: boolean | string;
    /** Owning node ID used to associate streaming output and abort requests. */
    nodeId?: string;
    /** Human-readable command label displayed in terminal previews. */
    displayCommand?: string;
}

/** Streaming stdout/stderr chunk emitted by `gravityDock.shell.onChunk`. */
export interface ShellChunkEvent {
    /** Unique identifier for the shell execution. */
    runId: string;
    /** Owning node ID, if provided in `ShellRunOptions`. */
    nodeId?: string;
    /** Output stream source. */
    stream: 'stdout' | 'stderr';
    /** Decoded chunk text. */
    text: string;
}

/** Final outcome returned by `gravityDock.shell.run`. */
export interface ShellRunResult {
    /** Captured stdout text. */
    stdout: string;
    /** Captured stderr text. */
    stderr: string;
    /** Unprocessed stdout text. */
    rawStdout: string;
    /** Unprocessed stderr text. */
    rawStderr: string;
    /** Process exit code, or `null` if terminated by signal. */
    exitCode: number | null;
    /** `true` when `exitCode === 0` and execution was not aborted. */
    success: boolean;
    /** Total execution duration in milliseconds. */
    durationMs: number;
    /** `true` if cancelled via `gravityDock.shell.abort`. */
    aborted?: boolean;
}

/**
 * Permission-gated bridge exposed at `window.gravityDock` inside a sandboxed
 * package `BrowserView` (`nodeIntegration: false`, `contextIsolation: true`, `sandbox: true`).
 *
 * Every privileged namespace enforces the corresponding permission declared in `manifest.json`.
 *
 * @example
 * ```ts
 * window.gravityDock.registerNodes([myNodeDefinition]);
 * window.gravityDock.onEvaluateNode(async ({ typeId, inputs, properties }) => {
 *   return impl.evaluate(inputs, properties);
 * });
 * ```
 */
export interface GravityDockAPI {
    /**
     * Registers node definitions provided by this package.
     * @permission none
     */
    registerNodes: (nodes: any[]) => void;

    /**
     * Registers custom previewer descriptors provided by this package.
     * @permission none
     */
    registerPreviewers: (previewers: any[]) => void;

    /**
     * Registers custom exporter descriptors provided by this package.
     * @permission none
     */
    registerExporters: (exporters: any[]) => void;

    /**
     * Registers grouped Space Theme token sections for City Block View.
     * @permission none
     */
    registerThemeSections: (sections: any[]) => void;

    /**
     * Triggers downstream execution from an event node.
     * @permission none
     */
    emitEvent: (nodeId: string) => void;

    /**
     * Reports progress updates for long-running node evaluations.
     * @permission none
     */
    progress?: (current: number, total: number, label?: string, detail?: string) => void;

    /**
     * Reports progress updates for a running node evaluation.
     * @permission none
     */
    reportProgress?: (nodeId: string, progress: number, statusText?: string) => void;

    /**
     * Subscribes to node abort requests from the evaluator engine.
     * @permission none
     */
    onAbortNode?: (callback: (nodeId: string) => void) => () => void;

    /**
     * Subscribes to deterministic handle-release notifications from the evaluator engine.
     * @permission none
     */
    onReleaseRefs?: (callback: (ids: string[]) => void) => () => void;

    /**
     * Registers a unified provider for resolving, serializing, releasing, and acting on `PackageRef` handles.
     * @permission none
     */
    registerRefProvider?: (provider: RefProvider) => void;

    /**
     * Subscribes to node evaluation requests dispatched from the Space runtime.
     * @permission none
     */
    onEvaluateNode: (callback: (args: { typeId: string, inputs: Record<string, any>, properties: Record<string, any> }) => Promise<any>) => void;

    /**
     * Local filesystem operations mediated by the main process.
     */
    fs: {
        /**
         * Reads a file from disk as text (or raw bytes when `encoding` is `null`).
         * @permission fs:read
         */
        readFile: (path: string, encoding?: string | null) => Promise<any>;

        /**
         * Reads a file from disk as raw bytes without UTF-8 decoding.
         * @permission fs:read
         */
        readFileBytes?: (path: string) => Promise<Uint8Array>;

        /**
         * Writes raw binary bytes to a file on disk.
         * @permission fs:write
         */
        writeFileBytes?: (path: string, bytes: Uint8Array) => Promise<void>;

        /**
         * Writes text or binary data to a file on disk.
         * @permission fs:write
         */
        writeFile: (path: string, data: any) => Promise<void>;

        /**
         * Lists entries inside a directory.
         * @permission fs:read
         */
        listDir: (path: string) => Promise<any[]>;

        /**
         * Returns filesystem metadata for a file or directory.
         * @permission fs:read
         */
        stat: (path: string) => Promise<any>;

        /**
         * Copies a file or directory from `src` to `dest`.
         * @permission fs:manage
         */
        copy: (src: string, dest: string) => Promise<void>;

        /**
         * Moves or renames a file or directory from `src` to `dest`.
         * @permission fs:manage
         */
        move: (src: string, dest: string) => Promise<void>;

        /**
         * Moves a file or directory to the system trash.
         * @permission fs:delete
         */
        trash: (path: string) => Promise<void>;

        /**
         * Creates a directory on disk.
         * @permission fs:write
         */
        mkdir: (path: string, options?: any) => Promise<void>;

        /**
         * Archives one or more paths into a zip file.
         * @permission fs:write
         */
        zip: (sourcePaths: string | string[], destPath: string, overwrite: boolean) => Promise<void>;

        /**
         * Extracts a zip archive to `destPath`.
         * @permission fs:write
         */
        unzip: (zipPath: string, destPath: string, overwrite: boolean) => Promise<void>;

        /**
         * Starts watching a file or directory and returns a `watchId`.
         * @permission fs:read
         */
        watch: (path: string, options?: any) => Promise<string>;

        /**
         * Stops an active filesystem watcher created by `fs.watch`.
         * @permission fs:read
         */
        unwatch: (watchId: string) => Promise<void>;

        /**
         * Subscribes to filesystem watcher events and returns an unsubscribe function.
         * @permission fs:read
         */
        onWatchEvent: (callback: (watchId: string, eventName: string, path: string) => void) => () => void;

        /**
         * Returns the current user's home directory path.
         * @permission fs:read
         */
        getHomeDir?: () => Promise<string>;

        /**
         * Returns a writable temporary directory, optionally scoped to `namespace`.
         * @permission fs:read
         */
        getTempDir?: (namespace?: string, replaceDir?: string) => Promise<string>;

        /**
         * Opens a native file/folder open dialog.
         * @permission none
         */
        showOpenDialog?: (options?: any) => Promise<{ canceled: boolean; filePaths: string[] }>;

        /**
         * Opens a native file save dialog.
         * @permission none
         */
        showSaveDialog?: (options?: any) => Promise<{ canceled: boolean; filePath?: string }>;
    };

    /**
     * Native OS file picker dialogs.
     * @permission none
     */
    dialog?: {
        /** Opens a native open dialog. */
        showOpenDialog: (options?: any) => Promise<{ canceled: boolean; filePaths: string[] }>;
        /** Opens a native save dialog. */
        showSaveDialog?: (options?: any) => Promise<{ canceled: boolean; filePath?: string }>;
    };

    /**
     * Network request namespace mediated by the host process.
     */
    net: {
        /**
         * Performs an HTTP(S) request and returns `{ status, statusText, headers, text }`.
         * @permission net:fetch
         */
        fetch: (url: string, options?: any) => Promise<any>;
    };

    /**
     * Access to Gravity Dock strict templates, records, and Free Notes.
     */
    query: {
        /**
         * Lists all strict templates available in the workspace.
         * @permission query | query:read
         */
        getTemplates: () => Promise<Array<{ id: string; name: string; alias?: string; schema_json: string }>>;

        /**
         * Fetches a single strict template by ID or alias.
         * @permission query | query:read
         */
        getTemplate: (idOrAlias: string) => Promise<{ id: string; name: string; alias?: string; schema_json: string } | null>;

        /**
         * Queries records matching a template ID or alias, optionally scoped to a project.
         * @permission query | query:read
         */
        getRecords: (templateIdOrAlias: string, projectId?: string | null) => Promise<any[]>;

        /**
         * Fetches a single strict record by ID.
         * @permission query | query:read
         */
        getRecord?: (id: string) => Promise<any | null>;

        /**
         * Fetches a single strict record by ID (explicit alias for `getRecord`).
         * @permission query | query:read
         */
        getRecordById?: (id: string) => Promise<any | null>;

        /**
         * Creates a new strict record for the given template.
         * @permission query | query:write
         */
        createRecord?: (templateIdOrAlias: string, projectId: string | null, record: any) => Promise<any>;

        /**
         * Reads a Free Note and its cells.
         * @permission query | query:read
         */
        getFreeNote?: (noteId: string) => Promise<FreeNoteData | null>;

        /**
         * Creates a new Free Note with optional initial cells.
         * @permission query | query:write
         */
        createFreeNote?: (input: CreateFreeNoteInput) => Promise<FreeNoteWriteResult>;

        /**
         * Inserts or appends cells into an existing Free Note.
         * @permission query | query:write
         */
        addFreeNoteCells?: (noteId: string, cells: FreeNoteCellInput[], options?: AppendFreeNoteCellsOptions) => Promise<FreeNoteWriteResult>;

        /**
         * Replaces or appends content in an existing Free Note cell.
         * @permission query | query:write
         */
        updateFreeNoteCell?: (input: UpdateFreeNoteCellInput) => Promise<{ cellId: string; noteId: string; kind: string }>;

        /**
         * Deletes a cell from a Free Note by ID or index.
         * @permission query | query:write
         */
        deleteFreeNoteCell?: (noteId: string, target: DeleteFreeNoteCellTarget) => Promise<{ deleted: boolean; cellId?: string }>;

        /**
         * Subscribes to create/update/delete events on a strict template and returns an unsubscribe function.
         * @permission query | query:read
         */
        watchTemplate: (templateIdOrAlias: string, callback: (event: { action: 'created' | 'updated' | 'deleted' | 'changed'; templateId: string; templateAlias?: string; recordId?: string }) => void) => () => void;
    };

    /**
     * Reads package-scoped user settings declared in `manifest.settings`.
     * @permission none
     */
    settings?: {
        /** Returns the stored value for a setting key declared by this package. */
        get: (key: string) => Promise<any>;
    };

    /**
     * Native host image decoding helpers.
     * @permission none (uses `fs:read` implicitly only when reading from a path)
     */
    image?: {
        /** Decodes image bytes or a file path into a normalized pixel buffer. */
        decodeNative: (payload: { bytes?: Uint8Array | ArrayBuffer; path?: string; extension?: string }) => Promise<NativeDecodedImage | null>;
    };

    /**
     * Document rendering helpers provided by Chromium in the main process.
     * @permission none (writes to `path` require `fs:write`)
     */
    document?: {
        /** Renders an HTML string to a PDF byte array (and optionally saves it to `path`). */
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

    /**
     * Subprocess execution namespace mediated by the host process.
     */
    shell?: {
        /**
         * Executes an external program or shell command.
         * @permission shell:exec
         */
        run: (options: ShellRunOptions) => Promise<ShellRunResult>;

        /**
         * Aborts a running shell command (optionally scoped to `nodeId`).
         * @permission shell:exec
         */
        abort: (nodeId?: string) => Promise<boolean>;

        /**
         * Subscribes to live stdout/stderr chunks and returns an unsubscribe function.
         * @permission shell:exec
         */
        onChunk: (callback: (event: ShellChunkEvent) => void) => () => void;
    };
}
