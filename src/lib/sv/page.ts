/** What a page of a module is made of. Pages are plain data so every dashboard shares one renderer. */
export type Tone = "plain" | "mint" | "lime" | "red" | "iris";
export type Level = "info" | "good" | "warn" | "critical";

/** title, detail, pill text, pill tone */
export type ListRow = [string, string, string?, Tone?];
/** name, role, children */
export type TreeNode = [string, string, TreeNode[]?];

/** A table cell: plain text, or a pill with its tone. */
export type Cell = string | [string, Tone];
/** name, detail, where the request is */
export type FlowStep = [string, string, "done" | "now" | "next"];

export type Block =
  | {
      t: "table";
      title: string;
      cols: string[];
      rows: Cell[][];
      note?: string | undefined;
      add?: string | undefined;
    }
  | { t: "flow"; title: string; steps: FlowStep[]; note?: string | undefined }
  | { t: "stats"; items: [string, string, string?][] }
  | {
      t: "list";
      title: string;
      rows: ListRow[];
      note?: string | undefined;
      add?: string | undefined;
      act?: string | undefined;
      acts?: string[] | undefined;
      mono?: boolean | undefined;
    }
  | { t: "switches"; title: string; note?: string | undefined; rows: [string, string, boolean][] }
  | { t: "board"; cols: [string, [string, string][]][] }
  | { t: "chat"; title: string; lines: [string, string][]; ask: string }
  | { t: "console"; title: string; lines: string[]; ask?: string | undefined }
  | { t: "meters"; title: string; rows: [string, number, string][] }
  | { t: "log"; title: string; rows: [string, string, string, Level][] }
  | { t: "calendar"; title: string; marks: [number, string][] }
  | { t: "bars"; title: string; note?: string | undefined; values: [string, number][] }
  | { t: "tree"; title: string; root: TreeNode }
  | { t: "fields"; title: string; rows: [string, string][] };

export type Page = { id: string; name: string; rows: Block[][] };

type ListOptions = { note?: string; add?: string; act?: string; acts?: string[]; mono?: boolean };

export const stats = (...items: [string, string, string?][]): Block => ({ t: "stats", items });
export const list = (title: string, rows: ListRow[], o: ListOptions = {}): Block => ({
  t: "list",
  title,
  rows,
  ...o,
});
export const switches = (title: string, rows: [string, string, boolean][], note?: string): Block => ({
  t: "switches",
  title,
  rows,
  note,
});
export const board = (...cols: [string, [string, string][]][]): Block => ({ t: "board", cols });
export const chat = (title: string, lines: [string, string][], ask: string): Block => ({
  t: "chat",
  title,
  lines,
  ask,
});
export const terminal = (title: string, lines: string[], ask?: string): Block => ({
  t: "console",
  title,
  lines,
  ask,
});
export const meters = (title: string, rows: [string, number, string][]): Block => ({
  t: "meters",
  title,
  rows,
});
export const log = (title: string, rows: [string, string, string, Level][]): Block => ({
  t: "log",
  title,
  rows,
});
export const calendar = (title: string, marks: [number, string][]): Block => ({
  t: "calendar",
  title,
  marks,
});
export const bars = (title: string, values: [string, number][], note?: string): Block => ({
  t: "bars",
  title,
  values,
  note,
});
export const tree = (title: string, root: TreeNode): Block => ({ t: "tree", title, root });
export const fields = (title: string, rows: [string, string][]): Block => ({
  t: "fields",
  title,
  rows,
});

export const table = (
  title: string,
  cols: string[],
  rows: Cell[][],
  o: { note?: string; add?: string } = {},
): Block => ({ t: "table", title, cols, rows, ...o });
export const flow = (title: string, steps: FlowStep[], note?: string): Block => ({
  t: "flow",
  title,
  steps,
  note,
});

/** A page: each argument is one row; pass an array to put blocks side by side. */
export const page = (id: string, name: string, ...rows: (Block | Block[])[]): Page => ({
  id,
  name,
  rows: rows.map((r) => (Array.isArray(r) ? r : [r])),
});
