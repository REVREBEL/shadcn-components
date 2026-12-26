export type ActionBinding =
  | "none"
  | "triggerFileUpload"
  | "openAssetDialog"
  | "clearValue"
  | "customCallback";

export type DisableRule = "never" | "empty" | "filled";

export type NodeRole =
  | "none"
  | "preview"
  | "meta"
  | "filename"
  | "search"
  | "title"
  | "description";

export type NodeKind =
  | "row"
  | "column"
  | "grid"
  | "card"
  | "button"
  | "avatar"
  | "input"
  | "badge"
  | "dialog"
  | "separator"
  | "icon"
  | "text"
  | "scroll-area"
  | "asset-grid"
  | "label"
  | "textarea"
  | "select"
  | "combobox"
  | "switch"
  | "toggle"
  | "toggle-group"
  | "input-group"
  | "calendar"
  | "progress"
  | "breadcrumb"
  | "tabs"
  | "dropdown-menu"
  | "popover"
  | "tooltip"
  | "accordion"
  | "alert"
  | "alert-dialog"
  | "aspect-ratio"
  | "attachment"
  | "bubble"
  | "button-group"
  | "carousel"
  | "chart"
  | "checkbox"
  | "code-block"
  | "collapsible"
  | "command"
  | "context-menu"
  | "direction"
  | "drawer"
  | "empty"
  | "field"
  | "hover-card"
  | "input-otp"
  | "item"
  | "kbd"
  | "marker"
  | "menubar"
  | "message"
  | "message-scroller"
  | "native-select"
  | "navigation-menu"
  | "pagination"
  | "questionnaire"
  | "radio-group"
  | "resizable"
  | "sheet"
  | "sidebar"
  | "skeleton"
  | "slider"
  | "spinner"
  | "table"
  | "toast"
  | "trace";

export type Scale = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8;

export interface NodeProps {
  label?: string;
  text?: string;
  title?: string;
  placeholder?: string;
  variant?: "default" | "secondary" | "outline" | "ghost" | "destructive" | "link";
  size?: "sm" | "default" | "lg" | "icon" | "xl";
  icon?: string;
  action?: ActionBinding;
  actionId?: string;
  disableWhen?: DisableRule;
  hideWhen?: DisableRule;
  role?: NodeRole;
  bind?: string;
  gap?: Scale;
  align?: "start" | "center" | "end" | "stretch";
  justify?: "start" | "center" | "end" | "between";
  padding?: Scale;
  border?: boolean;
  rounded?: boolean;
  columns?: number;
  rows?: number;
  wrap?: boolean;
  width?: "auto" | "full";
  stackOnMobile?: boolean;
  checked?: boolean;
  value?: number;
  databaseNotation?: string;
  textAlign?: string;
  fontSize?: string;
  fontWeight?: string;
  fontFamily?: string;
  letterSpacing?: string;
  paddingTop?: string;
  paddingBottom?: string;
  paddingLeft?: string;
  paddingRight?: string;
  color?: string;
}

export interface SchemaNode {
  id: string;
  kind: NodeKind;
  props: NodeProps;
  children?: SchemaNode[];
}

export interface PropField {
  name: string;
  tsType: string;
  optional: boolean;
  doc?: string;
}

export interface StateBinding {
  name: string;
  kind: "value" | "fileRef" | "dialogOpen" | "query" | "meta";
  tsType: string;
}

export interface ComponentSchema {
  id: string;
  componentName: string;
  description: string;
  useClient: boolean;
  propsInterface: PropField[];
  stateBindings: StateBinding[];
  rootNode: SchemaNode;
}

export interface AssetItem {
  id: string;
  name: string;
  url: string;
}

export const NODE_KINDS: NodeKind[] = [
  "row",
  "column",
  "grid",
  "card",
  "button",
  "avatar",
  "input",
  "badge",
  "dialog",
  "separator",
  "icon",
  "text",
  "scroll-area",
  "asset-grid",
  "label",
  "textarea",
  "select",
  "combobox",
  "switch",
  "toggle",
  "toggle-group",
  "input-group",
  "calendar",
  "progress",
  "breadcrumb",
  "tabs",
  "dropdown-menu",
  "popover",
  "tooltip",
  "accordion",
  "alert",
  "alert-dialog",
  "aspect-ratio",
  "attachment",
  "bubble",
  "button-group",
  "carousel",
  "chart",
  "checkbox",
  "code-block",
  "collapsible",
  "command",
  "context-menu",
  "direction",
  "drawer",
  "empty",
  "field",
  "hover-card",
  "input-otp",
  "item",
  "kbd",
  "marker",
  "menubar",
  "message",
  "message-scroller",
  "native-select",
  "navigation-menu",
  "pagination",
  "questionnaire",
  "radio-group",
  "resizable",
  "sheet",
  "sidebar",
  "skeleton",
  "slider",
  "spinner",
  "table",
  "toast",
  "trace",
];

export const CONTAINER_KINDS = new Set<NodeKind>([
  "row",
  "column",
  "grid",
  "card",
  "dialog",
  "scroll-area",
  "tabs",
  "dropdown-menu",
  "popover",
  "tooltip",
  "accordion",
  "aspect-ratio",
  "carousel",
  "collapsible",
  "direction",
  "empty",
  "field",
  "message-scroller",
  "resizable",
  "sidebar",
  "table",
]);

export const REGISTERED_KINDS = new Set<NodeKind>([
  "accordion",
  "alert",
  "alert-dialog",
  "aspect-ratio",
  "attachment",
  "bubble",
  "button-group",
  "carousel",
  "chart",
  "checkbox",
  "code-block",
  "collapsible",
  "command",
  "context-menu",
  "direction",
  "drawer",
  "empty",
  "field",
  "hover-card",
  "input-otp",
  "item",
  "kbd",
  "marker",
  "menubar",
  "message",
  "message-scroller",
  "native-select",
  "navigation-menu",
  "pagination",
  "questionnaire",
  "radio-group",
  "resizable",
  "sheet",
  "sidebar",
  "skeleton",
  "slider",
  "spinner",
  "table",
  "toast",
  "trace",
]);

export function optionList(text: string | undefined, fallback: string[]) {
  const parts = (text ?? "")
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
  return parts.length ? parts : fallback;
}

export const SCALES: Scale[] = [0, 1, 2, 3, 4, 5, 6, 8];

export function isContainer(kind: NodeKind) {
  return CONTAINER_KINDS.has(kind);
}

export const INPUT_SLOT_KINDS = new Set<NodeKind>([
  "input",
  "textarea",
  "select",
  "combobox",
  "input-group",
  "native-select",
  "input-otp",
]);

export const TEXT_STYLE_KINDS = new Set<NodeKind>(["text", "label", "badge", "kbd", "marker"]);

export function isInputSlot(kind: NodeKind) {
  return INPUT_SLOT_KINDS.has(kind);
}

export function isTextStyleKind(kind: NodeKind) {
  return TEXT_STYLE_KINDS.has(kind);
}

export function canContain(parent: NodeKind, child: NodeKind) {
  if (CONTAINER_KINDS.has(parent)) return true;
  return INPUT_SLOT_KINDS.has(parent) && child === "label";
}

export function paletteKind(key: string): NodeKind | null {
  if (key === "dialog-picker" || key === "file-trigger") return "button";
  return NODE_KINDS.includes(key as NodeKind) ? (key as NodeKind) : null;
}
