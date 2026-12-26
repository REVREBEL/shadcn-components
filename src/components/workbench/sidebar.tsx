import {
  IconChevronDown,
  IconChevronUp,
  IconChevronsLeft,
  IconChevronsRight,
  IconCopyPlus,
  IconPlus,
  IconTrash,
} from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { IconByName } from "@/lib/icons";
import { PALETTE, PALETTE_GROUPS } from "@/lib/schema/palette";
import { isStarter, useWorkbench } from "@/lib/schema/store";
import { findNode, nodeLabel, placeTarget } from "@/lib/schema/tree";
import { beginNodeDrag, draggedNodeId, isNodeDrag } from "@/components/workbench/node-drag";
import { paletteKind, type SchemaNode } from "@/lib/schema/types";
import { cn } from "@/lib/utils";
import { useState } from "react";

function TreeRows({ node, depth, parentId, index }: { node: SchemaNode; depth: number; parentId?: string; index?: number }) {
  const selectedId = useWorkbench((state) => state.selectedNodeId);
  const selectNode = useWorkbench((state) => state.selectNode);
  const moveSelected = useWorkbench((state) => state.moveSelected);
  const duplicateSelected = useWorkbench((state) => state.duplicateSelected);
  const removeNode = useWorkbench((state) => state.removeNode);
  const insertPalette = useWorkbench((state) => state.insertPalette);
  const relocateNode = useWorkbench((state) => state.relocateNode);
  const selected = selectedId === node.id;
  const rootId = useWorkbench((state) => state.active().rootNode.id);

  return (
    <div className="min-w-0">
      <div
        className={cn("min-w-0 rounded-md", selected && "bg-card shadow-lift")}
        onDragOver={(event) => {
          event.preventDefault();
          event.dataTransfer.dropEffect = isNodeDrag(event.dataTransfer) ? "move" : "copy";
        }}
        onDrop={(event) => {
          event.preventDefault();
          event.stopPropagation();
          const moved = draggedNodeId(event.dataTransfer);
          const root = useWorkbench.getState().active().rootNode;
          if (moved) {
            if (moved === node.id) return;
            const moving = findNode(root, moved);
            if (!moving) return;
            const spot = placeTarget(root, node.id, moving.kind);
            relocateNode(moved, spot.parentId, spot.index);
            return;
          }
          const key = event.dataTransfer.getData("text/plain");
          if (!key) return;
          const spot = placeTarget(root, node.id, paletteKind(key) ?? "text");
          insertPalette(key, spot.parentId, spot.index);
          selectNode(node.id);
        }}
      >
        <div className="flex min-w-0 items-center gap-1">
          <button
            type="button"
            draggable={node.id !== rootId}
            onDragStart={(event) => {
              if (node.id === rootId) return;
              beginNodeDrag(event, node.id);
              selectNode(node.id);
            }}
            onClick={() => selectNode(node.id)}
            className="flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-md px-2 text-left text-sm"
            style={{ paddingLeft: `${depth + 0.5}rem` }}
          >
            <span className="w-16 shrink-0 truncate text-xs tracking-wide text-muted-foreground uppercase">{node.kind}</span>
            <span className="truncate">{nodeLabel(node)}</span>
          </button>
          {node.id === rootId ? null : (
            <Button
              size="icon"
              variant="ghost"
              className="shrink-0"
              aria-label={`Delete ${nodeLabel(node)}`}
              onClick={(event) => {
                event.stopPropagation();
                removeNode(node.id);
              }}
            >
              <IconTrash />
            </Button>
          )}
        </div>
        {selected ? (
          <div className="flex flex-wrap gap-1 px-2 pb-2">
            <Button size="icon" variant="ghost" aria-label="Move up" onClick={() => moveSelected("up")}>
              <IconChevronUp />
            </Button>
            <Button size="icon" variant="ghost" aria-label="Move down" onClick={() => moveSelected("down")}>
              <IconChevronDown />
            </Button>
            <Button size="icon" variant="ghost" aria-label="Nest into previous" onClick={() => moveSelected("nest")}>
              <IconChevronsRight />
            </Button>
            <Button size="icon" variant="ghost" aria-label="Unnest" onClick={() => moveSelected("unnest")}>
              <IconChevronsLeft />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              aria-label="Duplicate"
              disabled={node.id === rootId}
              onClick={duplicateSelected}
            >
              <IconCopyPlus />
            </Button>
          </div>
        ) : null}
      </div>
      {node.children?.map((child, childIndex) => (
        <TreeRows key={child.id} node={child} depth={depth + 1} parentId={node.id} index={childIndex} />
      ))}
    </div>
  );
}

