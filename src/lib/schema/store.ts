import { create } from "zustand";
import { createPaletteNodes } from "./palette";
import { createBlankComponent, createTemplates, STARTER_IDS } from "./templates";
import {
  deleteNode,
  duplicateNode,
  findNode,
  insertNode,
  moveNode,
  relocateNode,
  normalizeNode,
  placeTarget,
  parentOf,
  patchNode,
  resolveSchema,
} from "./tree";
import { paletteKind, type ComponentSchema, type NodeKind, type NodeProps, type PropField, type SchemaNode } from "./types";

const STORAGE_KEY = "stencil.workbench.v1";

export type Viewport = "desktop" | "tablet" | "mobile";
export type Pane = "build" | "canvas" | "inspect";

const starters = createTemplates();

function containsKind(node: SchemaNode, kind: NodeKind): boolean {
  if (node.kind === kind) return true;
  return node.children?.some((child) => containsKind(child, kind)) ?? false;
}

interface WorkbenchState {
  components: ComponentSchema[];
  activeId: string;
  selectedNodeId: string | null;
  viewport: Viewport;
  previewTheme: "light" | "dark";
  wireframe: boolean;
  pane: Pane;
  hydrated: boolean;
  active: () => ComponentSchema;
  selectComponent: (id: string) => void;
  selectNode: (id: string | null) => void;
  setViewport: (viewport: Viewport) => void;
  setPreviewTheme: (theme: "light" | "dark") => void;
  setWireframe: (wireframe: boolean) => void;
  setPane: (pane: Pane) => void;
  rename: (name: string) => void;
  setDescription: (description: string) => void;
  setUseClient: (useClient: boolean) => void;
  patchSelected: (props: Partial<NodeProps>) => void;
  moveSelected: (direction: "up" | "down" | "nest" | "unnest") => void;
  relocateNode: (id: string, parentId: string, index?: number) => void;
  removeSelected: () => void;
  removeNode: (id: string) => void;
  duplicateSelected: () => void;
  insertPalette: (key: string, parentId?: string, index?: number) => void;
  updateProp: (index: number, field: PropField) => void;
  addProp: () => void;
  removeProp: (index: number) => void;
  resetStarter: () => void;
  newComponent: () => void;
  deleteComponent: () => void;
  replaceActive: (incoming: Partial<ComponentSchema>) => boolean;
  hydrate: () => void;
}

function commit(
  get: () => WorkbenchState,
  set: (partial: Partial<WorkbenchState>) => void,
  recipe: (schema: ComponentSchema) => ComponentSchema,
  selectedNodeId?: string | null,
) {
  const current = get().active();
  const next = resolveSchema(recipe(current));
  set({
    components: get().components.map((item) => (item.id === current.id ? next : item)),
    ...(selectedNodeId !== undefined ? { selectedNodeId } : {}),
  });
}

