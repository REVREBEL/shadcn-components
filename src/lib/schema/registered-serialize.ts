import { nodeClassName, nodeStyle } from "./classes";
import { optionList, REGISTERED_KINDS, type SchemaNode } from "./types";

function jsString(value: string) {
  return JSON.stringify(value);
}

function jsxText(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\{/g, "&#123;")
    .replace(/\}/g, "&#125;");
}

export const REGISTERED_IMPORTS: Record<string, string> = {
  accordion: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";`,
  alert: `import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";`,
  "alert-dialog": `import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";`,
  "aspect-ratio": `import { AspectRatio } from "@/components/ui/aspect-ratio";`,
  attachment: `import { Attachment, AttachmentContent, AttachmentDescription, AttachmentMedia, AttachmentTitle } from "@/components/ui/attachment";`,
  bubble: `import { Bubble, BubbleContent } from "@/components/ui/bubble";`,
  "button-group": `import { ButtonGroup } from "@/components/ui/button-group";
import { Button } from "@/components/ui/button";`,
  carousel: `import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";`,
  chart: `import { Bar, BarChart } from "recharts";
import { ChartContainer } from "@/components/ui/chart";`,
  checkbox: `import { Checkbox } from "@/components/ui/checkbox";`,
  "code-block": `import { CodeBlock, CodeBlockContent, CodeBlockCopyButton, CodeBlockHeader, CodeBlockTitle } from "@/components/ui/code-block";`,
  collapsible: `import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";`,
  command: `import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";`,
  "context-menu": `import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "@/components/ui/context-menu";`,
  direction: `import { DirectionProvider } from "@/components/ui/direction";`,
  drawer: `import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";`,
  empty: `import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";`,
  field: `import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";`,
  "hover-card": `import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";`,
  "input-otp": `import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";`,
  item: `import { Item, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item";`,
  kbd: `import { Kbd } from "@/components/ui/kbd";`,
  marker: `import { Marker, MarkerContent } from "@/components/ui/marker";`,
  menubar: `import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger } from "@/components/ui/menubar";`,
  message: `import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Message, MessageAvatar, MessageContent, MessageHeader } from "@/components/ui/message";`,
  "message-scroller": `import { MessageScroller, MessageScrollerContent, MessageScrollerItem, MessageScrollerProvider, MessageScrollerViewport } from "@/components/ui/message-scroller";`,
  "native-select": `import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";`,
  "navigation-menu": `import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu";`,
  pagination: `import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";`,
  questionnaire: `import { Questionnaire, QuestionnaireActions, QuestionnaireChoice, QuestionnaireChoices, QuestionnaireItem, QuestionnaireSubmit, QuestionnaireTitle } from "@/components/ui/questionnaire";`,
  "radio-group": `import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";`,
  resizable: `import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";`,
  sheet: `import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";`,
  sidebar: `import { Sidebar, SidebarContent, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from "@/components/ui/sidebar";`,
  skeleton: `import { Skeleton } from "@/components/ui/skeleton";`,
  slider: `import { Slider } from "@/components/ui/slider";`,
  spinner: `import { Spinner } from "@/components/ui/spinner";`,
  table: `import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";`,
  toast: `import { Button } from "@/components/ui/button";
import { Toaster, toast } from "@/components/ui/toast";`,
  trace: `import { Trace, TraceDescription, TraceLine, TraceTitle } from "@/components/ui/trace";`,
};

export function registeredImportLines(primitives: string[]) {
  const lines: string[] = [];
  const seen = new Set<string>();
  for (const name of primitives) {
    const block = REGISTERED_IMPORTS[name];
    if (!block) continue;
    for (const line of block.split("\n")) {
      if (seen.has(line)) continue;
      seen.add(line);
      lines.push(line);
    }
  }
  return lines;
}

function textAttrs(node: SchemaNode) {
  const className = nodeClassName(node);
  const style = nodeStyle(node);
  const classAttr = className ? ` className=${jsString(className)}` : "";
  const styleAttr = style
    ? ` style={{ ${Object.entries(style)
        .map(([key, value]) => `${key}: ${jsString(String(value))}`)
        .join(", ")} }}`
    : "";
  return `${classAttr}${styleAttr}`;
}

