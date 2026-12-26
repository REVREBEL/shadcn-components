import { tablerExportName } from "../icons";
import { nodeClassName, nodeStyle } from "./classes";
import { SAMPLE_ASSETS } from "./sample-assets";
import { analyze, resolveSchema } from "./tree";
import { emitRegistered, isAssetDialog, registeredImportLines } from "./registered-serialize";
import { isInputSlot, optionList, type ComponentSchema, type PropField, type SchemaNode } from "./types";

const SHADCN: Record<string, string> = {
  button: "button",
  avatar: "avatar",
  input: "input",
  badge: "badge",
  dialog: "dialog",
  card: "card",
  "scroll-area": "scroll-area",
  separator: "separator",
  label: "label",
  textarea: "textarea",
  select: "select",
  combobox: "combobox",
  switch: "switch",
  toggle: "toggle",
  "toggle-group": "toggle-group",
  "input-group": "input-group",
  calendar: "calendar",
  progress: "progress",
  breadcrumb: "breadcrumb",
  tabs: "tabs",
  "dropdown-menu": "dropdown-menu",
  popover: "popover",
  tooltip: "tooltip",
  accordion: "accordion",
  alert: "alert",
  "alert-dialog": "alert-dialog",
  "aspect-ratio": "aspect-ratio",
  attachment: "attachment",
  bubble: "bubble",
  "button-group": "button-group",
  carousel: "carousel",
  chart: "chart",
  checkbox: "checkbox",
  "code-block": "code-block",
  collapsible: "collapsible",
  command: "command",
  "context-menu": "context-menu",
  direction: "direction",
  drawer: "drawer",
  empty: "empty",
  field: "field",
  "hover-card": "hover-card",
  "input-otp": "input-otp",
  item: "item",
  kbd: "kbd",
  marker: "marker",
  menubar: "menubar",
  message: "message",
  "message-scroller": "message-scroller",
  "native-select": "native-select",
  "navigation-menu": "navigation-menu",
  pagination: "pagination",
  questionnaire: "questionnaire",
  "radio-group": "radio-group",
  resizable: "resizable",
  sheet: "sheet",
  sidebar: "sidebar",
  skeleton: "skeleton",
  slider: "slider",
  spinner: "spinner",
  table: "table",
  toast: "toast",
  trace: "trace",
};

function jsString(value: string) {
  return JSON.stringify(value);
}

function jsxText(value: string) {
  return value
    .replace(/&/g, "&")
    .replace(/</g, "<")
    .replace(/>/g, ">")
    .replace(/\{/g, "&#123;")
    .replace(/\}/g, "&#125;");
}

function ident(name: string) {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(name) ? name : "prop";
}

function propLine(field: PropField) {
  const optional = field.optional ? "?" : "";
  const doc = field.doc ? `  /** ${field.doc.replace(/\*\//g, "")} */\n` : "";
  return `${doc}  ${ident(field.name)}${optional}: ${field.tsType.replace(/[;\n]/g, "")};`;
}

function classAttr(node: SchemaNode, isRoot: boolean, parentKind?: SchemaNode["kind"]) {
  const value = nodeClassName(node, parentKind);
  if (isRoot) return ` className={cn(${jsString(value)}, className)}`;
  if (!value) return "";
  return ` className=${jsString(value)}`;
}

function styleAttr(node: SchemaNode) {
  const style = nodeStyle(node);
  if (!style) return "";
  const body = Object.entries(style)
    .map(([key, value]) => `${key}: ${jsString(String(value))}`)
    .join(", ");
  return ` style={{ ${body} }}`;
}

function controlId(node: SchemaNode) {
  return node.children?.some((child) => child.kind === "label") ? ` id=${jsString(node.id)}` : "";
}

function disabledExpr(node: SchemaNode) {
  if (node.props.disableWhen === "empty") return "disabled={!active}";
  if (node.props.disableWhen === "filled") return "disabled={Boolean(active)}";
  return "";
}

function clickExpr(node: SchemaNode) {
  switch (node.props.action) {
    case "triggerFileUpload":
      return "onClick={openFilePicker}";
    case "openAssetDialog":
      return "onClick={openAssetDialog}";
    case "clearValue":
      return "onClick={clearValue}";
    case "customCallback":
      return `onClick={() => onAction?.(${jsString(node.props.actionId || node.props.label || node.id)})}`;
    default:
      return "";
  }
}

