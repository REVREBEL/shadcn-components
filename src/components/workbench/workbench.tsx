import { useEffect, useState } from "react";
import { IconCopy, IconDownload, IconFrame, IconPackage, IconTrash } from "@tabler/icons-react";
import { toast, Toaster } from "sonner";
import { Canvas, useComponentSource } from "@/components/workbench/canvas";
import { Inspector } from "@/components/workbench/inspector";
import { Sidebar } from "@/components/workbench/sidebar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { TooltipProvider } from "@/components/ui/tooltip";
import { dependencyCommand } from "@/lib/schema/serialize";
import { persistWorkbench, useWorkbench, type Pane } from "@/lib/schema/store";
import { cn } from "@/lib/utils";

const PANES: { id: Pane; label: string }[] = [
  { id: "build", label: "Build" },
  { id: "canvas", label: "Preview" },
  { id: "inspect", label: "Inspect" },
];

export function Workbench() {
  const pane = useWorkbench((state) => state.pane);
  const setPane = useWorkbench((state) => state.setPane);
  const schema = useWorkbench((state) => state.active());
  const code = useComponentSource();
  const deps = dependencyCommand(schema);
  const [depsOpen, setDepsOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const deleteComponent = useWorkbench((state) => state.deleteComponent);

  useEffect(() => {
    useWorkbench.getState().hydrate();
    return useWorkbench.subscribe((state) => persistWorkbench(state));
  }, []);

  function copyCode() {
    void navigator.clipboard.writeText(code).then(() => {
      toast.success(`Copied ${schema.componentName}.tsx`);
    });
  }

  function downloadCode() {
    const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${schema.componentName}.tsx`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    toast.success(`Downloaded ${schema.componentName}.tsx`);
  }

  return (
    <TooltipProvider>
      <div className="flex h-dvh flex-col overflow-hidden bg-background text-foreground">
        <header className="flex items-center gap-3 border-b border-border bg-card px-3 py-2">
          <span className="grid size-11 place-items-center rounded-md bg-primary text-primary-foreground">
            <IconFrame className="size-4" />
          </span>
          <div className="min-w-0 leading-tight">
            <p className="text-sm font-semibold tracking-tight">Stencil</p>
            <p className="hidden text-xs text-muted-foreground sm:block">Component workbench</p>
          </div>
          <div className="ml-auto flex items-center gap-1">
            <Button size="lg" variant="default" onClick={copyCode} aria-label="Copy tsx">
              <IconCopy />
              <span className="hidden sm:inline">Copy .tsx</span>
            </Button>
            <Button size="lg" variant="outline" onClick={() => setDeleteOpen(true)} aria-label="Delete component">
              <IconTrash />
              <span className="hidden sm:inline">Delete</span>
            </Button>
            <Button size="lg" variant="outline" onClick={downloadCode} aria-label="Download tsx">
              <IconDownload />
              <span className="hidden sm:inline">Download</span>
            </Button>
            <Button size="lg" variant="outline" onClick={() => setDepsOpen(true)} aria-label="Dependencies">
              <IconPackage />
              <span className="hidden md:inline">Dependencies</span>
            </Button>
          </div>
        </header>
        <div className="grid grid-cols-3 gap-1 border-b border-border p-2 xl:hidden">
          {PANES.map((item) => (
            <Button
              key={item.id}
              size="lg"
              variant={pane === item.id ? "secondary" : "ghost"}
              onClick={() => setPane(item.id)}
            >
              {item.label}
            </Button>
          ))}
        </div>
        <div className="flex min-h-0 flex-1">
          <aside
            className={cn(
              "min-h-0 w-full flex-col border-r border-border bg-muted/50 xl:w-sidebar xl:shrink-0",
              pane === "build" ? "flex" : "hidden xl:flex",
            )}
          >
            <Sidebar />
          </aside>
          <main
            className={cn(
              "min-h-0 min-w-0 flex-1 flex-col",
              pane === "canvas" ? "flex" : "hidden xl:flex",
            )}
          >
            <Canvas />
          </main>
          <aside
            className={cn(
              "min-h-0 w-full flex-col border-l border-border bg-card xl:w-inspector xl:shrink-0",
              pane === "inspect" ? "flex" : "hidden xl:flex",
            )}
          >
            <Inspector />
          </aside>
        </div>
      </div>
      <Dialog open={depsOpen} onOpenChange={setDepsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>CLI dependencies</DialogTitle>
            <DialogDescription>
              Primitives used by {schema.componentName}. The file also imports <code>cn</code> from{" "}
              <code>@/lib/utils</code>.
            </DialogDescription>
          </DialogHeader>
          <pre className="overflow-auto rounded-lg bg-muted p-3 font-mono text-xs">{deps.shadcn}</pre>
          {deps.npm ? <pre className="overflow-auto rounded-lg bg-muted p-3 font-mono text-xs">{deps.npm}</pre> : null}
          <Button
            onClick={() => {
              void navigator.clipboard.writeText([deps.shadcn, deps.npm].filter(Boolean).join("\n"));
              toast.success("Copied install command");
            }}
          >
            Copy install command
          </Button>
        </DialogContent>
      </Dialog>
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete {schema.componentName}?</DialogTitle>
            <DialogDescription>
              This removes the whole component template from the workbench. Placed pieces inside it are removed with it.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                deleteComponent();
                setDeleteOpen(false);
                toast.success(`Deleted ${schema.componentName}`);
              }}
            >
              Delete template
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      <Toaster position="bottom-right" />
    </TooltipProvider>
  );
}
