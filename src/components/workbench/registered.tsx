import type { MouseEvent, ReactNode } from "react";
import { Bar, BarChart } from "recharts";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ChartContainer } from "@/components/ui/chart";
import { Checkbox } from "@/components/ui/checkbox";
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import { DirectionProvider } from "@/components/ui/direction";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Input } from "@/components/ui/input";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Item, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item";
import { Kbd } from "@/components/ui/kbd";
import { Marker, MarkerContent } from "@/components/ui/marker";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";
import { Message, MessageAvatar, MessageContent, MessageHeader } from "@/components/ui/message";
import {
  MessageScroller,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireItem,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { Spinner } from "@/components/ui/spinner";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Toaster, toast } from "@/components/ui/toast";
import { Trace, TraceDescription, TraceLine, TraceTitle } from "@/components/ui/trace";
import { nodeClassName } from "@/lib/schema/classes";
import { optionList, REGISTERED_KINDS, type SchemaNode } from "@/lib/schema/types";
import { cn } from "@/lib/utils";

export function isRegisteredKind(kind: SchemaNode["kind"]) {
  return REGISTERED_KINDS.has(kind);
}

function Frame({
  node,
  selected,
  wireframe,
  onSelect,
  className,
  style,
  children,
}: {
  node: SchemaNode;
  selected: boolean;
  wireframe: boolean;
  onSelect: (event: MouseEvent) => void;
  className?: string;
  style?: React.CSSProperties;
  children: ReactNode;
}) {
  return (
    <div
      data-node-id={node.id}
      onClick={onSelect}
      className={cn(
        "min-w-0",
        nodeClassName(node),
        className,
        wireframe && "relative outline outline-1 outline-dashed outline-primary/50",
        selected && "ring-2 ring-primary",
      )}
      style={style}
    >
      {wireframe ? (
        <span className="pointer-events-none absolute top-1 left-1 z-10 rounded bg-primary px-1.5 py-0.5 text-xs text-primary-foreground">
          {node.kind}
        </span>
      ) : null}
      {children}
    </div>
  );
}

const CHART_DATA = [
  { name: "Mon", value: 12 },
  { name: "Tue", value: 18 },
  { name: "Wed", value: 9 },
  { name: "Thu", value: 22 },
];