function attrs(parts: string[]) {
  return parts.filter(Boolean).map((part) => `\n${part}`).join("");
}

function emitNode(node: SchemaNode, level: number, isRoot: boolean, parentKind?: SchemaNode["kind"], parentId?: string): string {
  const pad = "  ".repeat(level);
  const inner = (node.children ?? []).map((child) => emitNode(child, level + 1, false, node.kind, node.id)).join("\n");
  const hidden =
    node.props.hideWhen === "empty" ? "active" : node.props.hideWhen === "filled" ? "!active" : "";

  let jsx = "";
  if (node.kind === "row" || node.kind === "column" || node.kind === "grid") {
    jsx = `${pad}<div${classAttr(node, isRoot, parentKind)}>\n${inner}\n${pad}</div>`;
  } else if (node.kind === "card") {
    jsx = `${pad}<Card${classAttr(node, isRoot)}>\n${inner}\n${pad}</Card>`;
  } else if (node.kind === "separator") {
    jsx = `${pad}<Separator />`;
  } else if (node.kind === "icon") {
    const icon = tablerExportName(node.props.icon || "ImageIcon");
    jsx = `${pad}<${icon}${classAttr(node, false)} aria-hidden="true" />`;
  } else if (node.kind === "text") {
    const fallback = jsxText(node.props.text ?? "");
    let body = fallback;
    if (node.props.role === "filename") body = `{fileName ?? ${jsString(node.props.text ?? "No icon selected")}}`;
    else if (node.props.bind) body = `{${ident(node.props.bind)} ?? ${jsString(node.props.text ?? "")}}`;
    jsx = `${pad}<p${classAttr(node, false)}${styleAttr(node)}>${body}</p>`;
  } else if (node.kind === "badge") {
    const variant = node.props.variant && node.props.variant !== "default" ? ` variant=${jsString(node.props.variant)}` : "";
    let body = jsxText(node.props.text ?? "");
    if (node.props.role === "meta") body = "{meta}";
    else if (node.props.bind) body = `{${ident(node.props.bind)} ?? ${jsString(node.props.text ?? "")}}`;
    jsx = `${pad}<Badge${variant}${classAttr(node, false)}${styleAttr(node)}>${body}</Badge>`;
    if (node.props.role === "meta") {
      jsx = `${pad}{active && meta ? (\n${pad}  <Badge${variant}${classAttr(node, false)}${styleAttr(node)}>{meta}</Badge>\n${pad}) : null}`;
    }
  } else if (node.kind === "avatar") {
    const icon = tablerExportName(node.props.icon || "ImageIcon");
    const image =
      node.props.role === "preview"
        ? `\n${pad}  {active ? <AvatarImage src={active} alt="" /> : null}`
        : "";
    jsx = `${pad}<Avatar${classAttr(node, false)}>${image}\n${pad}  <AvatarFallback>\n${pad}    <${icon} className="size-5 text-muted-foreground" aria-hidden="true" />\n${pad}  </AvatarFallback>\n${pad}</Avatar>`;
  } else if (node.kind === "button") {
    const variant = node.props.variant && node.props.variant !== "default" ? `variant=${jsString(node.props.variant)}` : "";
    const size = node.props.size && node.props.size !== "default" ? `size=${jsString(node.props.size)}` : "";
    const icon = node.props.icon ? `\n${pad}  <${tablerExportName(node.props.icon)} aria-hidden="true" />` : "";
    const label = node.props.label ? `\n${pad}  ${jsxText(node.props.label)}` : "";
    const buttonAttrs = attrs([
      `${pad}  type="button"`,
      variant ? `${pad}  ${variant}` : "",
      size ? `${pad}  ${size}` : "",
      disabledExpr(node) ? `${pad}  ${disabledExpr(node)}` : "",
      clickExpr(node) ? `${pad}  ${clickExpr(node)}` : "",
    ]);
    jsx = `${pad}<Button${buttonAttrs}\n${pad}>${icon}${label}\n${pad}</Button>`;
  } else if (node.kind === "input") {
    if (node.props.role === "search") {
      jsx = `${pad}<Input${controlId(node)}\n${pad}  value={query}\n${pad}  onChange={(event) => setQuery(event.target.value)}\n${pad}  placeholder=${jsString(node.props.placeholder ?? "Search")}\n${pad}  aria-label=${jsString(node.props.placeholder ?? "Search")}\n${pad}/>`;
    } else {
      jsx = `${pad}<Input${controlId(node)} placeholder=${jsString(node.props.placeholder ?? "")} />`;
    }
  } else if (node.kind === "scroll-area") {
    jsx = `${pad}<ScrollArea${classAttr(node, false)}>\n${inner}\n${pad}</ScrollArea>`;
  } else if (node.kind === "dialog") {
    const dialogChildren = (node.children ?? []).map((child) => emitNode(child, level + 2, false, node.kind, node.id)).join("\n");
    if (isAssetDialog(node)) {
      jsx = `${pad}<Dialog open={dialogOpen} onOpenChange={setDialogOpen}>\n${pad}  <DialogContent>\n${pad}    <DialogHeader>\n${pad}      <DialogTitle>${jsxText(node.props.title ?? "Choose")}</DialogTitle>\n${pad}    </DialogHeader>\n${dialogChildren}\n${pad}  </DialogContent>\n${pad}</Dialog>`;
    } else {
      jsx = `${pad}<Dialog>\n${pad}  <DialogTrigger asChild>\n${pad}    <Button variant="outline">${jsxText(node.props.label || "Open dialog")}</Button>\n${pad}  </DialogTrigger>\n${pad}  <DialogContent>\n${pad}    <DialogHeader>\n${pad}      <DialogTitle>${jsxText(node.props.title ?? "Dialog")}</DialogTitle>\n${pad}    </DialogHeader>\n${dialogChildren}\n${pad}  </DialogContent>\n${pad}</Dialog>`;
    }
  } else if (node.kind === "label") {
    const htmlFor = parentId && parentKind && isInputSlot(parentKind) ? ` htmlFor=${jsString(parentId)}` : "";
    jsx = `${pad}<Label${htmlFor}${classAttr(node, false)}${styleAttr(node)}>${jsxText(node.props.text ?? "Label")}</Label>`;
  } else if (node.kind === "textarea") {
    jsx = `${pad}<Textarea${controlId(node)} placeholder=${jsString(node.props.placeholder ?? "")}${classAttr(node, false)} />`;
  } else if (node.kind === "select") {
    const options = optionList(node.props.text, ["Design", "Code", "Ship"]);
    const items = options
      .map((option) => `${pad}    <SelectItem value=${jsString(option)}>${jsxText(option)}</SelectItem>`)
      .join("\n");
    jsx = `${pad}<Select defaultValue=${jsString(options[0] ?? "")}>\n${pad}  <SelectTrigger${controlId(node)} aria-label=${jsString(node.props.placeholder || "Select")}>\n${pad}    <SelectValue placeholder=${jsString(node.props.placeholder || "Choose")} />\n${pad}  </SelectTrigger>\n${pad}  <SelectContent>\n${items}\n${pad}  </SelectContent>\n${pad}</Select>`;
  } else if (node.kind === "combobox") {
    const options = optionList(node.props.text, ["Design", "Code", "Ship"]);
    jsx = `${pad}<Combobox items={${JSON.stringify(options)}}>\n${pad}  <ComboboxInput${controlId(node)} placeholder=${jsString(node.props.placeholder || "Search")} />\n${pad}  <ComboboxContent>\n${pad}    <ComboboxEmpty>No results.</ComboboxEmpty>\n${pad}    <ComboboxList>\n${pad}      {(item) => (\n${pad}        <ComboboxItem key={item} value={item}>\n${pad}          {item}\n${pad}        </ComboboxItem>\n${pad}      )}\n${pad}    </ComboboxList>\n${pad}  </ComboboxContent>\n${pad}</Combobox>`;
  } else if (node.kind === "switch") {
    jsx = `${pad}<label className="flex items-center gap-2 text-sm">\n${pad}  <Switch${node.props.checked ? " defaultChecked" : ""} />\n${pad}  ${jsxText(node.props.label || "Switch")}\n${pad}</label>`;
  } else if (node.kind === "toggle") {
    jsx = `${pad}<Toggle${node.props.checked ? " defaultPressed" : ""}>${jsxText(node.props.label || "Toggle")}</Toggle>`;
  } else if (node.kind === "toggle-group") {
    const options = optionList(node.props.text, ["Day", "Week", "Month"]);
    const items = options
      .map((option) => `${pad}  <ToggleGroupItem value=${jsString(option)}>${jsxText(option)}</ToggleGroupItem>`)
      .join("\n");
    jsx = `${pad}<ToggleGroup defaultValue={[${jsString(options[0] ?? "")}]}>\n${items}\n${pad}</ToggleGroup>`;
  } else if (node.kind === "input-group") {
    jsx = `${pad}<InputGroup>\n${pad}  <InputGroupAddon>\n${pad}    <InputGroupText>${jsxText(node.props.label || "https://")}</InputGroupText>\n${pad}  </InputGroupAddon>\n${pad}  <InputGroupInput${controlId(node)} placeholder=${jsString(node.props.placeholder || "")} />\n${pad}</InputGroup>`;
  } else if (node.kind === "calendar") {
    jsx = `${pad}<Calendar mode="single" />`;
  } else if (node.kind === "progress") {
    jsx = `${pad}<Progress value={${node.props.value ?? 40}}>\n${pad}  <ProgressLabel>${jsxText(node.props.label || "Progress")}</ProgressLabel>\n${pad}  <ProgressValue />\n${pad}</Progress>`;
  } else if (node.kind === "breadcrumb") {
    const parts = optionList(node.props.text, ["Home", "Library", "Page"]);
    const items = parts
      .map((part, index) => {
        const body =
          index === parts.length - 1
            ? `<BreadcrumbPage>${jsxText(part)}</BreadcrumbPage>`
            : `<BreadcrumbLink href="#">${jsxText(part)}</BreadcrumbLink>`;
        const sep = index < parts.length - 1 ? `\n${pad}    <BreadcrumbSeparator />` : "";
        return `${pad}    <BreadcrumbItem>${body}</BreadcrumbItem>${sep}`;
      })
      .join("\n");
    jsx = `${pad}<Breadcrumb>\n${pad}  <BreadcrumbList>\n${items}\n${pad}  </BreadcrumbList>\n${pad}</Breadcrumb>`;
  } else if (node.kind === "tabs") {
    const labels = optionList(node.props.text, ["Preview", "Code"]);
    const triggers = labels
      .map((label, index) => `${pad}    <TabsTrigger value=${jsString(String(index))}>${jsxText(label)}</TabsTrigger>`)
      .join("\n");
    const panels = labels
      .map((label, index) => {
        const child = node.children?.[index];
        const body = child ? `\n${emitNode(child, level + 2, false, node.kind, node.id)}\n${pad}  ` : jsxText(label);
        return `${pad}  <TabsContent value=${jsString(String(index))}>${body}</TabsContent>`;
      })
      .join("\n");
    jsx = `${pad}<Tabs defaultValue="0"${classAttr(node, false)}>\n${pad}  <TabsList>\n${triggers}\n${pad}  </TabsList>\n${panels}\n${pad}</Tabs>`;
  } else if (node.kind === "dropdown-menu") {
    const options = optionList(node.props.text, ["Edit", "Duplicate", "Delete"]);
    const items = options.map((option) => `${pad}    <DropdownMenuItem>${jsxText(option)}</DropdownMenuItem>`).join("\n");
    jsx = `${pad}<DropdownMenu>\n${pad}  <DropdownMenuTrigger>${jsxText(node.props.label || "Open menu")}</DropdownMenuTrigger>\n${pad}  <DropdownMenuContent>\n${items}\n${pad}  </DropdownMenuContent>\n${pad}</DropdownMenu>`;
  } else if (node.kind === "popover") {
    const popoverChildren = (node.children ?? []).map((child) => emitNode(child, level + 2, false, node.kind, node.id)).join("\n");
    jsx = `${pad}<Popover>\n${pad}  <PopoverTrigger>${jsxText(node.props.label || "Open panel")}</PopoverTrigger>\n${pad}  <PopoverContent>\n${pad}    <PopoverHeader>\n${pad}      <PopoverTitle>${jsxText(node.props.title || "Details")}</PopoverTitle>\n${pad}    </PopoverHeader>\n${popoverChildren}\n${pad}  </PopoverContent>\n${pad}</Popover>`;
  } else if (node.kind === "tooltip") {
    jsx = `${pad}<TooltipProvider>\n${pad}  <Tooltip>\n${pad}    <TooltipTrigger>${jsxText(node.props.label || "Hover me")}</TooltipTrigger>\n${pad}    <TooltipContent>${jsxText(node.props.text || "More information")}</TooltipContent>\n${pad}  </Tooltip>\n${pad}</TooltipProvider>`;
  } else if (node.kind === "asset-grid") {
    jsx = `${pad}<div${classAttr(node, false)}>\n${pad}  {filtered.length === 0 ? (\n${pad}    <p className="col-span-full py-6 text-center text-sm text-muted-foreground">No icons match.</p>\n${pad}  ) : (\n${pad}    filtered.map((asset) => (\n${pad}      <button\n${pad}        key={asset.id}\n${pad}        type="button"\n${pad}        onClick={() => pickAsset(asset)}\n${pad}        className="flex min-h-11 flex-col items-center gap-2 rounded-lg border border-border bg-card p-3 text-center transition-colors hover:bg-muted"\n${pad}      >\n${pad}        <img src={asset.url} alt="" className="size-10 rounded-md object-cover outline outline-1 -outline-offset-1 outline-foreground/10" />\n${pad}        <span className="text-xs text-muted-foreground">{asset.name}</span>\n${pad}      </button>\n${pad}    ))\n${pad}  )}\n${pad}</div>`;
  }

  if (!jsx) jsx = emitRegistered(node, pad) ?? `${pad}<div />`;
  if (isInputSlot(node.kind)) {
    const labels = (node.children ?? []).filter((child) => child.kind === "label");
    if (labels.length) {
      if (node.kind === "native-select") jsx = jsx.replace("<NativeSelect", `<NativeSelect${controlId(node)}`);
      if (node.kind === "input-otp") jsx = jsx.replace("<InputOTP", `<InputOTP${controlId(node)}`);
      const labelJsx = labels.map((child) => emitNode(child, level + 1, false, node.kind, node.id)).join("\n");
      const control = jsx
        .split("\n")
        .map((line) => (line ? `  ${line}` : line))
        .join("\n");
      jsx = `${pad}<div className="grid w-full gap-1.5">\n${labelJsx}\n${control}\n${pad}</div>`;
    }
  }
  const notation = node.props.databaseNotation?.replace(/\*\//g, "* /").replace(/\s+/g, " ").trim();
  if (notation) jsx = `${pad}{/* Database notation: ${notation} */}\n${jsx}`;
  if (!hidden || node.props.role === "meta") return jsx;
  return `${pad}{${hidden} ? (\n${jsx}\n${pad}) : null}`;
}

function reactImports(flags: ReturnType<typeof analyze>) {
  const values: string[] = [];
  if (flags.upload) values.push("useEffect", "useRef");
  if (flags.needsValue || flags.filename || flags.meta || flags.dialog || flags.search || flags.assets) {
    values.push("useState");
  }
  if (!values.length && !flags.upload) return "";
  const typeList = flags.upload ? ", type ChangeEvent" : "";
  return `import { ${values.join(", ")}${typeList} } from "react";`;
}

export function dependencyCommand(schema: ComponentSchema) {
  const flags = analyze(resolveSchema(schema).rootNode);
  const add = flags.primitives.map((name) => SHADCN[name]).filter(Boolean);
  return {
    shadcn: add.length ? `npx shadcn@latest add ${add.join(" ")}` : "npx shadcn@latest add button",
    npm: flags.icons.length ? "npm install @tabler/icons-react" : "",
    primitives: add,
  };
}

export function serializeToTsx(input: ComponentSchema): string {
  const schema = resolveSchema(input);
  const flags = analyze(schema.rootNode);
  const lines: string[] = [];
  if (schema.useClient) {
    lines.push(`"use client";`, "");
  }

  const reactImport = reactImports(flags);
  if (reactImport) lines.push(reactImport);
  if (flags.icons.length) {
    const iconImports = [...new Set(flags.icons.map((name) => tablerExportName(name)))].sort();
    lines.push(`import { ${iconImports.join(", ")} } from "@tabler/icons-react";`);
  }
  if (flags.primitives.includes("avatar")) {
    lines.push(
      flags.preview
        ? `import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";`
        : `import { Avatar, AvatarFallback } from "@/components/ui/avatar";`,
    );
  }
  if (flags.primitives.includes("badge")) lines.push(`import { Badge } from "@/components/ui/badge";`);
  if (flags.primitives.includes("button")) lines.push(`import { Button } from "@/components/ui/button";`);
  if (flags.primitives.includes("card")) lines.push(`import { Card } from "@/components/ui/card";`);
  if (flags.primitives.includes("dialog")) {
    lines.push(
      `import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";`,
    );
    if (!flags.primitives.includes("button")) {
      lines.push(`import { Button } from "@/components/ui/button";`);
    }
  }
  if (flags.primitives.includes("input")) lines.push(`import { Input } from "@/components/ui/input";`);
  if (flags.primitives.includes("scroll-area")) lines.push(`import { ScrollArea } from "@/components/ui/scroll-area";`);
  if (flags.primitives.includes("separator")) lines.push(`import { Separator } from "@/components/ui/separator";`);
  if (flags.primitives.includes("label")) lines.push(`import { Label } from "@/components/ui/label";`);
  if (flags.primitives.includes("textarea")) lines.push(`import { Textarea } from "@/components/ui/textarea";`);
  if (flags.primitives.includes("select")) {
    lines.push(`import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";`);
  }
  if (flags.primitives.includes("combobox")) {
    lines.push(
      `import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox";`,
    );
  }
  if (flags.primitives.includes("switch")) lines.push(`import { Switch } from "@/components/ui/switch";`);
  if (flags.primitives.includes("toggle")) lines.push(`import { Toggle } from "@/components/ui/toggle";`);
  if (flags.primitives.includes("toggle-group")) {
    lines.push(`import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";`);
  }
  if (flags.primitives.includes("input-group")) {
    lines.push(`import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@/components/ui/input-group";`);
  }
  if (flags.primitives.includes("calendar")) lines.push(`import { Calendar } from "@/components/ui/calendar";`);
  if (flags.primitives.includes("progress")) {
    lines.push(`import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";`);
  }
  if (flags.primitives.includes("breadcrumb")) {
    lines.push(
      `import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";`,
    );
  }
  if (flags.primitives.includes("tabs")) {
    lines.push(`import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";`);
  }
  if (flags.primitives.includes("dropdown-menu")) {
    lines.push(
      `import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";`,
    );
  }
  if (flags.primitives.includes("popover")) {
    lines.push(`import { Popover, PopoverContent, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";`);
  }
  if (flags.primitives.includes("tooltip")) {
    lines.push(`import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";`);
  }
  lines.push(...registeredImportLines(flags.primitives));
  lines.push(`import { cn } from "@/lib/utils";`, "");

  if (flags.assets) {
    lines.push(`export interface AssetItem {`, `  id: string;`, `  name: string;`, `  url: string;`, `}`, "");
    lines.push(`const DEFAULT_ICONS: AssetItem[] = [`);
    for (const asset of SAMPLE_ASSETS) {
      lines.push(
        `  { id: ${jsString(asset.id)}, name: ${jsString(asset.name)}, url: ${jsString(asset.url)} },`,
      );
    }
    lines.push(`];`, "");
  }

  lines.push(`export interface ${schema.componentName}Props {`);
  for (const field of schema.propsInterface) lines.push(propLine(field));
  lines.push(`}`, "");
  if (schema.description) lines.push(`/** ${schema.description.replace(/\*\//g, "")} */`);

  const params = schema.propsInterface.map((field) => {
    if (field.name === "existingIcons") return "existingIcons = DEFAULT_ICONS";
    return ident(field.name);
  });
  lines.push(`export function ${schema.componentName}({`);
  for (const param of params) lines.push(`  ${param},`);
  lines.push(`}: ${schema.componentName}Props) {`);

  if (flags.needsValue) {
    lines.push(`  const [internalUrl, setInternalUrl] = useState<string | null>(null);`);
    lines.push(`  const active = value !== undefined ? value ?? null : internalUrl;`);
  }
  if (flags.upload) {
    lines.push(`  const fileRef = useRef<HTMLInputElement>(null);`);
    lines.push(`  const objectUrlRef = useRef<string | null>(null);`);
  }
  if (flags.filename) lines.push(`  const [fileName, setFileName] = useState<string | null>(null);`);
  if (flags.meta) lines.push(`  const [meta, setMeta] = useState<string | null>(null);`);
  if (flags.dialog) lines.push(`  const [dialogOpen, setDialogOpen] = useState(false);`);
  if (flags.search || flags.assets) lines.push(`  const [query, setQuery] = useState("");`);
  if (flags.assets) {
    lines.push(`  const icons = existingIcons ?? DEFAULT_ICONS;`);
    lines.push(
      `  const filtered = icons.filter((asset) => asset.name.toLowerCase().includes(query.trim().toLowerCase()));`,
    );
  }

  if (flags.upload) {
    lines.push(
      ``,
      `  useEffect(() => {`,
      `    return () => {`,
      `      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);`,
      `    };`,
      `  }, []);`,
      ``,
      `  function revokeObjectUrl() {`,
      `    if (!objectUrlRef.current) return;`,
      `    URL.revokeObjectURL(objectUrlRef.current);`,
      `    objectUrlRef.current = null;`,
      `  }`,
    );
  }

  if (flags.needsValue) {
    lines.push(
      ``,
      `  function commit(next: string | null, file?: File) {`,
      `    if (value === undefined) setInternalUrl(next);`,
      `    onChange?.(next, file);`,
      `  }`,
    );
  }

  if (flags.meta || flags.filename) {
    lines.push(
      ``,
      `  function measure(url: string, name: string) {`,
      flags.filename ? `    setFileName(name);` : `    void name;`,
      `    const image = new Image();`,
      `    image.onload = () => {`,
      flags.meta ? `      setMeta(\`\${image.naturalWidth}×\${image.naturalHeight}\`);` : `      void image.naturalWidth;`,
      `    };`,
      `    image.src = url;`,
      `  }`,
    );
  }

  if (flags.upload) {
    lines.push(
      ``,
      `  function onFileChange(event: ChangeEvent<HTMLInputElement>) {`,
      `    const file = event.target.files?.[0];`,
      `    event.target.value = "";`,
      `    if (!file) return;`,
      `    revokeObjectUrl();`,
      `    const url = URL.createObjectURL(file);`,
      `    objectUrlRef.current = url;`,
      flags.meta || flags.filename ? `    measure(url, file.name);` : "",
      `    commit(url, file);`,
      `  }`,
      ``,
      `  function openFilePicker() {`,
      `    fileRef.current?.click();`,
      `  }`,
    );
  }

  if (flags.dialog) {
    lines.push(
      ``,
      `  function openAssetDialog() {`,
      `    setDialogOpen(true);`,
      `  }`,
    );
  }

  if (flags.assets) {
    lines.push(
      ``,
      `  function pickAsset(asset: AssetItem) {`,
      flags.upload ? `    revokeObjectUrl();` : "",
      flags.meta || flags.filename ? `    measure(asset.url, asset.name);` : "",
      flags.needsValue ? `    commit(asset.url);` : "",
      `    setDialogOpen(false);`,
      `  }`,
    );
  }

  if (flags.clear) {
    lines.push(
      ``,
      `  function clearValue() {`,
      flags.upload ? `    revokeObjectUrl();` : "",
      flags.filename ? `    setFileName(null);` : "",
      flags.meta ? `    setMeta(null);` : "",
      `    commit(null);`,
      `  }`,
    );
  }

  lines.push(``, `  return (`);
  if (flags.upload) {
    lines.push(`    <>`);
    lines.push(`      <input`);
    lines.push(`        ref={fileRef}`);
    lines.push(`        type="file"`);
    lines.push(`        accept="image/*,.svg"`);
    lines.push(`        className="sr-only"`);
    lines.push(`        onChange={onFileChange}`);
    lines.push(`        tabIndex={-1}`);
    lines.push(`      />`);
    lines.push(emitNode(schema.rootNode, 3, true));
    lines.push(`    </>`);
  } else {
    lines.push(emitNode(schema.rootNode, 2, true));
  }
  lines.push(`  );`, `}`, ``);
  return lines.filter((line) => line !== undefined).join("\n").replace(/\n{3,}/g, "\n\n");
}
