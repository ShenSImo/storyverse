export type Vars = Record<string, string | number | undefined>;
export type Entry = string | ((vars: Vars) => string);
export type Dictionary = Record<string, Entry>;
