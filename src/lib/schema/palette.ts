import type { NodeKind, NodeProps, SchemaNode } from "./types";
import { uid } from "./tree";

export interface PaletteItem {
  key: string;
  group: "Layout" | "Primitives";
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