export function renderRegistered(
  node: SchemaNode,
  kids: ReactNode,
  selected: boolean,
  wireframe: boolean,
  onSelect: (event: MouseEvent) => void,
  style?: React.CSSProperties,
) {
  if (!isRegisteredKind(node.kind)) return null;

  const frame = (children: ReactNode, className?: string) => (
    <Frame node={node} selected={selected} wireframe={wireframe} onSelect={onSelect} className={className} style={style}>
      {children}
      {kids}
    </Frame>
  );

  const options = optionList(node.props.text, []);

  switch (node.kind) {
    case "accordion": {
      const items = options.length ? options : ["What is Stencil?", "How do I export?"];
      return frame(
        <Accordion defaultValue={[items[0]]} className="w-full">
          {items.map((item) => (
            <AccordionItem key={item} value={item}>
              <AccordionTrigger>{item}</AccordionTrigger>
              <AccordionContent>{node.props.text && item === items[0] ? "Open a section to read the answer." : "Details for this section."}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>,
      );
    }
    case "alert":
      return frame(
        <Alert>
          <AlertTitle>{node.props.title || "Heads up"}</AlertTitle>
          <AlertDescription>{node.props.text || "You can keep editing this alert."}</AlertDescription>
        </Alert>,
      );
    case "alert-dialog":
      return frame(
        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="outline" />}>{node.props.label || "Delete item"}</AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>{node.props.title || "Delete this item?"}</AlertDialogTitle>
              <AlertDialogDescription>{node.props.text || "This cannot be undone."}</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction>Continue</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>,
      );
    case "aspect-ratio":
      return frame(
        <AspectRatio ratio={16 / 9} className="grid place-items-center rounded-xl bg-muted text-sm">
          {node.props.text || "16:9 preview"}
        </AspectRatio>,
      );
    case "attachment":
      return frame(
        <Attachment>
          <AttachmentMedia>PDF</AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>{node.props.title || "brief.pdf"}</AttachmentTitle>
            <AttachmentDescription>{node.props.text || "240 KB"}</AttachmentDescription>
          </AttachmentContent>
        </Attachment>,
      );
    case "bubble":
      return frame(
        <Bubble>
          <BubbleContent>{node.props.text || "Can you review this?"}</BubbleContent>
        </Bubble>,
      );
    case "button-group": {
      const labels = options.length ? options : ["Day", "Week", "Month"];
      return frame(
        <ButtonGroup>
          {labels.map((label) => (
            <Button key={label} variant="outline">
              {label}
            </Button>
          ))}
        </ButtonGroup>,
      );
    }
    case "carousel": {
      const slides = options.length ? options : ["Slide one", "Slide two", "Slide three"];
      return frame(
        <Carousel className="w-full max-w-sm">
          <CarouselContent>
            {slides.map((slide) => (
              <CarouselItem key={slide}>
                <div className="grid h-28 place-items-center rounded-xl border bg-card text-sm">{slide}</div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>,
        "px-10",
      );
    }
    case "chart":
      return frame(
        <ChartContainer config={{ value: { label: node.props.label || "Value", color: "var(--chart-1)" } }} className="h-44 w-full">
          <BarChart data={CHART_DATA}>
            <Bar dataKey="value" fill="var(--color-value)" radius={6} />
          </BarChart>
        </ChartContainer>,
      );
    case "checkbox":
      return frame(
        <label className="flex items-center gap-2 text-sm">
          <Checkbox defaultChecked={node.props.checked ?? true} />
          {node.props.label || "Email me updates"}
        </label>,
      );
    case "code-block": {
      const code = node.props.text || "export const ready = true;";
      return frame(
        <CodeBlock>
          <CodeBlockHeader>
            <CodeBlockTitle>{node.props.title || "example.ts"}</CodeBlockTitle>
          </CodeBlockHeader>
          <CodeBlockCopyButton value={code} />
          <CodeBlockContent>{code}</CodeBlockContent>
        </CodeBlock>,
      );
    }
    case "collapsible":
      return frame(
        <Collapsible defaultOpen className="grid gap-2">
          <CollapsibleTrigger className="text-left text-sm font-medium">{node.props.label || "Details"}</CollapsibleTrigger>
          <CollapsibleContent className="text-sm text-muted-foreground">{node.props.text || "Hidden until opened."}</CollapsibleContent>
        </Collapsible>,
      );
    case "command": {
      const items = options.length ? options : ["New file", "Open", "Save"];
      return frame(
        <Command className="rounded-xl border">
          <CommandInput placeholder={node.props.placeholder || "Search commands"} />
          <CommandList>
            <CommandEmpty>No matches.</CommandEmpty>
            <CommandGroup heading="Commands">
              {items.map((item) => (
                <CommandItem key={item}>{item}</CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>,
      );
    }
    case "context-menu": {
      const items = options.length ? options : ["Copy", "Paste", "Delete"];
      return frame(
        <ContextMenu>
          <ContextMenuTrigger className="grid h-24 place-items-center rounded-xl border border-dashed text-sm">
            {node.props.label || "Right-click here"}
          </ContextMenuTrigger>
          <ContextMenuContent>
            {items.map((item) => (
              <ContextMenuItem key={item}>{item}</ContextMenuItem>
            ))}
          </ContextMenuContent>
        </ContextMenu>,
      );
    }
    case "direction":
      return frame(
        <DirectionProvider direction="rtl">
          <p className="rounded-xl border px-3 py-2 text-sm">{node.props.text || "This line follows the reading direction."}</p>
        </DirectionProvider>,
      );
    case "drawer":
      return frame(
        <Drawer>
          <DrawerTrigger render={<Button variant="outline" />}>{node.props.label || "Open drawer"}</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>{node.props.title || "Drawer"}</DrawerTitle>
              <DrawerDescription>{node.props.text || "Drawer content"}</DrawerDescription>
            </DrawerHeader>
          </DrawerContent>
        </Drawer>,
      );
    case "empty":
      return frame(
        <Empty className="border">
          <EmptyHeader>
            <EmptyTitle>{node.props.title || "No results"}</EmptyTitle>
            <EmptyDescription>{node.props.text || "Try a different search."}</EmptyDescription>
          </EmptyHeader>
        </Empty>,
      );
    case "field":
      return frame(
        <Field>
          <FieldLabel>{node.props.label || "Email"}</FieldLabel>
          <Input placeholder={node.props.placeholder || "you@example.com"} />
          <FieldDescription>{node.props.text || "We'll only use this to reply."}</FieldDescription>
        </Field>,
      );
    case "hover-card":
      return frame(
        <HoverCard>
          <HoverCardTrigger className="text-sm underline underline-offset-4">{node.props.label || "Hover for details"}</HoverCardTrigger>
          <HoverCardContent>
            <p className="font-medium">{node.props.title || "Stencil"}</p>
            <p className="text-muted-foreground">{node.props.text || "A component workbench."}</p>
          </HoverCardContent>
        </HoverCard>,
      );
    case "input-otp":
      return frame(
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            {[0, 1, 2, 3, 4, 5].map((index) => (
              <InputOTPSlot key={index} index={index} />
            ))}
          </InputOTPGroup>
        </InputOTP>,
      );
    case "item":
      return frame(
        <Item variant="outline">
          <ItemContent>
            <ItemTitle>{node.props.title || "Design review"}</ItemTitle>
            <ItemDescription>{node.props.text || "Tomorrow at 10:00"}</ItemDescription>
          </ItemContent>
        </Item>,
      );
    case "kbd":
      return frame(<Kbd>{node.props.text || "⌘K"}</Kbd>);
    case "marker":
      return frame(
        <Marker variant="separator">
          <MarkerContent>{node.props.text || "Today"}</MarkerContent>
        </Marker>,
      );
    case "menubar": {
      const menus = options.length ? options : ["File", "Edit", "View"];
      return frame(
        <Menubar>
          {menus.map((menu) => (
            <MenubarMenu key={menu}>
              <MenubarTrigger>{menu}</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>{menu} action</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          ))}
        </Menubar>,
      );
    }
    case "message":
      return frame(
        <Message>
          <MessageAvatar className="size-8 text-xs">{(node.props.title || "A").slice(0, 1)}</MessageAvatar>
          <MessageContent>
            <MessageHeader>{node.props.title || "Ada"}</MessageHeader>
            <Bubble variant="secondary">
              <BubbleContent>{node.props.text || "The preview is ready."}</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>,
      );
    case "message-scroller": {
      const lines = options.length ? options : ["First note", "Second note", "Third note", "Fourth note"];
      return frame(
        <MessageScrollerProvider>
          <MessageScroller className="h-36 rounded-xl border">
            <MessageScrollerViewport>
              <MessageScrollerContent className="gap-2 p-3">
                {lines.map((line) => (
                  <MessageScrollerItem key={line}>
                    <p className="text-sm">{line}</p>
                  </MessageScrollerItem>
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
          </MessageScroller>
        </MessageScrollerProvider>,
      );
    }
    case "native-select": {
      const items = options.length ? options : ["Design", "Code", "Ship"];
      return frame(
        <NativeSelect defaultValue={items[0]} aria-label={node.props.label || "Native select"}>
          {items.map((item) => (
            <NativeSelectOption key={item} value={item}>
              {item}
            </NativeSelectOption>
          ))}
        </NativeSelect>,
      );
    }
    case "navigation-menu": {
      const items = options.length ? options : ["Docs", "Components", "Templates"];
      return frame(
        <NavigationMenu>
          <NavigationMenuList>
            {items.map((item) => (
              <NavigationMenuItem key={item}>
                <NavigationMenuLink href="#">{item}</NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>,
      );
    }
    case "pagination":
      return frame(
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive>
                {node.props.value ?? 2}
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>,
      );
    case "questionnaire": {
      const choices = options.length ? options : ["Preview", "Production"];
      return frame(
        <Questionnaire>
          <QuestionnaireItem name="ship">
            <QuestionnaireTitle>{node.props.title || "How should this ship?"}</QuestionnaireTitle>
            <QuestionnaireChoices>
              {choices.map((choice) => (
                <QuestionnaireChoice key={choice} value={choice}>
                  {choice}
                </QuestionnaireChoice>
              ))}
            </QuestionnaireChoices>
          </QuestionnaireItem>
          <QuestionnaireActions>
            <QuestionnaireSubmit />
          </QuestionnaireActions>
        </Questionnaire>,
      );
    }
    case "radio-group": {
      const items = options.length ? options : ["Small", "Medium", "Large"];
      return frame(
        <RadioGroup defaultValue={items[0]} className="gap-2">
          {items.map((item) => (
            <label key={item} className="flex items-center gap-2 text-sm">
              <RadioGroupItem value={item} />
              {item}
            </label>
          ))}
        </RadioGroup>,
      );
    }
    case "resizable": {
      const panes = options.length >= 2 ? options : ["Left pane", "Right pane"];
      return frame(
        <ResizablePanelGroup orientation="horizontal" className="min-h-28 rounded-xl border">
          <ResizablePanel defaultSize={50}>
            <div className="grid h-full place-items-center p-3 text-sm">{panes[0]}</div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={50}>
            <div className="grid h-full place-items-center p-3 text-sm">{panes[1]}</div>
          </ResizablePanel>
        </ResizablePanelGroup>,
      );
    }
    case "sheet":
      return frame(
        <Sheet>
          <SheetTrigger render={<Button variant="outline" />}>{node.props.label || "Open sheet"}</SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>{node.props.title || "Sheet"}</SheetTitle>
              <SheetDescription>{node.props.text || "Sheet content"}</SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>,
      );
    case "sidebar": {
      const items = options.length ? options : ["Inbox", "Drafts", "Sent"];
      return frame(
        <div className="h-48 overflow-hidden rounded-xl border">
          <SidebarProvider className="min-h-0">
            <Sidebar collapsible="none">
              <SidebarContent>
                <SidebarMenu>
                  {items.map((item) => (
                    <SidebarMenuItem key={item}>
                      <SidebarMenuButton>{item}</SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarContent>
            </Sidebar>
          </SidebarProvider>
        </div>,
      );
    }
    case "skeleton":
      return frame(
        <div className="grid gap-2">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-16 w-full" />
        </div>,
      );
    case "slider":
      return frame(
        <div className="grid gap-2">
          <p className="text-sm">{node.props.label || "Volume"}</p>
          <Slider defaultValue={[node.props.value ?? 40]} />
        </div>,
      );
    case "spinner":
      return frame(
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Spinner />
          {node.props.label || "Loading"}
        </div>,
      );
    case "table": {
      const columns = options.length ? options : ["Name", "Status"];
      return frame(
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((column) => (
                <TableHead key={column}>{column}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              {columns.map((column, index) => (
                <TableCell key={column}>{index === 0 ? "Stencil" : "Ready"}</TableCell>
              ))}
            </TableRow>
            <TableRow>
              {columns.map((column, index) => (
                <TableCell key={column}>{index === 0 ? "Palette" : "Draft"}</TableCell>
              ))}
            </TableRow>
          </TableBody>
        </Table>,
      );
    }
    case "toast":
      return frame(
        <Toaster>
          <Button
            variant="outline"
            onClick={() => {
              toast.add({
                title: node.props.title || "Saved",
                description: node.props.text || "Your changes are ready.",
              });
            }}
          >
            {node.props.label || "Show toast"}
          </Button>
        </Toaster>,
      );
    case "trace": {
      const steps = options.length ? options : ["Parsed schema", "Rendered preview", "Copied code"];
      return frame(
        <Trace>
          {steps.map((step, index) => (
            <TraceLine key={step} status={index === steps.length - 1 ? "running" : undefined}>
              <TraceTitle>{step}</TraceTitle>
              <TraceDescription>{index === steps.length - 1 ? "Now" : "Done"}</TraceDescription>
            </TraceLine>
          ))}
        </Trace>,
      );
    }
    default:
      return null;
  }
}
