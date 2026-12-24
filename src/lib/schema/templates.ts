import type { ComponentSchema, NodeKind, NodeProps, SchemaNode } from "./types";
import { resolveSchema, uid } from "./tree";

function node(id: string, kind: NodeKind, props: NodeProps, children?: SchemaNode[]): SchemaNode {
  return children ? { id, kind, props, children } : { id, kind, props };
}

export function createTemplates(): ComponentSchema[] {
  const templates: ComponentSchema[] = [
    {
      id: "icon-uploader",
      componentName: "IconUploader",
      description: "Preview an icon, upload a new file, or pick one from a library.",
      useClient: true,
      propsInterface: [
        { name: "value", tsType: "string | null", optional: true, doc: "Currently selected asset URL." },
        { name: "existingIcons", tsType: "AssetItem[]", optional: true, doc: "Library shown in the picker." },
        {
          name: "onChange",
          tsType: "(url: string | null, file?: File) => void",
          optional: true,
          doc: "Fires when the selection changes.",
        },
        { name: "className", tsType: "string", optional: true },
      ],
      stateBindings: [],
      rootNode: node("iu-root", "column", { gap: 4, padding: 5, border: true, rounded: true, width: "full" }, [
        node("iu-preview", "row", { gap: 4, align: "center", width: "full" }, [
          node("iu-avatar", "avatar", { role: "preview", size: "lg", icon: "ImageIcon" }),
          node("iu-copy", "column", { gap: 1, width: "full" }, [
            node("iu-filename", "text", { role: "filename", text: "No icon selected" }),
            node("iu-badge", "badge", { role: "meta", variant: "secondary", hideWhen: "empty" }),
          ]),
        ]),
        node("iu-actions", "row", { gap: 2, align: "center", wrap: true, stackOnMobile: true }, [
          node("iu-upload", "button", {
            label: "Upload New",
            icon: "Upload",
            variant: "default",
            action: "triggerFileUpload",
            actionId: "upload",
          }),
          node("iu-select", "button", {
            label: "Select Existing",
            icon: "Images",
            variant: "outline",
            action: "openAssetDialog",
            actionId: "select",
          }),
          node("iu-remove", "button", {
            label: "Remove",
            icon: "Trash2",
            variant: "ghost",
            action: "clearValue",
            actionId: "remove",
            disableWhen: "empty",
          }),
        ]),
        node("iu-dialog", "dialog", { title: "Select an existing icon" }, [
          node("iu-dialog-body", "column", { gap: 3, width: "full" }, [
            node("iu-search", "input", { role: "search", placeholder: "Search icons", width: "full" }),
            node("iu-scroll", "scroll-area", { width: "full" }, [
              node("iu-grid", "asset-grid", { columns: 4, gap: 2 }),
            ]),
          ]),
        ]),
      ]),
    },
    {
      id: "profile-header",
      componentName: "ProfileHeaderCard",
      description: "Identity header with avatar, role, and two actions.",
      useClient: true,
      propsInterface: [
        { name: "name", tsType: "string", optional: true },
        { name: "role", tsType: "string", optional: true },
        { name: "badge", tsType: "string", optional: true },
        { name: "onAction", tsType: "(actionId: string) => void", optional: true },
        { name: "className", tsType: "string", optional: true },
      ],
      stateBindings: [],
      rootNode: node("ph-root", "card", { width: "full" }, [
        node("ph-body", "column", { gap: 4, padding: 5, width: "full" }, [
          node("ph-row", "row", { gap: 4, align: "center", width: "full" }, [
            node("ph-avatar", "avatar", { size: "lg", icon: "CircleUser" }),
            node("ph-copy", "column", { gap: 1, width: "full" }, [
              node("ph-name", "text", { role: "title", text: "Avery Chen", bind: "name" }),
              node("ph-role", "text", { role: "description", text: "Product designer", bind: "role" }),
              node("ph-badge", "badge", { variant: "secondary", text: "Pro", bind: "badge" }),
            ]),
          ]),
          node("ph-sep", "separator", {}),
          node("ph-actions", "row", { gap: 2, wrap: true, stackOnMobile: true }, [
            node("ph-message", "button", {
              label: "Message",
              icon: "Mail",
              variant: "default",
              action: "customCallback",
              actionId: "message",
            }),
            node("ph-view", "button", {
              label: "View profile",
              icon: "ArrowRight",
              variant: "outline",
              action: "customCallback",
              actionId: "view-profile",
            }),
          ]),
        ]),
      ]),
    },
    {
      id: "empty-state",
      componentName: "EmptyStateAction",
      description: "Quiet empty state with a single primary action.",
      useClient: true,
      propsInterface: [
        { name: "title", tsType: "string", optional: true },
        { name: "description", tsType: "string", optional: true },
        { name: "onAction", tsType: "(actionId: string) => void", optional: true },
        { name: "className", tsType: "string", optional: true },
      ],
      stateBindings: [],
      rootNode: node(
        "es-root",
        "column",
        { gap: 3, padding: 8, align: "center", justify: "center", border: true, rounded: true, width: "full" },
        [
          node("es-icon", "icon", { icon: "Inbox", size: "xl" }),
          node("es-title", "text", { role: "title", text: "Nothing here yet", bind: "title" }),
          node("es-copy", "text", {
            role: "description",
            text: "Upload an icon or choose one from the library.",
            bind: "description",
          }),
          node("es-action", "button", {
            label: "Add icon",
            icon: "Plus",
            variant: "default",
            action: "customCallback",
            actionId: "add",
          }),
        ],
      ),
    },
  ];
  return templates.map(resolveSchema);
}

export function createBlankComponent(existing: ComponentSchema[]): ComponentSchema {
  const names = new Set(existing.map((item) => item.componentName));
  let name = "NewComponent";
  let index = 2;
  while (names.has(name)) {
    name = `NewComponent${index}`;
    index += 1;
  }
  return resolveSchema({
    id: uid("cmp"),
    componentName: name,
    description: "Blank composite. Insert layout and primitives from the palette.",
    useClient: true,
    propsInterface: [{ name: "className", tsType: "string", optional: true }],
    stateBindings: [],
    rootNode: node(uid("root"), "column", { gap: 3, padding: 5, border: true, rounded: true, width: "full" }, [
      node(uid(), "text", { role: "title", text: "New component" }),
      node(uid(), "text", { role: "description", text: "Insert primitives from the palette." }),
    ]),
  });
}

export const STARTER_IDS = ["icon-uploader", "profile-header", "empty-state"] as const;
