export type TextAlign = 'left' | 'center' | 'right' | 'none';
export type CalloutKind = 'note' | 'tip' | 'important' | 'warning' | 'caution';
export type DiffMark = 'added' | 'removed' | 'modified' | 'unchanged';

export interface DocumentAsset {
    id: string;
    mimeType: string;
    data: string;
    width?: number;
    height?: number;
    alt?: string;
    filename?: string;
}

export interface DocumentWarning {
    codec: string;
    message: string;
    location?: string;
}

export interface DocumentMeta {
    title?: string;
    subtitle?: string;
    authors?: string[];
    date?: string;
    language?: string;
    keywords?: string[];
    frontmatter?: Record<string, unknown>;
    source?: { format: string; path?: string; pages?: number };
    warnings: DocumentWarning[];
    history: string[];
}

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

export interface TableCell {
    children: Block[];
    colspan?: number;
    rowspan?: number;
    diff?: DiffMark;
}

export interface TableRow {
    cells: TableCell[];
    diff?: DiffMark;
}

export interface ListItem {
    checked?: boolean;
    children: Block[];
    diff?: DiffMark;
}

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

export interface DiffSummary {
    baseTitle?: string;
    targetTitle?: string;
    addedBlocks: number;
    removedBlocks: number;
    modifiedBlocks: number;
    unchangedBlocks: number;
    similarity: number;
}

export interface GDDocument {
    __document: 1;
    meta: DocumentMeta;
    blocks: Block[];
    footnotes: Record<string, Block[]>;
    assets: Record<string, DocumentAsset>;
    bibliography?: Record<string, Record<string, unknown>>;
    diffSummary?: DiffSummary;
}

export interface DocumentRef {
    __documentRef: 1;
    id: string;
    epoch: string;
    title?: string;
    blockCount: number;
    wordCount: number;
    assetCount: number;
    isDiff?: boolean;
}
