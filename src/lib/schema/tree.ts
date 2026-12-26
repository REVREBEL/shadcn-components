import {
  canContain,
  CONTAINER_KINDS,
  NODE_KINDS,
  SCALES,
  type ComponentSchema,
  type NodeKind,
  type NodeProps,
  type PropField,
  type Scale,
  type SchemaNode,
  type StateBinding,
} from "./types";

export function uid(prefix = "n") {
  return `${prefix}_${Math.random().toString(36).slice(2, 8)}`;
}

export function toPascal(name: string) {
  const cleaned = name.replace(/[^A-Za-z0-9]/g, "");
  if (!cleaned) return "Component";
  const pascal = cleaned[0].toUpperCase() + cleaned.slice(1);
  if (!/^[A-Z][A-Za-z0-9]*$/.test(pascal)) return "Component";
  return pascal;
}

export function cloneNode(node: SchemaNode): SchemaNode {
  return {
    id: uid(),
    kind: node.kind,
    props: { ...node.props },
    children: node.children?.map(cloneNode),
  };
}

export function findNode(root: SchemaNode, id: string): SchemaNode | null {
  if (root.id === id) return root;
  for (const child of root.children ?? []) {
    const found = findNode(child, id);
    if (found) return found;
  }
  return null;
}

interface Located {
  node: SchemaNode;
  parent: SchemaNode | null;
  index: number;
}

function locate(root: SchemaNode, id: string, parent: SchemaNode | null = null): Located | null {
  if (root.id === id) {
    const index = parent?.children?.findIndex((child) => child.id === id) ?? 0;
    return { node: root, parent, index };
  }
  for (const child of root.children ?? []) {
    const found = locate(child, id, root);
    if (found) return found;
  }
  return null;
}

function replaceChildren(root: SchemaNode, parentId: string, children: SchemaNode[]): SchemaNode {
  if (root.id === parentId) return { ...root, children };
  return {
    ...root,
    children: root.children?.map((child) => replaceChildren(child, parentId, children)),
  };
}

export function patchNode(root: SchemaNode, id: string, patch: Partial<NodeProps>): SchemaNode {
  if (root.id === id) {
    const props = { ...root.props, ...patch };
    for (const key of Object.keys(patch) as (keyof NodeProps)[]) {
      if (patch[key] === undefined) delete props[key];
    }
    return { ...root, props };
  }
  return {
    ...root,
    children: root.children?.map((child) => patchNode(child, id, patch)),
  };
}

export function deleteNode(root: SchemaNode, id: string): SchemaNode {
  if (root.id === id) return root;
  return {
    ...root,
    children: root.children
      ?.filter((child) => child.id !== id)
      .map((child) => deleteNode(child, id)),
  };
}

export function insertNode(
  root: SchemaNode,
  parentId: string,
  node: SchemaNode,
  index?: number,
): SchemaNode {
  if (root.id === parentId) {
    const children = [...(root.children ?? [])];
    const at = index == null ? children.length : Math.max(0, Math.min(index, children.length));
    children.splice(at, 0, node);
    return { ...root, children };
  }
  return {
    ...root,
    children: root.children?.map((child) => insertNode(child, parentId, node, index)),
  };
}

export function parentOf(root: SchemaNode, id: string): { parentId: string; index: number } | null {
  const found = locate(root, id);
  if (!found?.parent) return null;
  return { parentId: found.parent.id, index: found.index };
}

export function duplicateNode(root: SchemaNode, id: string): SchemaNode {
  const found = locate(root, id);
  if (!found?.parent) return root;
  return insertNode(root, found.parent.id, cloneNode(found.node), found.index + 1);
}

function holds(node: SchemaNode, id: string): boolean {
  if (node.id === id) return true;
  return node.children?.some((child) => holds(child, id)) ?? false;
}

export function relocateNode(root: SchemaNode, id: string, parentId: string, index?: number): SchemaNode {
  if (id === root.id || id === parentId) return root;
  const moving = findNode(root, id);
  const parent = findNode(root, parentId);
  const from = parentOf(root, id);
  if (!moving || !parent || !from || !canContain(parent.kind, moving.kind) || holds(moving, parentId)) return root;
  let at = index;
  if (from.parentId === parentId && at != null && from.index < at) at -= 1;
  return insertNode(deleteNode(root, id), parentId, moving, at);
}

