/** Definition of a customizable Space Theme token contributed by a package. */
export interface ThemeVariableDefinition {
    /** Token key (automatically prefixed with `<packageId>.` when registered). */
    key: string;
    /** Human-readable label shown in the Space Theme Editor. */
    label: string;
    /** Control type used to edit this token. */
    type: 'color' | 'number' | 'text' | 'select' | 'font';
    /** Section header grouping this token in the editor. */
    section: string;
    /** Default value applied when omitted from a Space Theme record. */
    defaultValue: string;
    /** Owning package ID. */
    packageId: string;
    /** Select choices when `type` is `'select'`. */
    options?: { label: string; value: string }[];
}

/** Grouped set of Space Theme tokens registered via `gravityDock.registerThemeSections`. */
export interface ThemeSection {
    /** Section title displayed in the Space Theme Editor. */
    name: string;
    /** Owning package ID. */
    packageId: string;
    /** Token definitions inside this section. */
    variables: ThemeVariableDefinition[];
}