export function Sidebar() {
  const components = useWorkbench((state) => state.components);
  const activeId = useWorkbench((state) => state.activeId);
  const selectComponent = useWorkbench((state) => state.selectComponent);
  const newComponent = useWorkbench((state) => state.newComponent);
  const resetStarter = useWorkbench((state) => state.resetStarter);
  const insertPalette = useWorkbench((state) => state.insertPalette);
  const root = useWorkbench((state) => state.active().rootNode);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(PALETTE_GROUPS.map((group) => [group, true])),
  );

  return (
    <ScrollArea className="h-full">
      <div className="flex min-w-0 flex-col gap-6 overflow-x-hidden p-3">
        <section className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Templates</h2>
            <Button size="sm" variant="outline" onClick={newComponent}>
              <IconPlus />
              New
            </Button>
          </div>
          {components.map((component) => (
            <button
              key={component.id}
              type="button"
              onClick={() => selectComponent(component.id)}
              className={cn(
                "rounded-lg border border-transparent px-3 py-2 text-left",
                component.id === activeId ? "border-border bg-card shadow-lift" : "hover:bg-card/70",
              )}
            >
              <span className="block text-sm font-medium">{component.componentName}</span>
              <span className="mt-0.5 block text-xs text-muted-foreground text-pretty">{component.description}</span>
            </button>
          ))}
          {isStarter(activeId) ? (
            <Button variant="ghost" size="sm" onClick={resetStarter}>
              Reset starter
            </Button>
          ) : null}
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Palette</h2>
          {PALETTE_GROUPS.map((group) => {
            const open = openGroups[group] !== false;
            return (
              <div key={group} className="flex flex-col gap-1">
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenGroups((current) => ({ ...current, [group]: !open }))}
                  className="flex min-h-11 items-center justify-between rounded-lg px-2 text-left hover:bg-card"
                >
                  <span className="text-xs text-muted-foreground">{group}</span>
                  <IconChevronDown className={cn("size-4 text-muted-foreground transition-transform", open && "rotate-180")} />
                </button>
                {open
                  ? PALETTE.filter((item) => item.group === group).map((item) => (
                      <button
                        key={item.key}
                        type="button"
                        draggable
                        onDragStart={(event) => {
                          event.dataTransfer.setData("text/plain", item.key);
                          event.dataTransfer.effectAllowed = "copy";
                        }}
                        onClick={() => insertPalette(item.key)}
                        className="flex min-h-11 items-center gap-3 rounded-lg px-2 text-left hover:bg-card"
                      >
                        <span className="grid size-8 place-items-center rounded-md bg-card text-primary shadow-lift">
                          <IconByName name={item.icon} className="size-4" />
                        </span>
                        <span>
                          <span className="block text-sm font-medium">{item.label}</span>
                          <span className="block text-xs text-muted-foreground">{item.hint}</span>
                        </span>
                      </button>
                    ))
                  : null}
              </div>
            );
          })}
        </section>

        <section className="flex min-w-0 flex-col gap-2">
          <h2 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Outline</h2>
          <TreeRows node={root} depth={0} />
          {root.children?.length ? null : (
            <p className="px-2 text-sm text-muted-foreground text-pretty">
              No placed components. Add a layout or primitive from the palette.
            </p>
          )}
        </section>
      </div>
    </ScrollArea>
  );
}