export function moveNode(root: SchemaNode, id: string, direction: "up" | "down" | "nest" | "unnest"): SchemaNode {
  const found = locate(root, id);
  if (!found?.parent) return root;
  const siblings = [...(found.parent.children ?? [])];

  if (direction === "up" || direction === "down") {
    const next = direction === "up" ? found.index - 1 : found.index + 1;
    if (next < 0 || next >= siblings.length) return root;
    const [item] = siblings.splice(found.index, 1);
    siblings.splice(next, 0, item);
    return replaceChildren(root, found.parent.id, siblings);
  }

  if (direction === "nest") {
    const previous = siblings[found.index - 1];
    if (!previous || !canContain(previous.kind, found.node.kind)) return root;
    const [item] = siblings.splice(found.index, 1);
    siblings[found.index - 1] = {
      ...previous,
      children: [...(previous.children ?? []), item],
    };
    return replaceChildren(root, found.parent.id, siblings);
  }

  const parentLoc = locate(root, found.parent.id);
  if (!parentLoc?.parent) return root;
  const [item] = siblings.splice(found.index, 1);
  const without = replaceChildren(root, found.parent.id, siblings);
  return insertNode(without, parentLoc.parent.id, item, parentLoc.index + 1);
}

export interface TreeFlags {
  upload: boolean;
  dialog: boolean;
  clear: boolean;
  search: boolean;
  assets: boolean;
  preview: boolean;
  meta: boolean;
  filename: boolean;
  callback: boolean;
  needsValue: boolean;
  icons: string[];
  primitives: string[];
}

