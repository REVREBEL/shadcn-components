import type { MouseEvent, ReactNode } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { nodeClassName } from "@/lib/schema/classes";
import { filterAssets } from "@/lib/schema/sample-assets";
import type { AssetItem, NodeProps, SchemaNode } from "@/lib/schema/types";
import { LucideByName } from "@/lib/icons";
import { cn } from "@/lib/utils";

export interface Runtime {
  active: string | null;
  fileName: string | null;
  meta: string | null;
  dialogOpen: boolean;
  setDialogOpen: (open: boolean) => void;
  query: string;
  setQuery: (value: string) => void;
  propValues: Record<string, string>;
  wireframe: boolean;
  selectedId: string | null;
  onSelect: (id: string) => void;
  onUpload: () => void;
  onClear: () => void;
  onPick: (asset: AssetItem) => void;
  onAction: (actionId: string) => void;
  assets: AssetItem[];
}

function hidden(node: SchemaNode, active: string | null) {
  if (node.props.hideWhen === "empty") return !active;
  if (node.props.hideWhen === "filled") return Boolean(active);
  return false;
}

function disabled(node: SchemaNode, active: string | null) {
  if (node.props.disableWhen === "empty") return !active;
  if (node.props.disableWhen === "filled") return Boolean(active);
  return false;
}

function boundText(node: SchemaNode, runtime: Runtime, fallback = "") {
  if (node.props.role === "filename") return runtime.fileName ?? node.props.text ?? "No icon selected";
  if (node.props.bind) {
    const value = runtime.propValues[node.props.bind];
    if (value) return value;
  }
  return node.props.text ?? fallback;
}

function testId(node: SchemaNode) {
  if (node.props.action === "triggerFileUpload") return "upload-new";
  if (node.props.action === "openAssetDialog") return "select-existing";
  if (node.props.action === "clearValue") return "remove-icon";
  return undefined;
}

function runAction(node: SchemaNode, runtime: Runtime) {
  if (node.props.action === "triggerFileUpload") runtime.onUpload();
  if (node.props.action === "openAssetDialog") runtime.setDialogOpen(true);
  if (node.props.action === "clearValue") runtime.onClear();
  if (node.props.action === "customCallback") runtime.onAction(node.props.actionId || node.props.label || node.id);
}

function select(event: MouseEvent, node: SchemaNode, runtime: Runtime) {
  event.stopPropagation();
  runtime.onSelect(node.id);
}

function frame(node: SchemaNode, runtime: Runtime, className: string | undefined, children: ReactNode) {
  return (
    <div
      data-node-id={node.id}
      onClick={(event) => select(event, node, runtime)}
      className={cn(
        className,
        runtime.wireframe && "relative outline outline-1 outline-dashed outline-primary/50",
        runtime.selectedId === node.id && "ring-2 ring-primary",
      )}
    >
      {runtime.wireframe ? (
        <span className="pointer-events-none absolute top-1 left-1 z-10 rounded bg-primary px-1.5 py-0.5 text-xs text-primary-foreground">
          {node.kind}
        </span>
      ) : null}
      {children}
    </div>
  );
}

function buttonSize(size: NodeProps["size"]): "sm" | "default" | "lg" | "icon" {
  if (size === "sm" || size === "lg" || size === "icon") return size;
  return "default";
}

function badgeVariant(variant: NodeProps["variant"]): "default" | "secondary" | "outline" | "destructive" {
  if (variant === "default" || variant === "outline" || variant === "destructive") return variant;
  return "secondary";
}

