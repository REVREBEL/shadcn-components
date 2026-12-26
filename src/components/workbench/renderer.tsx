import type { MouseEvent, ReactNode } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card } from "@/components/ui/card";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { nodeClassName, nodeStyle } from "@/lib/schema/classes";
import { filterAssets } from "@/lib/schema/sample-assets";
import { isInputSlot, optionList, type AssetItem, type NodeProps, type SchemaNode } from "@/lib/schema/types";
import { IconByName } from "@/lib/icons";
import { cn } from "@/lib/utils";
import { renderRegistered } from "./registered";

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
  parentKind?: SchemaNode["kind"];
  parentId?: string;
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
      data-node-kind={node.kind}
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

function labelSlot(node: SchemaNode, runtime: Runtime, control: ReactNode) {
  const labels = node.children?.filter((child) => child.kind === "label") ?? [];
  return (
    <div
      data-node-id={node.id}
      onClick={(event) => select(event, node, runtime)}
      className={cn(
        "grid w-full min-w-0 gap-1.5",
        runtime.selectedId === node.id && "rounded-md ring-2 ring-primary",
      )}
    >
      {labels.length ? (
        labels.map((child) => (
          <SchemaRenderer key={child.id} node={child} runtime={{ ...runtime, parentKind: node.kind, parentId: node.id }} />
        ))
      ) : (
        <span className="flex min-h-8 items-center rounded-md border border-dashed border-border px-2 text-xs text-muted-foreground">
          Label
        </span>
      )}
      {control}
    </div>
  );
}

export function SchemaRenderer({ node, runtime, isRoot = false }: { node: SchemaNode; runtime: Runtime; isRoot?: boolean }) {
  const rendered = renderSchemaNode(node, runtime, isRoot);
  if (!rendered || !isInputSlot(node.kind)) return rendered;
  return labelSlot(node, runtime, rendered);
}