export const useWorkbench = create<WorkbenchState>((set, get) => ({
  components: starters,
  activeId: starters[0].id,
  selectedNodeId: "iu-root",
  viewport: "desktop",
  previewTheme: "light",
  wireframe: false,
  pane: "canvas",
  hydrated: false,
  active: () => get().components.find((item) => item.id === get().activeId) ?? get().components[0],
  selectComponent: (id) => {
    const schema = get().components.find((item) => item.id === id);
    if (!schema) return;
    set({ activeId: id, selectedNodeId: schema.rootNode.id, pane: "canvas" });
  },
  selectNode: (id) => set({ selectedNodeId: id }),
  setViewport: (viewport) => set({ viewport }),
  setPreviewTheme: (previewTheme) => set({ previewTheme }),
  setWireframe: (wireframe) => set({ wireframe }),
  setPane: (pane) => set({ pane }),
  rename: (name) => commit(get, set, (schema) => ({ ...schema, componentName: name || schema.componentName })),
  setDescription: (description) => commit(get, set, (schema) => ({ ...schema, description })),
  setUseClient: (useClient) => commit(get, set, (schema) => ({ ...schema, useClient })),
  patchSelected: (props) => {
    const id = get().selectedNodeId;
    if (!id) return;
    commit(get, set, (schema) => ({ ...schema, rootNode: patchNode(schema.rootNode, id, props) }));
  },
  moveSelected: (direction) => {
    const id = get().selectedNodeId;
    if (!id) return;
    commit(get, set, (schema) => ({ ...schema, rootNode: moveNode(schema.rootNode, id, direction) }));
  },
  relocateNode: (id, parentId, index) => {
    if (!id || !parentId) return;
    commit(
      get,
      set,
      (schema) => ({ ...schema, rootNode: relocateNode(schema.rootNode, id, parentId, index) }),
      id,
    );
  },
  removeSelected: () => {
    const id = get().selectedNodeId;
    if (!id) return;
    get().removeNode(id);
  },
  removeNode: (id) => {
    if (!id) return;
    const schema = get().active();
    if (schema.rootNode.id === id) return;
    if (!findNode(schema.rootNode, id)) return;
    const parent = parentOf(schema.rootNode, id);
    commit(
      get,
      set,
      (current) => ({ ...current, rootNode: deleteNode(current.rootNode, id) }),
      parent?.parentId ?? schema.rootNode.id,
    );
  },
  duplicateSelected: () => {
    const id = get().selectedNodeId;
    if (!id || id === get().active().rootNode.id) return;
    commit(get, set, (schema) => ({ ...schema, rootNode: duplicateNode(schema.rootNode, id) }));
  },
  insertPalette: (key, explicitParent, explicitIndex) => {
    const created = createPaletteNodes(key);
    if (!created.length) return;
    commit(get, set, (schema) => {
      const selectedId = get().selectedNodeId;
      const selected = selectedId ? findNode(schema.rootNode, selectedId) : null;
      const located = selectedId ? parentOf(schema.rootNode, selectedId) : null;
      const childKind = paletteKind(key) ?? created[0]?.kind ?? "text";
      const spot = selectedId ? placeTarget(schema.rootNode, selectedId, childKind) : { parentId: schema.rootNode.id };
      let target = explicitParent ?? spot.parentId;
      let index = explicitIndex ?? (explicitParent ? undefined : spot.index);
      // A second Column beside a column that already sits in a row joins that row.
      if (
        explicitParent == null &&
        explicitIndex == null &&
        key === "column" &&
        selected?.kind === "column" &&
        located
      ) {
        const parent = findNode(schema.rootNode, located.parentId);
        if (parent?.kind === "row") {
          target = parent.id;
          index = located.index + 1;
        }
      }
      let root = schema.rootNode;
      if (key === "dialog-picker") {
        const [button, dialog] = created;
        root = insertNode(root, target, button, index);
        if (dialog && !containsKind(schema.rootNode, "dialog")) root = insertNode(root, root.id, dialog);
        return { ...schema, rootNode: root };
      }
      for (const item of created) root = insertNode(root, target, item, index);
      return { ...schema, rootNode: root };
    }, created[0]?.id);
  },
  updateProp: (index, field) =>
    commit(get, set, (schema) => {
      const propsInterface = schema.propsInterface.map((item, itemIndex) => (itemIndex === index ? field : item));
      return { ...schema, propsInterface };
    }),
  addProp: () =>
    commit(get, set, (schema) => ({
      ...schema,
      propsInterface: [...schema.propsInterface, { name: `prop${schema.propsInterface.length + 1}`, tsType: "string", optional: true }],
    })),
  removeProp: (index) =>
    commit(get, set, (schema) => ({
      ...schema,
      propsInterface: schema.propsInterface.filter((_, itemIndex) => itemIndex !== index),
    })),
  resetStarter: () => {
    const current = get().active();
    if (!STARTER_IDS.includes(current.id as (typeof STARTER_IDS)[number])) return;
    const fresh = createTemplates().find((item) => item.id === current.id);
    if (!fresh) return;
    set({
      components: get().components.map((item) => (item.id === fresh.id ? fresh : item)),
      selectedNodeId: fresh.rootNode.id,
    });
  },
  newComponent: () => {
    const blank = createBlankComponent(get().components);
    set({
      components: [...get().components, blank],
      activeId: blank.id,
      selectedNodeId: blank.rootNode.id,
      pane: "canvas",
    });
  },
  deleteComponent: () => {
    const current = get().active();
    const remaining = get().components.filter((item) => item.id !== current.id);
    if (remaining.length === 0) {
      const blank = createBlankComponent([]);
      set({
        components: [blank],
        activeId: blank.id,
        selectedNodeId: blank.rootNode.id,
        pane: "canvas",
      });
      return;
    }
    const next = remaining[0];
    set({
      components: remaining,
      activeId: next.id,
      selectedNodeId: next.rootNode.id,
    });
  },
  replaceActive: (incoming) => {
    const root = normalizeNode(incoming.rootNode);
    if (!root) return false;
    const current = get().active();
    const next = resolveSchema({
      ...current,
      id: current.id,
      componentName: incoming.componentName || current.componentName,
      description: typeof incoming.description === "string" ? incoming.description : current.description,
      useClient: typeof incoming.useClient === "boolean" ? incoming.useClient : current.useClient,
      propsInterface:
        Array.isArray(incoming.propsInterface) && incoming.propsInterface.length
          ? incoming.propsInterface
          : current.propsInterface,
      stateBindings: [],
      rootNode: root,
    });
    set({
      components: get().components.map((item) => (item.id === current.id ? next : item)),
      selectedNodeId: next.rootNode.id,
    });
    return true;
  },
  hydrate: () => {
    if (get().hydrated) return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          components?: ComponentSchema[];
          activeId?: string;
          previewTheme?: "light" | "dark";
        };
        if (Array.isArray(parsed.components) && parsed.components.length > 0) {
          const components = parsed.components
            .map((item) => {
              const rootNode = normalizeNode(item.rootNode);
              if (!rootNode || typeof item.componentName !== "string" || typeof item.id !== "string") return null;
              return resolveSchema({ ...item, rootNode, stateBindings: item.stateBindings ?? [] });
            })
            .filter((item): item is ComponentSchema => Boolean(item));
          if (components.length) {
            const activeId = components.some((item) => item.id === parsed.activeId) ? parsed.activeId! : components[0].id;
            set({
              components,
              activeId,
              selectedNodeId: components.find((item) => item.id === activeId)?.rootNode.id ?? null,
              previewTheme: parsed.previewTheme === "dark" ? "dark" : "light",
              hydrated: true,
            });
            return;
          }
        }
      }
    } catch {
      /* keep starters */
    }
    set({ hydrated: true });
  },
}));

export function persistWorkbench(state: WorkbenchState) {
  if (!state.hydrated) return;
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      components: state.components,
      activeId: state.activeId,
      previewTheme: state.previewTheme,
    }),
  );
}

export function isStarter(id: string) {
  return STARTER_IDS.includes(id as (typeof STARTER_IDS)[number]);
}