export function SchemaRenderer({ node, runtime, isRoot = false }: { node: SchemaNode; runtime: Runtime; isRoot?: boolean }) {
  if (hidden(node, runtime.active) && node.props.role !== "meta") return null;
  const className = cn(nodeClassName(node), isRoot && runtime.propValues.className);
  const kids = node.children?.map((child) => <SchemaRenderer key={child.id} node={child} runtime={runtime} />);

  if (node.kind === "row" || node.kind === "column" || node.kind === "grid") {
    return frame(node, runtime, className, kids);
  }

  if (node.kind === "card") {
    return (
      <Card
        data-node-id={node.id}
        onClick={(event) => select(event, node, runtime)}
        className={cn(className, runtime.selectedId === node.id && "ring-2 ring-primary", runtime.wireframe && "relative")}
      >
        {kids}
      </Card>
    );
  }

  if (node.kind === "separator") {
    return (
      <div data-node-id={node.id} onClick={(event) => select(event, node, runtime)}>
        <Separator />
      </div>
    );
  }

  if (node.kind === "icon") {
    return frame(node, runtime, "inline-flex", <LucideByName name={node.props.icon} className={className} />);
  }

  if (node.kind === "text") {
    return (
      <p
        data-node-id={node.id}
        onClick={(event) => select(event, node, runtime)}
        className={cn(className, runtime.selectedId === node.id && "ring-2 ring-primary")}
      >
        {boundText(node, runtime)}
      </p>
    );
  }

  if (node.kind === "badge") {
    if (node.props.role === "meta" && (!runtime.active || !runtime.meta)) return null;
    const text = node.props.role === "meta" ? runtime.meta : boundText(node, runtime, "Badge");
    return (
      <Badge
        data-node-id={node.id}
        variant={badgeVariant(node.props.variant)}
        onClick={(event) => select(event, node, runtime)}
        className={cn(runtime.selectedId === node.id && "ring-2 ring-primary")}
      >
        {text}
      </Badge>
    );
  }

  if (node.kind === "avatar") {
    return (
      <Avatar
        data-node-id={node.id}
        onClick={(event) => select(event, node, runtime)}
        className={cn(className, runtime.selectedId === node.id && "ring-2 ring-primary")}
      >
        {node.props.role === "preview" && runtime.active ? <AvatarImage src={runtime.active} alt="" /> : null}
        <AvatarFallback>
          <LucideByName name={node.props.icon || "ImageIcon"} className="size-5 text-muted-foreground" />
        </AvatarFallback>
      </Avatar>
    );
  }

  if (node.kind === "button") {
    return (
      <Button
        data-node-id={node.id}
        data-testid={testId(node)}
        variant={node.props.variant ?? "default"}
        size={buttonSize(node.props.size)}
        disabled={disabled(node, runtime.active)}
        onClick={(event) => {
          select(event, node, runtime);
          runAction(node, runtime);
        }}
        className={cn(runtime.selectedId === node.id && "ring-2 ring-primary ring-offset-2 ring-offset-background")}
      >
        {node.props.icon ? <LucideByName name={node.props.icon} /> : null}
        {node.props.label}
      </Button>
    );
  }

  if (node.kind === "input") {
    if (node.props.role === "search") {
      return (
        <Input
          data-node-id={node.id}
          value={runtime.query}
          onClick={(event) => select(event, node, runtime)}
          onChange={(event) => runtime.setQuery(event.target.value)}
          placeholder={node.props.placeholder ?? "Search"}
          aria-label={node.props.placeholder ?? "Search"}
          className={cn(runtime.selectedId === node.id && "ring-2 ring-primary")}
        />
      );
    }
    return (
      <Input
        data-node-id={node.id}
        onClick={(event) => select(event, node, runtime)}
        placeholder={node.props.placeholder}
        aria-label={node.props.placeholder || "Input"}
      />
    );
  }

  if (node.kind === "scroll-area") {
    return (
      <ScrollArea
        data-node-id={node.id}
        onClick={(event) => select(event, node, runtime)}
        className={cn(className, runtime.selectedId === node.id && "ring-2 ring-primary")}
      >
        {kids}
      </ScrollArea>
    );
  }

  if (node.kind === "dialog") {
    return (
      <Dialog open={runtime.dialogOpen} onOpenChange={runtime.setDialogOpen}>
        <DialogContent data-testid="asset-dialog">
          <DialogHeader>
            <DialogTitle>{node.props.title ?? "Choose"}</DialogTitle>
          </DialogHeader>
          <div data-node-id={node.id} onClick={(event) => select(event, node, runtime)} className="grid gap-3">
            {kids}
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  if (node.kind === "asset-grid") {
    const filtered = filterAssets(runtime.assets, runtime.query);
    return frame(
      node,
      runtime,
      className,
      filtered.length === 0 ? (
        <p className="col-span-full py-6 text-center text-sm text-muted-foreground">No icons match.</p>
      ) : (
        filtered.map((asset) => (
          <button
            key={asset.id}
            type="button"
            data-testid={`asset-${asset.id}`}
            onClick={(event) => {
              event.stopPropagation();
              runtime.onSelect(node.id);
              runtime.onPick(asset);
            }}
            className="flex min-h-11 flex-col items-center gap-2 rounded-lg border border-border bg-card p-3 text-center transition-colors hover:bg-muted"
          >
            <img
              src={asset.url}
              alt=""
              className="size-10 rounded-md object-cover outline outline-1 -outline-offset-1 outline-foreground/10"
            />
            <span className="text-xs text-muted-foreground">{asset.name}</span>
          </button>
        ))
      ),
    );
  }

  return null;
}