export function emitRegistered(node: SchemaNode, pad: string): string | null {
  if (!REGISTERED_KINDS.has(node.kind)) return null;
  const options = optionList(node.props.text, []);
  const list = (fallback: string[]) => (options.length ? options : fallback);

  switch (node.kind) {
    case "accordion": {
      const items = list(["What is Stencil?", "How do I export?"]);
      const body = items
        .map(
          (item) =>
            `${pad}  <AccordionItem value=${jsString(item)}>\n${pad}    <AccordionTrigger>${jsxText(item)}</AccordionTrigger>\n${pad}    <AccordionContent>Details for this section.</AccordionContent>\n${pad}  </AccordionItem>`,
        )
        .join("\n");
      return `${pad}<Accordion defaultValue={[${jsString(items[0] ?? "")}]}>\n${body}\n${pad}</Accordion>`;
    }
    case "alert":
      return `${pad}<Alert>\n${pad}  <AlertTitle>${jsxText(node.props.title || "Heads up")}</AlertTitle>\n${pad}  <AlertDescription>${jsxText(node.props.text || "You can keep editing this alert.")}</AlertDescription>\n${pad}</Alert>`;
    case "alert-dialog":
      return `${pad}<AlertDialog>\n${pad}  <AlertDialogTrigger render={<Button variant="outline" />}>${jsxText(node.props.label || "Delete item")}</AlertDialogTrigger>\n${pad}  <AlertDialogContent>\n${pad}    <AlertDialogHeader>\n${pad}      <AlertDialogTitle>${jsxText(node.props.title || "Delete this item?")}</AlertDialogTitle>\n${pad}      <AlertDialogDescription>${jsxText(node.props.text || "This cannot be undone.")}</AlertDialogDescription>\n${pad}    </AlertDialogHeader>\n${pad}    <AlertDialogFooter>\n${pad}      <AlertDialogCancel>Cancel</AlertDialogCancel>\n${pad}      <AlertDialogAction>Continue</AlertDialogAction>\n${pad}    </AlertDialogFooter>\n${pad}  </AlertDialogContent>\n${pad}</AlertDialog>`;
    case "aspect-ratio":
      return `${pad}<AspectRatio ratio={16 / 9} className="grid place-items-center rounded-xl bg-muted text-sm">${jsxText(node.props.text || "16:9 preview")}</AspectRatio>`;
    case "attachment":
      return `${pad}<Attachment>\n${pad}  <AttachmentMedia>PDF</AttachmentMedia>\n${pad}  <AttachmentContent>\n${pad}    <AttachmentTitle>${jsxText(node.props.title || "brief.pdf")}</AttachmentTitle>\n${pad}    <AttachmentDescription>${jsxText(node.props.text || "240 KB")}</AttachmentDescription>\n${pad}  </AttachmentContent>\n${pad}</Attachment>`;
    case "bubble":
      return `${pad}<Bubble>\n${pad}  <BubbleContent>${jsxText(node.props.text || "Can you review this?")}</BubbleContent>\n${pad}</Bubble>`;
    case "button-group": {
      const labels = list(["Day", "Week", "Month"]);
      const buttons = labels.map((label) => `${pad}  <Button variant="outline">${jsxText(label)}</Button>`).join("\n");
      return `${pad}<ButtonGroup>\n${buttons}\n${pad}</ButtonGroup>`;
    }
    case "carousel": {
      const slides = list(["Slide one", "Slide two", "Slide three"]);
      const items = slides
        .map((slide) => `${pad}    <CarouselItem>\n${pad}      <div className="grid h-28 place-items-center rounded-xl border bg-card text-sm">${jsxText(slide)}</div>\n${pad}    </CarouselItem>`)
        .join("\n");
      return `${pad}<Carousel className="w-full max-w-sm">\n${pad}  <CarouselContent>\n${items}\n${pad}  </CarouselContent>\n${pad}  <CarouselPrevious />\n${pad}  <CarouselNext />\n${pad}</Carousel>`;
    }
    case "chart":
      return `${pad}<ChartContainer config={{ value: { label: ${jsString(node.props.label || "Value")}, color: "var(--chart-1)" } }} className="h-44 w-full">\n${pad}  <BarChart data={[{ name: "Mon", value: 12 }, { name: "Tue", value: 18 }, { name: "Wed", value: 9 }]}>\n${pad}    <Bar dataKey="value" fill="var(--color-value)" radius={6} />\n${pad}  </BarChart>\n${pad}</ChartContainer>`;
    case "checkbox":
      return `${pad}<label className="flex items-center gap-2 text-sm">\n${pad}  <Checkbox defaultChecked={${node.props.checked ?? true}} />\n${pad}  ${jsxText(node.props.label || "Email me updates")}\n${pad}</label>`;
    case "code-block": {
      const code = node.props.text || "export const ready = true;";
      return `${pad}<CodeBlock>\n${pad}  <CodeBlockHeader>\n${pad}    <CodeBlockTitle>${jsxText(node.props.title || "example.ts")}</CodeBlockTitle>\n${pad}  </CodeBlockHeader>\n${pad}  <CodeBlockCopyButton value=${jsString(code)} />\n${pad}  <CodeBlockContent>${jsxText(code)}</CodeBlockContent>\n${pad}</CodeBlock>`;
    }
    case "collapsible":
      return `${pad}<Collapsible defaultOpen>\n${pad}  <CollapsibleTrigger>${jsxText(node.props.label || "Details")}</CollapsibleTrigger>\n${pad}  <CollapsibleContent>${jsxText(node.props.text || "Hidden until opened.")}</CollapsibleContent>\n${pad}</Collapsible>`;
    case "command": {
      const items = list(["New file", "Open", "Save"])
        .map((item) => `${pad}      <CommandItem>${jsxText(item)}</CommandItem>`)
        .join("\n");
      return `${pad}<Command>\n${pad}  <CommandInput placeholder=${jsString(node.props.placeholder || "Search commands")} />\n${pad}  <CommandList>\n${pad}    <CommandEmpty>No matches.</CommandEmpty>\n${pad}    <CommandGroup heading="Commands">\n${items}\n${pad}    </CommandGroup>\n${pad}  </CommandList>\n${pad}</Command>`;
    }
    case "context-menu": {
      const items = list(["Copy", "Paste", "Delete"])
        .map((item) => `${pad}    <ContextMenuItem>${jsxText(item)}</ContextMenuItem>`)
        .join("\n");
      return `${pad}<ContextMenu>\n${pad}  <ContextMenuTrigger>${jsxText(node.props.label || "Right-click here")}</ContextMenuTrigger>\n${pad}  <ContextMenuContent>\n${items}\n${pad}  </ContextMenuContent>\n${pad}</ContextMenu>`;
    }
    case "direction":
      return `${pad}<DirectionProvider direction="rtl">\n${pad}  <p>${jsxText(node.props.text || "This line follows the reading direction.")}</p>\n${pad}</DirectionProvider>`;
    case "drawer":
      return `${pad}<Drawer>\n${pad}  <DrawerTrigger render={<Button variant="outline" />}>${jsxText(node.props.label || "Open drawer")}</DrawerTrigger>\n${pad}  <DrawerContent>\n${pad}    <DrawerHeader>\n${pad}      <DrawerTitle>${jsxText(node.props.title || "Drawer")}</DrawerTitle>\n${pad}      <DrawerDescription>${jsxText(node.props.text || "Drawer content")}</DrawerDescription>\n${pad}    </DrawerHeader>\n${pad}  </DrawerContent>\n${pad}</Drawer>`;
    case "empty":
      return `${pad}<Empty>\n${pad}  <EmptyHeader>\n${pad}    <EmptyTitle>${jsxText(node.props.title || "No results")}</EmptyTitle>\n${pad}    <EmptyDescription>${jsxText(node.props.text || "Try a different search.")}</EmptyDescription>\n${pad}  </EmptyHeader>\n${pad}</Empty>`;
    case "field":
      return `${pad}<Field>\n${pad}  <FieldLabel>${jsxText(node.props.label || "Email")}</FieldLabel>\n${pad}  <Input placeholder=${jsString(node.props.placeholder || "you@example.com")} />\n${pad}  <FieldDescription>${jsxText(node.props.text || "We'll only use this to reply.")}</FieldDescription>\n${pad}</Field>`;
    case "hover-card":
      return `${pad}<HoverCard>\n${pad}  <HoverCardTrigger>${jsxText(node.props.label || "Hover for details")}</HoverCardTrigger>\n${pad}  <HoverCardContent>\n${pad}    <p>${jsxText(node.props.title || "Stencil")}</p>\n${pad}    <p>${jsxText(node.props.text || "A component workbench.")}</p>\n${pad}  </HoverCardContent>\n${pad}</HoverCard>`;
    case "input-otp":
      return `${pad}<InputOTP maxLength={6}>\n${pad}  <InputOTPGroup>\n${pad}    {[0, 1, 2, 3, 4, 5].map((index) => (\n${pad}      <InputOTPSlot key={index} index={index} />\n${pad}    ))}\n${pad}  </InputOTPGroup>\n${pad}</InputOTP>`;
    case "item":
      return `${pad}<Item variant="outline">\n${pad}  <ItemContent>\n${pad}    <ItemTitle>${jsxText(node.props.title || "Design review")}</ItemTitle>\n${pad}    <ItemDescription>${jsxText(node.props.text || "Tomorrow at 10:00")}</ItemDescription>\n${pad}  </ItemContent>\n${pad}</Item>`;
    case "kbd":
      return `${pad}<Kbd${textAttrs(node)}>${jsxText(node.props.text || "⌘K")}</Kbd>`;
    case "marker":
      return `${pad}<Marker variant="separator"${textAttrs(node)}>\n${pad}  <MarkerContent>${jsxText(node.props.text || "Today")}</MarkerContent>\n${pad}</Marker>`;
    case "menubar": {
      const menus = list(["File", "Edit", "View"])
        .map(
          (menu) =>
            `${pad}  <MenubarMenu>\n${pad}    <MenubarTrigger>${jsxText(menu)}</MenubarTrigger>\n${pad}    <MenubarContent>\n${pad}      <MenubarItem>${jsxText(menu)} action</MenubarItem>\n${pad}    </MenubarContent>\n${pad}  </MenubarMenu>`,
        )
        .join("\n");
      return `${pad}<Menubar>\n${menus}\n${pad}</Menubar>`;
    }
    case "message":
      return `${pad}<Message>\n${pad}  <MessageAvatar>${jsxText((node.props.title || "Ada").slice(0, 1))}</MessageAvatar>\n${pad}  <MessageContent>\n${pad}    <MessageHeader>${jsxText(node.props.title || "Ada")}</MessageHeader>\n${pad}    <Bubble variant="secondary">\n${pad}      <BubbleContent>${jsxText(node.props.text || "The preview is ready.")}</BubbleContent>\n${pad}    </Bubble>\n${pad}  </MessageContent>\n${pad}</Message>`;
    case "message-scroller": {
      const lines = list(["First note", "Second note", "Third note"])
        .map((line) => `${pad}        <MessageScrollerItem>\n${pad}          <p>${jsxText(line)}</p>\n${pad}        </MessageScrollerItem>`)
        .join("\n");
      return `${pad}<MessageScrollerProvider>\n${pad}  <MessageScroller className="h-36">\n${pad}    <MessageScrollerViewport>\n${pad}      <MessageScrollerContent>\n${lines}\n${pad}      </MessageScrollerContent>\n${pad}    </MessageScrollerViewport>\n${pad}  </MessageScroller>\n${pad}</MessageScrollerProvider>`;
    }
    case "native-select": {
      const items = list(["Design", "Code", "Ship"]);
      const optionsJsx = items.map((item) => `${pad}  <NativeSelectOption value=${jsString(item)}>${jsxText(item)}</NativeSelectOption>`).join("\n");
      return `${pad}<NativeSelect defaultValue=${jsString(items[0] ?? "")}>\n${optionsJsx}\n${pad}</NativeSelect>`;
    }
    case "navigation-menu": {
      const items = list(["Docs", "Components", "Templates"])
        .map((item) => `${pad}    <NavigationMenuItem>\n${pad}      <NavigationMenuLink href="#">${jsxText(item)}</NavigationMenuLink>\n${pad}    </NavigationMenuItem>`)
        .join("\n");
      return `${pad}<NavigationMenu>\n${pad}  <NavigationMenuList>\n${items}\n${pad}  </NavigationMenuList>\n${pad}</NavigationMenu>`;
    }
    case "pagination":
      return `${pad}<Pagination>\n${pad}  <PaginationContent>\n${pad}    <PaginationItem>\n${pad}      <PaginationPrevious href="#" />\n${pad}    </PaginationItem>\n${pad}    <PaginationItem>\n${pad}      <PaginationLink href="#" isActive>${node.props.value ?? 2}</PaginationLink>\n${pad}    </PaginationItem>\n${pad}    <PaginationItem>\n${pad}      <PaginationNext href="#" />\n${pad}    </PaginationItem>\n${pad}  </PaginationContent>\n${pad}</Pagination>`;
    case "questionnaire": {
      const choices = list(["Preview", "Production"])
        .map((choice) => `${pad}      <QuestionnaireChoice value=${jsString(choice)}>${jsxText(choice)}</QuestionnaireChoice>`)
        .join("\n");
      return `${pad}<Questionnaire>\n${pad}  <QuestionnaireItem>\n${pad}    <QuestionnaireTitle>${jsxText(node.props.title || "How should this ship?")}</QuestionnaireTitle>\n${pad}    <QuestionnaireChoices>\n${choices}\n${pad}    </QuestionnaireChoices>\n${pad}  </QuestionnaireItem>\n${pad}  <QuestionnaireActions>\n${pad}    <QuestionnaireSubmit />\n${pad}  </QuestionnaireActions>\n${pad}</Questionnaire>`;
    }
    case "radio-group": {
      const items = list(["Small", "Medium", "Large"])
        .map(
          (item) =>
            `${pad}  <label className="flex items-center gap-2 text-sm">\n${pad}    <RadioGroupItem value=${jsString(item)} />\n${pad}    ${jsxText(item)}\n${pad}  </label>`,
        )
        .join("\n");
      return `${pad}<RadioGroup defaultValue=${jsString(list(["Small", "Medium", "Large"])[0] ?? "")}>\n${items}\n${pad}</RadioGroup>`;
    }
    case "resizable": {
      const panes = list(["Left pane", "Right pane"]);
      return `${pad}<ResizablePanelGroup orientation="horizontal" className="min-h-28 rounded-xl border">\n${pad}  <ResizablePanel defaultSize={50}>${jsxText(panes[0] ?? "Left pane")}</ResizablePanel>\n${pad}  <ResizableHandle withHandle />\n${pad}  <ResizablePanel defaultSize={50}>${jsxText(panes[1] ?? "Right pane")}</ResizablePanel>\n${pad}</ResizablePanelGroup>`;
    }
    case "sheet":
      return `${pad}<Sheet>\n${pad}  <SheetTrigger render={<Button variant="outline" />}>${jsxText(node.props.label || "Open sheet")}</SheetTrigger>\n${pad}  <SheetContent>\n${pad}    <SheetHeader>\n${pad}      <SheetTitle>${jsxText(node.props.title || "Sheet")}</SheetTitle>\n${pad}      <SheetDescription>${jsxText(node.props.text || "Sheet content")}</SheetDescription>\n${pad}    </SheetHeader>\n${pad}  </SheetContent>\n${pad}</Sheet>`;
    case "sidebar": {
      const items = list(["Inbox", "Drafts", "Sent"])
        .map((item) => `${pad}        <SidebarMenuItem>\n${pad}          <SidebarMenuButton>${jsxText(item)}</SidebarMenuButton>\n${pad}        </SidebarMenuItem>`)
        .join("\n");
      return `${pad}<SidebarProvider>\n${pad}  <Sidebar collapsible="none">\n${pad}    <SidebarContent>\n${pad}      <SidebarMenu>\n${items}\n${pad}      </SidebarMenu>\n${pad}    </SidebarContent>\n${pad}  </Sidebar>\n${pad}</SidebarProvider>`;
    }
    case "skeleton":
      return `${pad}<div className="grid gap-2">\n${pad}  <Skeleton className="h-4 w-2/3" />\n${pad}  <Skeleton className="h-4 w-full" />\n${pad}  <Skeleton className="h-16 w-full" />\n${pad}</div>`;
    case "slider":
      return `${pad}<Slider defaultValue={[${node.props.value ?? 40}]} />`;
    case "spinner":
      return `${pad}<Spinner />`;
    case "table": {
      const columns = list(["Name", "Status"]);
      const heads = columns.map((column) => `${pad}      <TableHead>${jsxText(column)}</TableHead>`).join("\n");
      const cells = (first: string, second: string) =>
        columns.map((column, index) => `${pad}      <TableCell>${jsxText(index === 0 ? first : second)}</TableCell>`).join("\n");
      return `${pad}<Table>\n${pad}  <TableHeader>\n${pad}    <TableRow>\n${heads}\n${pad}    </TableRow>\n${pad}  </TableHeader>\n${pad}  <TableBody>\n${pad}    <TableRow>\n${cells("Stencil", "Ready")}\n${pad}    </TableRow>\n${pad}  </TableBody>\n${pad}</Table>`;
    }
    case "toast":
      return `${pad}<Toaster>\n${pad}  <Button variant="outline" onClick={() => toast.add({ title: ${jsString(node.props.title || "Saved")}, description: ${jsString(node.props.text || "Your changes are ready.")} })}>\n${pad}    ${jsxText(node.props.label || "Show toast")}\n${pad}  </Button>\n${pad}</Toaster>`;
    case "trace": {
      const steps = list(["Parsed schema", "Rendered preview", "Copied code"])
        .map((step) => `${pad}  <TraceLine>\n${pad}    <TraceTitle>${jsxText(step)}</TraceTitle>\n${pad}    <TraceDescription>Done</TraceDescription>\n${pad}  </TraceLine>`)
        .join("\n");
      return `${pad}<Trace>\n${steps}\n${pad}</Trace>`;
    }
    default:
      return null;
  }
}

export function isAssetDialog(node: SchemaNode): boolean {
  if (node.kind === "asset-grid" || node.props.role === "search") return true;
  return node.children?.some(isAssetDialog) ?? false;
}
