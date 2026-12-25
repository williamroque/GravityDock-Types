/** Horizontal alignment for table columns. */
export type TextAlign = 'left' | 'center' | 'right' | 'none';

/** Semantic callout style variant. */
export type CalloutKind = 'note' | 'tip' | 'important' | 'warning' | 'caution';

/** Change annotation attached to document diff nodes. */
export type DiffMark = 'added' | 'removed' | 'modified' | 'unchanged';

/** Embedded binary asset referenced by `assetId` inside a `GDDocument`. */
export interface DocumentAsset {
    /** Asset identifier unique within the document. */
    id: string;
    /** MIME content type (e.g. `'image/png'`). */
    mimeType: string;
    /** Base64-encoded payload. */
    data: string;
    /** Optional intrinsic width in pixels. */
    width?: number;
    /** Optional intrinsic height in pixels. */
    height?: number;
    /** Optional alternate text. */
    alt?: string;
    /** Optional original filename. */
    filename?: string;
}

/** Non-fatal codec diagnostic recorded during document import or export. */
export interface DocumentWarning {
    /** Codec name that emitted the warning. */
    codec: string;
    /** Human-readable warning message. */
    message: string;
    /** Optional source location hint. */
    location?: string;
}

/** Document-level metadata carried by a `GDDocument`. */
export interface DocumentMeta {
    /** Primary document title. */
    title?: string;
    /** Optional subtitle. */
    subtitle?: string;
    /** Author names. */
    authors?: string[];
    /** Publication or creation date string. */
    date?: string;
    /** BCP-47 language tag. */
    language?: string;
    /** Topic keywords. */
    keywords?: string[];
    /** Arbitrary parsed frontmatter key-value pairs. */
    frontmatter?: Record<string, unknown>;
    /** Original source file metadata. */
    source?: { format: string; path?: string; pages?: number };
    /** Non-fatal warnings raised while parsing/converting. */
    warnings: DocumentWarning[];
    /** Ordered transformation history log. */
    history: string[];
}

/** Inline AST node inside paragraphs, headings, captions, and list items. */
export type Inline =
    | { kind: 'text'; value: string; diff?: DiffMark }
    | { kind: 'strong'; children: Inline[] }
    | { kind: 'emphasis'; children: Inline[] }
    | { kind: 'strikethrough'; children: Inline[] }
    | { kind: 'underline'; children: Inline[] }
    | { kind: 'superscript'; children: Inline[] }
    | { kind: 'subscript'; children: Inline[] }
    | { kind: 'code'; value: string }
    | { kind: 'math'; value: string }
    | { kind: 'link'; url: string; title?: string; children: Inline[] }
    | { kind: 'image'; assetId?: string; url?: string; alt?: string; title?: string }
    | { kind: 'footnoteRef'; id: string }
    | { kind: 'citation'; keys: string[]; prefix?: string; suffix?: string }
    | { kind: 'hardBreak' }
    | { kind: 'raw'; format: string; value: string };

/** Single cell inside a `table` block. */
export interface TableCell {
    /** Cell body blocks. */
    children: Block[];
    /** Horizontal cell span. */
    colspan?: number;
    /** Vertical cell span. */
    rowspan?: number;
    /** Optional diff marker. */
    diff?: DiffMark;
}

/** Single row inside a `table` block. */
export interface TableRow {
    /** Ordered cells in this row. */
    cells: TableCell[];
    /** Optional diff marker. */
    diff?: DiffMark;
}

/** Single item inside a `list` block. */
export interface ListItem {
    /** Optional checkbox state for task lists. */
    checked?: boolean;
    /** Nested block content for this item. */
    children: Block[];
    /** Optional diff marker. */
    diff?: DiffMark;
}

/** Block-level AST node in a `GDDocument`. */
export type Block =
    | { kind: 'heading'; id?: string; level: 1 | 2 | 3 | 4 | 5 | 6; children: Inline[]; diff?: DiffMark }
    | { kind: 'paragraph'; children: Inline[]; diff?: DiffMark }
    | { kind: 'list'; ordered: boolean; start?: number; tight?: boolean; items: ListItem[]; diff?: DiffMark }
    | { kind: 'table'; caption?: Inline[]; alignments?: TextAlign[]; headers: TableRow[]; rows: TableRow[]; diff?: DiffMark }
    | { kind: 'code'; language?: string; filename?: string; value: string; diff?: DiffMark }
    | { kind: 'math'; value: string; label?: string; diff?: DiffMark }
    | { kind: 'blockquote'; children: Block[]; diff?: DiffMark }
    | { kind: 'callout'; calloutKind: CalloutKind; title?: string; children: Block[]; diff?: DiffMark }
    | { kind: 'figure'; assetId?: string; url?: string; alt?: string; caption?: Inline[]; width?: string; diff?: DiffMark }
    | { kind: 'definitionList'; items: Array<{ term: Inline[]; definitions: Block[][] }>; diff?: DiffMark }
    | { kind: 'thematicBreak' }
    | { kind: 'pageBreak' }
    | { kind: 'raw'; format: string; value: string; diff?: DiffMark };

/** Aggregate statistics summarizing a document comparison. */
export interface DiffSummary {
    /** Title of the baseline document. */
    baseTitle?: string;
    /** Title of the target document. */
    targetTitle?: string;
    /** Count of added blocks. */
    addedBlocks: number;
    /** Count of removed blocks. */
    removedBlocks: number;
    /** Count of modified blocks. */
    modifiedBlocks: number;
    /** Count of unchanged blocks. */
    unchangedBlocks: number;
    /** Normalized similarity score between `0` and `1`. */
    similarity: number;
}

/** Universal semantic document payload passed between Gravity Dock nodes (`core:document`). */
export interface GDDocument {
    /** Structural version marker. */
    __document: 1;
    /** Document metadata and provenance. */
    meta: DocumentMeta;
    /** Top-level ordered document blocks. */
    blocks: Block[];
    /** Footnote bodies keyed by footnote ID. */
    footnotes: Record<string, Block[]>;
    /** Embedded binary assets keyed by asset ID. */
    assets: Record<string, DocumentAsset>;
    /** Optional bibliography entries keyed by citation key. */
    bibliography?: Record<string, Record<string, unknown>>;
    /** Optional summary populated on document diff outputs. */
    diffSummary?: DiffSummary;
}

/** Lightweight handle referencing a host-cached `GDDocument`. */
export interface DocumentRef {
    /** Structural version marker. */
    __documentRef: 1;
    /** Cache identifier. */
    id: string;
    /** Cache epoch token used for invalidation. */
    epoch: string;
    /** Optional document title. */
    title?: string;
    /** Total block count. */
    blockCount: number;
    /** Approximate word count. */
    wordCount: number;
    /** Embedded asset count. */
    assetCount: number;
    /** Whether this reference represents a diff document. */
    isDiff?: boolean;
}
