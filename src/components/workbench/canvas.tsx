import { useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import {
  IconDeviceDesktop,
  IconDeviceMobile,
  IconDeviceTablet,
  IconMoon,
  IconSun,
  IconTrash,
  type TablerIcon,
} from "@tabler/icons-react";
import { toast } from "sonner";
import { HighlightedCode } from "@/components/workbench/highlight";
import { SchemaRenderer, type Runtime } from "@/components/workbench/renderer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SAMPLE_ASSETS } from "@/lib/schema/sample-assets";
import { dependencyCommand, serializeToTsx } from "@/lib/schema/serialize";
import { useWorkbench, type Viewport } from "@/lib/schema/store";
import { beginNodeDrag, draggedNodeId, isNodeDrag } from "@/components/workbench/node-drag";
import { findNode, nodeLabel, parentOf, placeTarget } from "@/lib/schema/tree";
import { isContainer, isInputSlot, paletteKind, type AssetItem } from "@/lib/schema/types";
import { cn } from "@/lib/utils";

const VIEWPORTS: { id: Viewport; label: string; icon: TablerIcon }[] = [
  { id: "desktop", label: "Desktop", icon: IconDeviceDesktop },
  { id: "tablet", label: "Tablet", icon: IconDeviceTablet },
  { id: "mobile", label: "Mobile", icon: IconDeviceMobile },
];

export function useComponentSource() {
  const schema = useWorkbench((state) => state.active());
  return useMemo(() => serializeToTsx(schema), [schema]);
}

export function Canvas() {
  const schema = useWorkbench((state) => state.active());
  const viewport = useWorkbench((state) => state.viewport);
  const setViewport = useWorkbench((state) => state.setViewport);
  const previewTheme = useWorkbench((state) => state.previewTheme);
  const setPreviewTheme = useWorkbench((state) => state.setPreviewTheme);
  const wireframe = useWorkbench((state) => state.wireframe);
  const setWireframe = useWorkbench((state) => state.setWireframe);
  const selectedId = useWorkbench((state) => state.selectedNodeId);
  const selectNode = useWorkbench((state) => state.selectNode);
  const removeNode = useWorkbench((state) => state.removeNode);
  const insertPalette = useWorkbench((state) => state.insertPalette);
  const relocateNode = useWorkbench((state) => state.relocateNode);
  const previewRef = useRef<HTMLDivElement>(null);
  const rename = useWorkbench((state) => state.rename);
  const setUseClient = useWorkbench((state) => state.setUseClient);
  const code = useComponentSource();
  const fileRef = useRef<HTMLInputElement>(null);
  const objectUrl = useRef<string | null>(null);
  const [value, setValue] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [meta, setMeta] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [events, setEvents] = useState<{ id: string; message: string }[]>([]);
  const [propValues, setPropValues] = useState<Record<string, string>>({});

  useEffect(() => {
    setValue(null);
    setFileName(null);
    setMeta(null);
    setDialogOpen(false);
    setQuery("");
    setEvents([]);
    setPropValues({});
    if (objectUrl.current) {
      URL.revokeObjectURL(objectUrl.current);
      objectUrl.current = null;
    }
  }, [schema.id]);

  useEffect(() => {
    const root = previewRef.current;
    if (!root) return;
    const mark = () => {
      root.querySelectorAll<HTMLElement>("[data-node-id]").forEach((element) => {
        const id = element.getAttribute("data-node-id");
        element.draggable = Boolean(id && id !== schema.rootNode.id);
      });
    };
    const onDragStart = (event: DragEvent) => {
      const host = (event.target as HTMLElement | null)?.closest("[data-node-id]");
      const id = host?.getAttribute("data-node-id");
      if (!id || id === schema.rootNode.id) {
        event.preventDefault();
        return;
      }
      beginNodeDrag(event, id);
      selectNode(id);
    };
    mark();
    const observer = new MutationObserver(mark);
    observer.observe(root, { childList: true, subtree: true });
    root.addEventListener("dragstart", onDragStart);
    return () => {
      observer.disconnect();
      root.removeEventListener("dragstart", onDragStart);
    };
  }, [schema.rootNode, selectNode]);

  function log(message: string) {
    setEvents((current) => [{ id: `${Date.now()}`, message }, ...current].slice(0, 6));
  }

  function revoke() {
    if (!objectUrl.current) return;
    URL.revokeObjectURL(objectUrl.current);
    objectUrl.current = null;
  }

  function measure(url: string, name: string) {
    setFileName(name);
    const image = new Image();
    image.onload = () => setMeta(`${image.naturalWidth}×${image.naturalHeight}`);
    image.src = url;
  }

  function commit(next: string | null, file?: File) {
    setValue(next);
    log(file ? `onChange(url, ${file.name})` : `onChange(${next ? "url" : "null"})`);
  }

  function onFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    revoke();
    const url = URL.createObjectURL(file);
    objectUrl.current = url;
    measure(url, file.name);
    commit(url, file);
  }

  function onPick(asset: AssetItem) {
    revoke();
    measure(asset.url, asset.name);
    commit(asset.url);
    setDialogOpen(false);
    log(`picked ${asset.name}`);
  }

  function onClear() {
    revoke();
    setFileName(null);
    setMeta(null);
    commit(null);
  }

  const runtime: Runtime = {
    active: value,
    fileName,
    meta,
    dialogOpen,
    setDialogOpen,
    query,
    setQuery,
    propValues,
    wireframe,
    selectedId,
    onSelect: selectNode,
    onUpload: () => fileRef.current?.click(),
    onClear,
    onPick,
    onAction: (actionId) => log(`onAction("${actionId}")`),
    assets: SAMPLE_ASSETS,
  };

  const stringProps = schema.propsInterface.filter(
    (field) => field.tsType === "string" && field.name !== "className",
  );
  const selectedNode = selectedId ? findNode(schema.rootNode, selectedId) : null;
  const selectedParentId = selectedNode ? parentOf(schema.rootNode, selectedNode.id)?.parentId : undefined;
  const selectedParent = selectedParentId ? findNode(schema.rootNode, selectedParentId) : null;
  const columnInRow = selectedNode?.kind === "column" && selectedParent?.kind === "row";
  const canDeleteSelected = Boolean(selectedNode && selectedNode.id !== schema.rootNode.id);
  const canvasEmpty = !schema.rootNode.children?.length;

  return (
    <Tabs defaultValue="preview" className="min-h-0 flex-1">
      <div className="flex flex-wrap items-center gap-2 border-b border-border px-3 py-2">
        <Input
          aria-label="Component name"
          value={schema.componentName}
          onChange={(event) => rename(event.target.value)}
          className="h-11 max-w-56 font-medium"
        />
        <div className="flex rounded-lg bg-muted p-1">
          {VIEWPORTS.map((item) => (
            <Button
              key={item.id}
              size="sm"
              variant={viewport === item.id ? "secondary" : "ghost"}
              aria-label={item.label}
              onClick={() => setViewport(item.id)}
            >
              <item.icon />
              <span className="hidden md:inline">{item.label}</span>
            </Button>
          ))}
        </div>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setPreviewTheme(previewTheme === "dark" ? "light" : "dark")}
          aria-label="Toggle preview theme"
        >
          {previewTheme === "dark" ? <IconSun /> : <IconMoon />}
          {previewTheme === "dark" ? "Light" : "Dark"}
        </Button>
        <label className="ml-auto flex items-center gap-2 text-sm text-muted-foreground">
          Boundaries
          <Switch checked={wireframe} onCheckedChange={setWireframe} aria-label="Wireframe boundaries" />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-2 px-3 pt-2">
        <TabsList>
          <TabsTrigger value="preview">Live preview</TabsTrigger>
          <TabsTrigger value="code" data-testid="code-tab">
            TSX
          </TabsTrigger>
        </TabsList>
        {canDeleteSelected && selectedNode ? (
          <Button
            size="lg"
            variant="outline"
            className="ml-auto"
            onClick={() => removeNode(selectedNode.id)}
            aria-label={`Delete ${nodeLabel(selectedNode)}`}
          >
            <IconTrash />
            Delete
          </Button>
        ) : null}
      </div>
      <TabsContent value="preview" className="flex min-h-0 flex-1 flex-col">
        <div className={cn("min-h-0 flex-1 overflow-auto p-4 draft-surface", previewTheme === "dark" && "dark")}>
          <div
            ref={previewRef}
            className={cn(
              "mx-auto bg-background text-foreground",
              viewport === "mobile" && "w-full max-w-frame-sm",
              viewport === "tablet" && "w-full max-w-frame-md",
              viewport === "desktop" && "w-full",
            )}
            onDragOver={(event) => {
              event.preventDefault();
              event.dataTransfer.dropEffect = isNodeDrag(event.dataTransfer) ? "move" : "copy";
            }}
            onDrop={(event) => {
              event.preventDefault();
              const host = (event.target as HTMLElement).closest("[data-node-id]");
              const nodeId = host?.getAttribute("data-node-id") ?? schema.rootNode.id;
              const node = findNode(schema.rootNode, nodeId) ?? schema.rootNode;
              const moved = draggedNodeId(event.dataTransfer);
              if (moved) {
                if (moved === node.id) return;
                const moving = findNode(schema.rootNode, moved);
                if (!moving) return;
                const spot = placeTarget(schema.rootNode, node.id, moving.kind);
                relocateNode(moved, spot.parentId, spot.index);
                return;
              }
              const key = event.dataTransfer.getData("text/plain");
              if (!key) return;
              const spot = placeTarget(schema.rootNode, node.id, paletteKind(key) ?? "text");
              insertPalette(key, spot.parentId, spot.index);
              selectNode(node.id);
            }}
          >
            <input
              ref={fileRef}
              type="file"
              accept="image/*,.svg"
              className="sr-only"
              onChange={onFile}
              tabIndex={-1}
              data-testid="file-input"
            />
            <SchemaRenderer node={schema.rootNode} runtime={runtime} isRoot />
            {selectedNode && isContainer(selectedNode.kind) ? (
              <p className="mt-3 text-xs text-muted-foreground text-pretty">
                Adding inside {selectedNode.kind}.
                {columnInRow
                  ? " Another Column is added beside it in the row. Other items go inside this column."
                  : " Select the parent in the outline to place something beside it."}
              </p>
            ) : null}
            {selectedNode && isInputSlot(selectedNode.kind) ? (
              <p className="mt-3 text-xs text-muted-foreground text-pretty">
                Drop a label on this input, or click Label, to fill its label slot.
              </p>
            ) : null}
            {canvasEmpty ? (
              <p className="mt-3 text-sm text-muted-foreground text-pretty">
                Nothing placed yet. Add a layout or primitive from the palette.
              </p>
            ) : (
              <p className="mt-3 text-xs text-muted-foreground text-pretty">
                Drag a placed component onto another spot to move it. Drop it on a row, column, or card to put it inside. Drop a label on an input to caption it.
              </p>
            )}
          </div>
        </div>
        <div className="max-h-48 overflow-auto border-t border-border bg-card px-4 py-3">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Test props</p>
          <div className="mt-2 flex flex-wrap gap-3">
            <p className="text-sm">
              value <span className="font-mono text-xs text-muted-foreground">{value ? "set" : "empty"}</span>
            </p>
            {fileName ? <p className="text-sm">{fileName}</p> : null}
            {meta ? <p className="text-sm tabular-nums">{meta}</p> : null}
            {stringProps.map((field) => (
              <Input
                key={field.name}
                aria-label={field.name}
                placeholder={field.name}
                value={propValues[field.name] ?? ""}
                onChange={(event) => setPropValues((current) => ({ ...current, [field.name]: event.target.value }))}
                className="h-11 max-w-48"
              />
            ))}
          </div>
          <ul className="mt-2 space-y-1 font-mono text-xs text-muted-foreground">
            {events.length === 0 ? <li>Callbacks appear here.</li> : null}
            {events.map((event) => (
              <li key={event.id}>{event.message}</li>
            ))}
          </ul>
        </div>
      </TabsContent>
      <TabsContent value="code" className="min-h-0 flex-1 overflow-auto bg-card">
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2">
          <label className="flex items-center gap-2 text-sm">
            <Switch checked={schema.useClient} onCheckedChange={setUseClient} aria-label="Use client directive" />
            "use client"
          </label>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              void navigator.clipboard.writeText(code);
              toast.success(`Copied ${schema.componentName}.tsx`);
            }}
          >
            Copy
          </Button>
        </div>
        <div className="overflow-auto p-4">
          <HighlightedCode code={code} />
        </div>
        <p className="px-4 pb-4 text-xs text-muted-foreground">
          Generated from the schema, not the DOM. Install: {dependencyCommand(schema).shadcn}
        </p>
      </TabsContent>
    </Tabs>
  );
}