const PRIMITIVE_ORDER = [
  "button",
  "avatar",
  "input",
  "badge",
  "dialog",
  "card",
  "scroll-area",
  "separator",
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

export function analyze(root: SchemaNode): TreeFlags {
  const icons = new Set<string>();
  const primitives = new Set<string>();
  let upload = false;
  let dialog = false;
  let clear = false;
  let search = false;
  let assets = false;
  let preview = false;
  let meta = false;
  let filename = false;
  let callback = false;
  let gated = false;

  const walk = (node: SchemaNode) => {
    if (node.props.icon) icons.add(node.props.icon);
    if (PRIMITIVE_ORDER.includes(node.kind)) primitives.add(node.kind);
    if (node.props.action === "triggerFileUpload") upload = true;
    if (node.props.action === "openAssetDialog") dialog = true;
    if (node.props.action === "clearValue") clear = true;
    if (node.props.action === "customCallback") callback = true;
    if (node.kind === "dialog") {
      const picker = (node: SchemaNode): boolean => {
        if (node.kind === "asset-grid" || node.props.role === "search") return true;
        return node.children?.some(picker) ?? false;
      };
      if (picker(node)) dialog = true;
    }
    if (node.kind === "asset-grid") assets = true;
    if (node.props.role === "search") search = true;
    if (node.props.role === "preview") preview = true;
    if (node.props.role === "meta") meta = true;
    if (node.props.role === "filename") filename = true;
    if (node.props.disableWhen === "empty" || node.props.disableWhen === "filled") gated = true;
    if (node.props.hideWhen === "empty" || node.props.hideWhen === "filled") gated = true;
    node.children?.forEach(walk);
  };
  walk(root);

  return {
    upload,
    dialog,
    clear,
    search,
    assets,
    preview,
    meta,
    filename,
    callback,
    needsValue: upload || clear || preview || meta || filename || gated,
    icons: [...icons].sort(),
    primitives: PRIMITIVE_ORDER.filter((name) => primitives.has(name)),
  };
}

export function deriveBindings(root: SchemaNode): StateBinding[] {
  const flags = analyze(root);
  const bindings: StateBinding[] = [];
  if (flags.needsValue) {
    bindings.push({ name: "value", kind: "value", tsType: "string | null" });
  }
  if (flags.upload) {
    bindings.push({ name: "fileRef", kind: "fileRef", tsType: "RefObject<HTMLInputElement | null>" });
  }
  if (flags.dialog) {
    bindings.push({ name: "dialogOpen", kind: "dialogOpen", tsType: "boolean" });
  }
  if (flags.search || flags.assets) {
    bindings.push({ name: "query", kind: "query", tsType: "string" });
  }
  if (flags.meta || flags.filename) {
    bindings.push({ name: "meta", kind: "meta", tsType: "string | null" });
  }
  return bindings;
}

function ensureProp(props: PropField[], field: PropField) {
  if (!props.some((item) => item.name === field.name)) props.push(field);
}

export function resolveSchema(input: ComponentSchema): ComponentSchema {
  const flags = analyze(input.rootNode);
  const props = input.propsInterface.filter((field) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(field.name));
  ensureProp(props, { name: "className", tsType: "string", optional: true });
  if (flags.needsValue) {
    ensureProp(props, {
      name: "value",
      tsType: "string | null",
      optional: true,
      doc: "Currently selected asset URL.",
    });
    ensureProp(props, {
      name: "onChange",
      tsType: "(url: string | null, file?: File) => void",
      optional: true,
      doc: "Fires when the selection changes.",
    });
  }
  if (flags.assets) {
    ensureProp(props, {
      name: "existingIcons",
      tsType: "AssetItem[]",
      optional: true,
      doc: "Library shown in the picker.",
    });
  }
  if (flags.callback) {
    ensureProp(props, {
      name: "onAction",
      tsType: "(actionId: string) => void",
      optional: true,
    });
  }
  return {
    ...input,
    componentName: toPascal(input.componentName),
    description: input.description.trim(),
    propsInterface: props,
    stateBindings: deriveBindings(input.rootNode),
  };
}

function asScale(value: unknown): Scale | undefined {
  const number = typeof value === "number" ? value : Number(value);
  return SCALES.includes(number as Scale) ? (number as Scale) : undefined;
}

const VARIANTS = new Set(["default", "secondary", "outline", "ghost", "destructive", "link"]);
const SIZES = new Set(["sm", "default", "lg", "icon", "xl"]);
const ACTIONS = new Set(["none", "triggerFileUpload", "openAssetDialog", "clearValue", "customCallback"]);
const RULES = new Set(["never", "empty", "filled"]);
const ROLES = new Set(["none", "preview", "meta", "filename", "search", "title", "description"]);
const ALIGNS = new Set(["start", "center", "end", "stretch"]);
const JUSTIFY = new Set(["start", "center", "end", "between"]);

function asEnum<T extends string>(value: unknown, allowed: Set<string>): T | undefined {
  return typeof value === "string" && allowed.has(value) ? (value as T) : undefined;
}

export function normalizeNode(value: unknown): SchemaNode | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as Partial<SchemaNode> & { props?: Record<string, unknown> };
  if (typeof raw.kind !== "string" || !NODE_KINDS.includes(raw.kind as NodeKind)) return null;
  const propsIn = raw.props ?? {};
  const props: NodeProps = {};
  if (typeof propsIn.label === "string") props.label = propsIn.label.slice(0, 80);
  if (typeof propsIn.text === "string") props.text = propsIn.text.slice(0, 240);
  if (typeof propsIn.title === "string") props.title = propsIn.title.slice(0, 120);
  if (typeof propsIn.placeholder === "string") props.placeholder = propsIn.placeholder.slice(0, 80);
  if (typeof propsIn.icon === "string") props.icon = propsIn.icon.replace(/[^A-Za-z0-9]/g, "").slice(0, 40);
  if (typeof propsIn.bind === "string" && /^[A-Za-z_][A-Za-z0-9_]*$/.test(propsIn.bind)) props.bind = propsIn.bind;
  if (typeof propsIn.actionId === "string") props.actionId = propsIn.actionId.slice(0, 40);
  const variant = asEnum<NonNullable<NodeProps["variant"]>>(propsIn.variant, VARIANTS);
  const size = asEnum<NonNullable<NodeProps["size"]>>(propsIn.size, SIZES);
  const action = asEnum<NonNullable<NodeProps["action"]>>(propsIn.action, ACTIONS);
  const disableWhen = asEnum<NonNullable<NodeProps["disableWhen"]>>(propsIn.disableWhen, RULES);
  const hideWhen = asEnum<NonNullable<NodeProps["hideWhen"]>>(propsIn.hideWhen, RULES);
  const role = asEnum<NonNullable<NodeProps["role"]>>(propsIn.role, ROLES);
  const align = asEnum<NonNullable<NodeProps["align"]>>(propsIn.align, ALIGNS);
  const justify = asEnum<NonNullable<NodeProps["justify"]>>(propsIn.justify, JUSTIFY);
  if (variant) props.variant = variant;
  if (size) props.size = size;
  if (action) props.action = action;
  if (disableWhen) props.disableWhen = disableWhen;
  if (hideWhen) props.hideWhen = hideWhen;
  if (role) props.role = role;
  if (align) props.align = align;
  if (justify) props.justify = justify;
  const gap = asScale(propsIn.gap);
  const padding = asScale(propsIn.padding);
  if (gap != null) props.gap = gap;
  if (padding != null) props.padding = padding;
  if (propsIn.border === true) props.border = true;
  if (propsIn.rounded === true) props.rounded = true;
  if (propsIn.wrap === true) props.wrap = true;
  if (propsIn.stackOnMobile === true) props.stackOnMobile = true;
  if (propsIn.width === "full" || propsIn.width === "auto") props.width = propsIn.width;
  if (typeof propsIn.columns === "number") props.columns = Math.max(1, Math.min(6, Math.round(propsIn.columns)));
  if (typeof propsIn.rows === "number") props.rows = Math.max(1, Math.min(6, Math.round(propsIn.rows)));
  if (typeof propsIn.databaseNotation === "string" && propsIn.databaseNotation.trim()) {
    props.databaseNotation = propsIn.databaseNotation.trim().slice(0, 240);
  }
  for (const key of TEXT_STYLE_KEYS) {
    const style = asStyleValue(propsIn[key]);
    if (style) props[key] = style;
  }
  if (propsIn.checked === true) props.checked = true;
  if (typeof propsIn.value === "number" && Number.isFinite(propsIn.value)) {
    props.value = Math.max(0, Math.min(100, Math.round(propsIn.value)));
  }
  const children = Array.isArray(raw.children)
    ? raw.children.map(normalizeNode).filter((child): child is SchemaNode => Boolean(child))
    : undefined;
  return {
    id: typeof raw.id === "string" && raw.id ? raw.id.slice(0, 40) : uid(),
    kind: raw.kind as NodeKind,
    props,
    children: children && children.length > 0 ? children : undefined,
  };
}

export function nodeLabel(node: SchemaNode) {
  return node.props.label || node.props.text || node.props.title || node.props.placeholder || node.kind;
}

const TEXT_STYLE_KEYS = [
  "textAlign",
  "fontSize",
  "fontWeight",
  "fontFamily",
  "letterSpacing",
  "paddingTop",
  "paddingBottom",
  "paddingLeft",
  "paddingRight",
  "color",
] as const;

function asStyleValue(value: unknown) {
  if (typeof value !== "string") return undefined;
  const cleaned = value.replace(/[<>{};]/g, "").trim().slice(0, 80);
  return cleaned || undefined;
}

export function placeTarget(root: SchemaNode, targetId: string, childKind: NodeKind): { parentId: string; index?: number } {
  const target = findNode(root, targetId);
  if (target && canContain(target.kind, childKind)) return { parentId: target.id };
  let current = targetId;
  while (current) {
    const parent = parentOf(root, current);
    if (!parent) return { parentId: root.id };
    const parentNode = findNode(root, parent.parentId);
    if (parentNode && canContain(parentNode.kind, childKind)) {
      return { parentId: parent.parentId, index: parent.index + 1 };
    }
    current = parent.parentId;
  }
  return { parentId: root.id };
}
