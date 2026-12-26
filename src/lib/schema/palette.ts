import type { NodeKind, NodeProps, SchemaNode } from "./types";
import { uid } from "./tree";

export interface PaletteItem {
  key: string;
  group: "Layout" | "Primitives" | "Forms" | "Overlays";
  label: string;
  hint: string;
  icon: string;
}

function node(kind: NodeKind, props: NodeProps, children?: SchemaNode[]): SchemaNode {
  return { id: uid(), kind, props, children };
}

export const PALETTE: PaletteItem[] = [
  { key: "row", group: "Layout", label: "Row", hint: "Horizontal flex", icon: "Rows3" },
  { key: "column", group: "Layout", label: "Column", hint: "Vertical flex", icon: "Columns3" },
  { key: "grid", group: "Layout", label: "Grid", hint: "Even columns", icon: "Grid2x2" },
  { key: "card", group: "Layout", label: "Card", hint: "Surface with border", icon: "Square" },
  { key: "button", group: "Primitives", label: "Button", hint: "Action control", icon: "MousePointer2" },
  { key: "avatar", group: "Primitives", label: "Avatar / Preview", hint: "Image or fallback", icon: "CircleUser" },
  { key: "input", group: "Primitives", label: "Input", hint: "Text field", icon: "Type" },
  { key: "badge", group: "Primitives", label: "Badge", hint: "Metadata chip", icon: "BadgeCheck" },
  { key: "dialog-picker", group: "Primitives", label: "Dialog Picker", hint: "Searchable icon dialog", icon: "LayoutGrid" },
  { key: "file-trigger", group: "Primitives", label: "File Trigger", hint: "Hidden file input", icon: "Upload" },
  { key: "separator", group: "Primitives", label: "Separator", hint: "Hairline divider", icon: "Minus" },
  { key: "breadcrumb", group: "Layout", label: "Breadcrumb", hint: "Path of links", icon: "ArrowRight" },
  { key: "tabs", group: "Layout", label: "Tabs", hint: "Switch between panels", icon: "PanelLeft" },
  { key: "label", group: "Forms", label: "Label", hint: "Field caption", icon: "Type" },
  { key: "textarea", group: "Forms", label: "Textarea", hint: "Multi-line text", icon: "Type" },
  { key: "select", group: "Forms", label: "Select", hint: "Choose one option", icon: "ChevronDown" },
  { key: "combobox", group: "Forms", label: "Combobox", hint: "Search and choose", icon: "Search" },
  { key: "switch", group: "Forms", label: "Switch", hint: "On or off", icon: "SlidersHorizontal" },
  { key: "toggle", group: "Forms", label: "Toggle", hint: "Pressed state", icon: "Check" },
  { key: "toggle-group", group: "Forms", label: "Toggle Group", hint: "Exclusive choices", icon: "Grid2x2" },
  { key: "input-group", group: "Forms", label: "Input Group", hint: "Field with an addon", icon: "Inbox" },
  { key: "calendar", group: "Forms", label: "Calendar", hint: "Pick a date", icon: "Layers" },
  { key: "progress", group: "Forms", label: "Progress", hint: "Completion bar", icon: "SlidersHorizontal" },
  { key: "dropdown-menu", group: "Overlays", label: "Dropdown Menu", hint: "Actions in a menu", icon: "PanelLeft" },
  { key: "popover", group: "Overlays", label: "Popover", hint: "Floating panel", icon: "Box" },
  { key: "tooltip", group: "Overlays", label: "Tooltip", hint: "Hint on hover", icon: "Eye" },
];

export function createPaletteNodes(key: string): SchemaNode[] {
  switch (key) {
    case "row":
      return [node("row", { gap: 3, align: "center", wrap: true, width: "full" })];
    case "column":
      return [node("column", { gap: 3, width: "full" })];
    case "grid":
      return [node("grid", { columns: 2, gap: 3, width: "full" })];
    case "card":
      return [
        node("card", { width: "full" }, [node("column", { gap: 2, padding: 4, width: "full" }, [node("text", { role: "title", text: "Card title" })])]),
      ];
    case "button":
      return [node("button", { label: "Button", icon: "Plus", variant: "default", action: "customCallback", actionId: "click" })];
    case "avatar":
      return [node("avatar", { role: "preview", size: "lg", icon: "ImageIcon" })];
    case "input":
      return [node("input", { placeholder: "Type here", width: "full" })];
    case "badge":
      return [node("badge", { text: "Label", variant: "secondary" })];
    case "file-trigger":
      return [
        node("button", {
          label: "Upload New",
          icon: "Upload",
          variant: "default",
          action: "triggerFileUpload",
          actionId: "upload",
        }),
      ];
    case "separator":
      return [node("separator", { width: "full" })];
    case "breadcrumb":
      return [node("breadcrumb", { text: "Home, Library, Page" })];
    case "tabs":
      return [
        node("tabs", { text: "Preview, Code", width: "full" }, [
          node("text", { text: "Preview panel" }),
          node("text", { text: "Code panel" }),
        ]),
      ];
    case "label":
      return [node("label", { text: "Label" })];
    case "textarea":
      return [node("textarea", { placeholder: "Write a note", width: "full" })];
    case "select":
      return [node("select", { placeholder: "Choose", text: "Design, Code, Ship", width: "full" })];
    case "combobox":
      return [node("combobox", { placeholder: "Search", text: "Design, Code, Ship", width: "full" })];
    case "switch":
      return [node("switch", { label: "Enabled", checked: false })];
    case "toggle":
      return [node("toggle", { label: "Bold" })];
    case "toggle-group":
      return [node("toggle-group", { text: "Day, Week, Month" })];
    case "input-group":
      return [node("input-group", { label: "https://", placeholder: "example.com", width: "full" })];
    case "calendar":
      return [node("calendar", {})];
    case "progress":
      return [node("progress", { label: "Progress", value: 40, width: "full" })];
    case "dropdown-menu":
      return [
        node("dropdown-menu", { label: "Open menu", text: "Edit, Duplicate, Delete" }, [
          node("text", { text: "Menu details" }),
        ]),
      ];
    case "popover":
      return [node("popover", { label: "Open panel", title: "Details" }, [node("text", { text: "Popover content" })])];
    case "tooltip":
      return [node("tooltip", { label: "Hover me", text: "More information" })];
    case "dialog-picker":
      return [
        node("button", {
          label: "Select Existing",
          icon: "Images",
          variant: "outline",
          action: "openAssetDialog",
          actionId: "select",
        }),
        node("dialog", { title: "Select an existing icon" }, [
          node("column", { gap: 3, width: "full" }, [
            node("input", { role: "search", placeholder: "Search icons", width: "full" }),
            node("scroll-area", { width: "full" }, [node("asset-grid", { columns: 4, gap: 2 })]),
          ]),
        ]),
      ];
    default:
      return [];
  }
}
