import type { NodeKind, NodeProps, SchemaNode } from "./types";
import { uid } from "./tree";

export const PALETTE_GROUPS = [
  "Layout",
  "Primitives",
  "Forms",
  "Overlays",
  "Navigation",
  "Data",
  "Feedback",
] as const;

export interface PaletteItem {
  key: string;
  group: (typeof PALETTE_GROUPS)[number];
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
  { key: "dialog", group: "Overlays", label: "Dialog", hint: "Modal with a trigger", icon: "Box" },
  { key: "alert-dialog", group: "Overlays", label: "Alert Dialog", hint: "Confirm an action", icon: "Bell" },
  { key: "sheet", group: "Overlays", label: "Sheet", hint: "Side panel", icon: "PanelLeft" },
  { key: "drawer", group: "Overlays", label: "Drawer", hint: "Panel from the edge", icon: "Inbox" },
  { key: "hover-card", group: "Overlays", label: "Hover Card", hint: "Preview on hover", icon: "Eye" },
  { key: "context-menu", group: "Overlays", label: "Context Menu", hint: "Right-click actions", icon: "MousePointer2" },
  { key: "command", group: "Overlays", label: "Command", hint: "Searchable command list", icon: "Search" },
  { key: "toast", group: "Overlays", label: "Toast", hint: "Brief status message", icon: "Bell" },
  { key: "accordion", group: "Layout", label: "Accordion", hint: "Stacked disclosures", icon: "ChevronDown" },
  { key: "collapsible", group: "Layout", label: "Collapsible", hint: "Show and hide content", icon: "ChevronUp" },
  { key: "scroll-area", group: "Layout", label: "Scroll Area", hint: "Overflow with a scrollbar", icon: "Layers" },
  { key: "aspect-ratio", group: "Layout", label: "Aspect Ratio", hint: "Fixed width to height", icon: "Square" },
  { key: "resizable", group: "Layout", label: "Resizable", hint: "Split panes", icon: "Columns3" },
  { key: "carousel", group: "Layout", label: "Carousel", hint: "Swipe through slides", icon: "Images" },
  { key: "sidebar", group: "Layout", label: "Sidebar", hint: "App navigation rail", icon: "PanelLeft" },
  { key: "direction", group: "Layout", label: "Direction", hint: "Left-to-right or right-to-left", icon: "ArrowRight" },
  { key: "alert", group: "Primitives", label: "Alert", hint: "Inline status message", icon: "Bell" },
  { key: "attachment", group: "Primitives", label: "Attachment", hint: "File chip", icon: "FolderOpen" },
  { key: "bubble", group: "Primitives", label: "Bubble", hint: "Chat bubble", icon: "Mail" },
  { key: "button-group", group: "Primitives", label: "Button Group", hint: "Joined actions", icon: "Grid2x2" },
  { key: "empty", group: "Primitives", label: "Empty", hint: "No-content state", icon: "Inbox" },
  { key: "item", group: "Primitives", label: "Item", hint: "List row", icon: "Rows3" },
  { key: "kbd", group: "Primitives", label: "Kbd", hint: "Keyboard shortcut", icon: "Type" },
  { key: "marker", group: "Primitives", label: "Marker", hint: "Section marker", icon: "Minus" },
  { key: "skeleton", group: "Primitives", label: "Skeleton", hint: "Loading placeholder", icon: "Square" },
  { key: "spinner", group: "Primitives", label: "Spinner", hint: "Loading indicator", icon: "Aperture" },
  { key: "code-block", group: "Primitives", label: "Code Block", hint: "Snippet with copy", icon: "FileImage" },
  { key: "checkbox", group: "Forms", label: "Checkbox", hint: "Check one option", icon: "Check" },
  { key: "radio-group", group: "Forms", label: "Radio Group", hint: "Choose one of several", icon: "Circle" },
  { key: "slider", group: "Forms", label: "Slider", hint: "Pick a value", icon: "SlidersHorizontal" },
  { key: "native-select", group: "Forms", label: "Native Select", hint: "Browser select", icon: "ChevronDown" },
  { key: "input-otp", group: "Forms", label: "Input OTP", hint: "One-time code", icon: "Type" },
  { key: "field", group: "Forms", label: "Field", hint: "Label, control, and hint", icon: "Type" },
  { key: "questionnaire", group: "Forms", label: "Questionnaire", hint: "Question with choices", icon: "Check" },
  { key: "menubar", group: "Navigation", label: "Menubar", hint: "Application menus", icon: "PanelLeft" },
  { key: "navigation-menu", group: "Navigation", label: "Navigation Menu", hint: "Site navigation", icon: "Compass" },
  { key: "pagination", group: "Navigation", label: "Pagination", hint: "Page through results", icon: "ArrowRight" },
  { key: "table", group: "Data", label: "Table", hint: "Rows and columns", icon: "Grid2x2" },
  { key: "chart", group: "Data", label: "Chart", hint: "Bar chart", icon: "SlidersHorizontal" },
  { key: "message", group: "Feedback", label: "Message", hint: "Chat message", icon: "Mail" },
  { key: "message-scroller", group: "Feedback", label: "Message Scroller", hint: "Scroll a thread", icon: "Mail" },
  { key: "trace", group: "Feedback", label: "Trace", hint: "Step-by-step status", icon: "Layers" },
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
    case "dialog":
      return [
        node("dialog", { title: "Dialog", label: "Open dialog", text: "Dialog content" }, [
          node("text", { text: "This dialog was added from the palette." }),
        ]),
      ];
    case "scroll-area":
      return [
        node("scroll-area", { width: "full" }, [
          node("text", { text: "Scroll to read more." }),
          node("text", { text: "A second line inside the scroll area." }),
          node("text", { text: "A third line keeps the list longer than the frame." }),
          node("text", { text: "A fourth line stays reachable with the scrollbar." }),
        ]),
      ];
    case "accordion":
      return [node("accordion", { text: "What is Stencil?, How do I export?" })];
    case "alert":
      return [node("alert", { title: "Heads up", text: "You can keep editing this alert." })];
    case "alert-dialog":
      return [node("alert-dialog", { label: "Delete item", title: "Delete this item?", text: "This cannot be undone." })];
    case "aspect-ratio":
      return [node("aspect-ratio", { text: "16:9 preview", value: 16 })];
    case "attachment":
      return [node("attachment", { title: "brief.pdf", text: "240 KB" })];
    case "bubble":
      return [node("bubble", { text: "Can you review this?" })];
    case "button-group":
      return [node("button-group", { text: "Day, Week, Month" })];
    case "carousel":
      return [node("carousel", { text: "Slide one, Slide two, Slide three" })];
    case "chart":
      return [node("chart", { label: "Weekly installs" })];
    case "checkbox":
      return [node("checkbox", { label: "Email me updates", checked: true })];
    case "code-block":
      return [node("code-block", { title: "example.ts", text: "export const ready = true;" })];
    case "collapsible":
      return [node("collapsible", { label: "Details", text: "Hidden until opened." })];
    case "command":
      return [node("command", { placeholder: "Search commands", text: "New file, Open, Save" })];
    case "context-menu":
      return [node("context-menu", { label: "Right-click here", text: "Copy, Paste, Delete" })];
    case "direction":
      return [node("direction", { text: "This line follows the reading direction." })];
    case "drawer":
      return [node("drawer", { label: "Open drawer", title: "Drawer", text: "Drawer content" })];
    case "empty":
      return [node("empty", { title: "No results", text: "Try a different search." })];
    case "field":
      return [node("field", { label: "Email", placeholder: "you@example.com", text: "We'll only use this to reply." })];
    case "hover-card":
      return [node("hover-card", { label: "Hover for details", title: "Stencil", text: "A component workbench." })];
    case "input-otp":
      return [node("input-otp", { label: "Code" })];
    case "item":
      return [node("item", { title: "Design review", text: "Tomorrow at 10:00" })];
    case "kbd":
      return [node("kbd", { text: "⌘K" })];
    case "marker":
      return [node("marker", { text: "Today" })];
    case "menubar":
      return [node("menubar", { text: "File, Edit, View" })];
    case "message":
      return [node("message", { title: "Ada", text: "The preview is ready." })];
    case "message-scroller":
      return [node("message-scroller", { text: "First note, Second note, Third note, Fourth note" })];
    case "native-select":
      return [node("native-select", { text: "Design, Code, Ship" })];
    case "navigation-menu":
      return [node("navigation-menu", { text: "Docs, Components, Templates" })];
    case "pagination":
      return [node("pagination", { value: 2 })];
    case "questionnaire":
      return [node("questionnaire", { title: "How should this ship?", text: "Preview, Production" })];
    case "radio-group":
      return [node("radio-group", { text: "Small, Medium, Large" })];
    case "resizable":
      return [node("resizable", { text: "Left pane, Right pane" })];
    case "sheet":
      return [node("sheet", { label: "Open sheet", title: "Sheet", text: "Sheet content" })];
    case "sidebar":
      return [node("sidebar", { text: "Inbox, Drafts, Sent" })];
    case "skeleton":
      return [node("skeleton", {})];
    case "slider":
      return [node("slider", { label: "Volume", value: 40 })];
    case "spinner":
      return [node("spinner", { label: "Loading" })];
    case "table":
      return [node("table", { text: "Name, Status" })];
    case "toast":
      return [node("toast", { label: "Show toast", title: "Saved", text: "Your changes are ready." })];
    case "trace":
      return [node("trace", { text: "Parsed schema, Rendered preview, Copied code" })];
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