function renderSchemaNode(node: SchemaNode, runtime: Runtime, isRoot: boolean) {
  if (hidden(node, runtime.active) && node.props.role !== "meta") return null;
  const className = cn(nodeClassName(node, runtime.parentKind), isRoot && runtime.propValues.className);
  const style = nodeStyle(node);
  const kids = isInputSlot(node.kind)
    ? undefined
    : node.children?.map((child) => (
        <SchemaRenderer key={child.id} node={child} runtime={{ ...runtime, parentKind: node.kind, parentId: node.id }} />
      ));

  if (node.kind === "row" || node.kind === "column" || node.kind === "grid") {
    const empty = !node.children?.length;
    return frame(
      node,
      runtime,
      cn(className, "min-h-11", empty && "rounded-lg border border-dashed border-border"),
      empty ? <span className="px-2 py-3 text-xs text-muted-foreground">Empty {node.kind}</span> : kids,
    );
  }

  if (node.kind === "card") {
    return (
      <Card
        data-node-id={node.id}
        onClick={(event) => select(event, node, runtime)}
        className={cn(
          className,
          "min-h-11",
          !node.children?.length && "border border-dashed border-border",
          runtime.selectedId === node.id && "ring-2 ring-primary",
          runtime.wireframe && "relative",
        )}
      >
        {node.children?.length ? kids : <span className="px-2 py-3 text-xs text-muted-foreground">Empty card</span>}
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
    return frame(node, runtime, "inline-flex", <IconByName name={node.props.icon} className={className} />);
  }

  if (node.kind === "text") {
    return (
      <p
        data-node-id={node.id}
        onClick={(event) => select(event, node, runtime)}
        className={cn(className, runtime.selectedId === node.id && "ring-2 ring-primary")}
        style={style}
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
        className={cn(className, runtime.selectedId === node.id && "ring-2 ring-primary")}
        style={style}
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
          <IconByName name={node.props.icon || "ImageIcon"} className="size-5 text-muted-foreground" />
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
        {node.props.icon ? <IconByName name={node.props.icon} /> : null}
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
          id={node.id}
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
        id={node.id}
      />
    );
  }

  if (node.kind === "scroll-area") {
    return (
      <ScrollArea
        data-node-id={node.id}
        onClick={(event) => select(event, node, runtime)}
        className={cn("min-h-32", className, runtime.selectedId === node.id && "ring-2 ring-primary")}
      >
        {kids}
      </ScrollArea>
    );
  }

  if (node.kind === "dialog") {
    const picker = node.children?.some(function walk(child): boolean {
      if (child.kind === "asset-grid" || child.props.role === "search") return true;
      return child.children?.some(walk) ?? false;
    });
    if (!picker) {
      return (
        <div data-node-id={node.id} onClick={(event) => select(event, node, runtime)} className="grid gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">{node.props.label || "Open dialog"}</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{node.props.title ?? "Dialog"}</DialogTitle>
              </DialogHeader>
              {kids}
            </DialogContent>
          </Dialog>
        </div>
      );
    }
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

  if (node.kind === "label") {
    return (
      <Label
        data-node-id={node.id}
        htmlFor={runtime.parentKind && isInputSlot(runtime.parentKind) ? runtime.parentId : undefined}
        onClick={(event) => {
          event.preventDefault();
          select(event, node, runtime);
        }}
        className={cn(className, runtime.selectedId === node.id && "ring-2 ring-primary")}
        style={style}
      >
        {node.props.text || "Label"}
      </Label>
    );
  }

  if (node.kind === "textarea") {
    return (
      <Textarea
        data-node-id={node.id}
        onClick={(event) => select(event, node, runtime)}
        placeholder={node.props.placeholder}
        aria-label={node.props.placeholder || "Textarea"}
        id={node.id}
        className={cn(className, runtime.selectedId === node.id && "ring-2 ring-primary")}
      />
    );
  }

  if (node.kind === "select") {
    const options = optionList(node.props.text, ["Design", "Code", "Ship"]);
    return (
      <div data-node-id={node.id} onClick={(event) => select(event, node, runtime)} className={className}>
        <Select defaultValue={options[0]}>
          <SelectTrigger aria-label={node.props.placeholder || "Select"}>
            <SelectValue placeholder={node.props.placeholder || "Choose"} />
          </SelectTrigger>
          <SelectContent>
            {options.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    );
  }

  if (node.kind === "combobox") {
    const options = optionList(node.props.text, ["Design", "Code", "Ship"]);
    return (
      <div data-node-id={node.id} onClick={(event) => select(event, node, runtime)} className={className}>
        <Combobox items={options}>
          <ComboboxInput placeholder={node.props.placeholder || "Search"} aria-label={node.props.placeholder || "Combobox"} />
          <ComboboxContent>
            <ComboboxEmpty>No results.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
    );
  }

  if (node.kind === "switch") {
    return (
      <label
        data-node-id={node.id}
        onClick={(event) => select(event, node, runtime)}
        className={cn("flex min-h-11 items-center gap-2 text-sm", runtime.selectedId === node.id && "ring-2 ring-primary")}
      >
        <Switch defaultChecked={Boolean(node.props.checked)} />
        {node.props.label || "Switch"}
      </label>
    );
  }

  if (node.kind === "toggle") {
    return (
      <Toggle
        data-node-id={node.id}
        defaultPressed={Boolean(node.props.checked)}
        onClick={(event) => select(event, node, runtime)}
        className={cn(runtime.selectedId === node.id && "ring-2 ring-primary")}
      >
        {node.props.label || "Toggle"}
      </Toggle>
    );
  }

  if (node.kind === "toggle-group") {
    const options = optionList(node.props.text, ["Day", "Week", "Month"]);
    return (
      <div data-node-id={node.id} onClick={(event) => select(event, node, runtime)}>
        <ToggleGroup defaultValue={[options[0]]} aria-label="Toggle group">
          {options.map((option) => (
            <ToggleGroupItem key={option} value={option}>
              {option}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
    );
  }

  if (node.kind === "input-group") {
    return (
      <div data-node-id={node.id} onClick={(event) => select(event, node, runtime)} className={className}>
        <InputGroup>
          <InputGroupAddon>
            <InputGroupText>{node.props.label || "https://"}</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput placeholder={node.props.placeholder || "example.com"} aria-label={node.props.placeholder || "Input"} />
        </InputGroup>
      </div>
    );
  }

  if (node.kind === "calendar") {
    return (
      <div data-node-id={node.id} onClick={(event) => select(event, node, runtime)} className="w-fit rounded-md">
        <Calendar mode="single" className={cn(runtime.selectedId === node.id && "ring-2 ring-primary")} />
      </div>
    );
  }

  if (node.kind === "progress") {
    const value = node.props.value ?? 40;
    return (
      <div data-node-id={node.id} onClick={(event) => select(event, node, runtime)} className={className}>
        <Progress value={value}>
          <ProgressLabel>{node.props.label || "Progress"}</ProgressLabel>
          <ProgressValue />
        </Progress>
      </div>
    );
  }

  if (node.kind === "breadcrumb") {
    const parts = optionList(node.props.text, ["Home", "Library", "Page"]);
    return (
      <Breadcrumb data-node-id={node.id} onClick={(event) => select(event, node, runtime)}>
        <BreadcrumbList>
          {parts.map((part, index) => (
            <span key={`${part}-${index}`} className="contents">
              <BreadcrumbItem>
                {index === parts.length - 1 ? <BreadcrumbPage>{part}</BreadcrumbPage> : <BreadcrumbLink href="#">{part}</BreadcrumbLink>}
              </BreadcrumbItem>
              {index < parts.length - 1 ? <BreadcrumbSeparator /> : null}
            </span>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
    );
  }

  if (node.kind === "tabs") {
    const labels = optionList(node.props.text, ["Preview", "Code"]);
    return (
      <div data-node-id={node.id} onClick={(event) => select(event, node, runtime)} className={className}>
        <Tabs defaultValue="0">
          <TabsList>
            {labels.map((label, index) => (
              <TabsTrigger key={label} value={String(index)}>
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
          {labels.map((label, index) => (
            <TabsContent key={label} value={String(index)} className="pt-3">
              {node.children?.[index] ? <SchemaRenderer node={node.children[index]} runtime={runtime} /> : label}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    );
  }

  if (node.kind === "dropdown-menu") {
    const options = optionList(node.props.text, ["Edit", "Duplicate", "Delete"]);
    return (
      <div data-node-id={node.id} onClick={(event) => select(event, node, runtime)} className="grid gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger className="inline-flex h-11 items-center rounded-md border border-border bg-card px-4 text-sm">
            {node.props.label || "Open menu"}
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {options.map((option) => (
              <DropdownMenuItem key={option}>{option}</DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        {kids}
      </div>
    );
  }

  if (node.kind === "popover") {
    return (
      <div data-node-id={node.id} onClick={(event) => select(event, node, runtime)} className="grid gap-2">
        <Popover>
          <PopoverTrigger className="inline-flex h-11 items-center rounded-md border border-border bg-card px-4 text-sm">
            {node.props.label || "Open panel"}
          </PopoverTrigger>
          <PopoverContent>
            <PopoverHeader>
              <PopoverTitle>{node.props.title || "Details"}</PopoverTitle>
            </PopoverHeader>
            {kids}
          </PopoverContent>
        </Popover>
      </div>
    );
  }

  if (node.kind === "tooltip") {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger
            data-node-id={node.id}
            onClick={(event) => select(event, node, runtime)}
            className="inline-flex h-11 items-center rounded-md border border-border bg-card px-4 text-sm"
          >
            {node.props.label || "Hover me"}
          </TooltipTrigger>
          <TooltipContent>{node.props.text || "More information"}</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  const registered = renderRegistered(
    node,
    kids ?? null,
    runtime.selectedId === node.id,
    runtime.wireframe,
    (event) => select(event, node, runtime),
    style,
  );
  if (registered) return registered;

  return null;
}
