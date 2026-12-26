import { s as __toESM } from "../_runtime.mjs";
import { A as ComboboxTrigger$1, B as useRender, C as ComboboxItem$1, D as ComboboxList$1, E as ComboboxPortal, G as require_react, O as ComboboxClear$1, S as ComboboxEmpty$1, T as ComboboxPositioner, V as mergeProps, W as require_jsx_runtime, _ as MenuPortal, a as ProgressIndicator$1, b as ComboboxItemIndicator, c as PopoverTitle$1, d as PopoverPortal, f as PopoverTrigger$1, g as MenuPositioner, h as MenuRoot, i as ProgressValue$1, k as ComboboxInput$1, l as PopoverPopup, m as MenuTrigger, n as Toggle$1, o as ProgressTrack$1, p as PopoverRoot, r as ProgressLabel$1, s as ProgressRoot, t as ToggleGroup$1, u as PopoverPositioner, v as MenuPopup, w as ComboboxPopup, x as ComboboxRoot, y as MenuItem } from "../_libs/@base-ui/react+[...].mjs";
import { t as require_tabler_icons_react } from "../_libs/tabler__icons-react.mjs";
import { n as toast, t as Toaster } from "../_libs/sonner.mjs";
import { n as AvatarFallback$1, o as Slot, r as AvatarImage$1, t as Avatar$1 } from "../_libs/@radix-ui/react-avatar+[...].mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { t as cn$1 } from "../_libs/cn.mjs";
import { n as getDefaultClassNames, t as DayPicker } from "../_libs/react-day-picker.mjs";
import { a as DialogOverlay$1, i as DialogDescription$1, n as DialogClose, o as DialogPortal, r as DialogContent$1, s as DialogTitle$1, t as Dialog$1 } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { t as Label$1 } from "../_libs/radix-ui__react-label.mjs";
import { i as ScrollAreaViewport, n as ScrollAreaScrollbar, r as ScrollAreaThumb, t as ScrollArea$1 } from "../_libs/@radix-ui/react-scroll-area+[...].mjs";
import { a as SelectItemIndicator, c as SelectTrigger$1, i as SelectItem$1, l as SelectValue$1, n as SelectContent$1, o as SelectItemText, r as SelectIcon, s as SelectPortal, t as Select$1, u as SelectViewport } from "../_libs/@radix-ui/react-select+[...].mjs";
import { t as Separator$1 } from "../_libs/radix-ui__react-separator.mjs";
import { n as SwitchThumb, t as Switch$1 } from "../_libs/radix-ui__react-switch.mjs";
import { i as TabsTrigger$1, n as TabsContent$1, r as TabsList$1, t as Tabs$1 } from "../_libs/radix-ui__react-tabs.mjs";
import { a as TooltipTrigger$1, i as TooltipProvider$1, n as TooltipContent$1, r as TooltipPortal, t as Tooltip$1 } from "../_libs/radix-ui__react-tooltip.mjs";
import { t as create } from "../_libs/zustand.mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-Dji0SP1S.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_tabler_icons_react = require_tabler_icons_react();
var import_jsx_runtime = require_jsx_runtime();
var TOKEN = /(\/\/.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b(?:import|from|export|function|const|let|return|if|else|interface|type|async|await|null|true|false|new|void)\b)/gm;
function parts(line) {
	const chunks = [];
	let last = 0;
	for (const match of line.matchAll(TOKEN)) {
		const index = match.index ?? 0;
		if (index > last) chunks.push({
			text: line.slice(last, index),
			kind: "plain"
		});
		const text = match[0];
		const kind = text.startsWith("//") ? "comment" : text.startsWith("\"") || text.startsWith("'") || text.startsWith("`") ? "string" : "keyword";
		chunks.push({
			text,
			kind
		});
		last = index + text.length;
	}
	if (last < line.length) chunks.push({
		text: line.slice(last),
		kind: "plain"
	});
	return chunks;
}
function HighlightedCode({ code }) {
	const lines = code.split("\n");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
		className: "min-w-max font-mono text-xs leading-relaxed text-foreground",
		children: lines.map((line, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "w-10 shrink-0 pr-3 text-right text-muted-foreground tabular-nums select-none",
				children: index + 1
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: parts(line).length === 0 ? " " : parts(line).map((part, partIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: part.kind === "keyword" ? "text-primary" : part.kind === "string" ? "text-foreground" : part.kind === "comment" ? "text-muted-foreground" : void 0,
				children: part.text || " "
			}, partIndex)) })]
		}, index))
	});
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function Avatar({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar$1, {
		className: cn("relative flex size-10 shrink-0 overflow-hidden rounded-lg bg-muted", className),
		...props
	});
}
function AvatarImage({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarImage$1, {
		className: cn("aspect-square size-full object-cover", className),
		...props
	});
}
function AvatarFallback({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFallback$1, {
		className: cn("flex size-full items-center justify-center bg-secondary text-secondary-foreground", className),
		...props
	});
}
var badgeVariants = cva("inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium", {
	variants: { variant: {
		default: "border-transparent bg-primary text-primary-foreground",
		secondary: "border-transparent bg-secondary text-secondary-foreground",
		outline: "border-border text-foreground",
		destructive: "border-transparent bg-destructive text-destructive-foreground"
	} },
	defaultVariants: { variant: "default" }
});
function Badge({ className, variant, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn(badgeVariants({ variant }), className),
		...props
	});
}
function Breadcrumb({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		"aria-label": "breadcrumb",
		"data-slot": "breadcrumb",
		className: cn$1(className),
		...props
	});
}
function BreadcrumbList({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
		"data-slot": "breadcrumb-list",
		className: cn$1("flex flex-wrap items-center gap-1.5 text-sm wrap-break-word text-muted-foreground sm:gap-2.5", className),
		...props
	});
}
function BreadcrumbItem({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
		"data-slot": "breadcrumb-item",
		className: cn$1("inline-flex items-center gap-1.5", className),
		...props
	});
}
function BreadcrumbLink({ className, render, ...props }) {
	return useRender({
		defaultTagName: "a",
		props: mergeProps({ className: cn$1("transition-colors hover:text-foreground", className) }, props),
		render,
		state: { slot: "breadcrumb-link" }
	});
}
function BreadcrumbPage({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"data-slot": "breadcrumb-page",
		role: "link",
		"aria-disabled": "true",
		"aria-current": "page",
		className: cn$1("font-normal text-foreground", className),
		...props
	});
}
function BreadcrumbSeparator({ children, className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
		"data-slot": "breadcrumb-separator",
		role: "presentation",
		"aria-hidden": "true",
		className: cn$1("[&>svg]:size-3.5", className),
		...props,
		children: children ?? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_tabler_icons_react.IconChevronRight, {})
	});
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground hover:bg-primary/90",
			secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
			outline: "border border-border bg-card text-foreground hover:bg-muted",
			ghost: "text-foreground hover:bg-muted",
			destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-10 px-4",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-11 rounded-md px-5",
			icon: "size-11"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function Button({ className, variant, size, asChild = false, type = "button", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size
		}), className),
		type: asChild ? void 0 : type,
		...props
	});
}
function Calendar({ className, classNames, showOutsideDays = true, captionLayout = "label", buttonVariant = "ghost", locale, formatters, components, ...props }) {
	const defaultClassNames = getDefaultClassNames();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DayPicker, {
		showOutsideDays,
		className: cn$1("group/calendar bg-background p-3 [--cell-radius:var(--radius-4xl)] [--cell-size:--spacing(8)] in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent", String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`, String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`, className),
		captionLayout,
		locale,
		formatters: {
			formatMonthDropdown: (date) => date.toLocaleString(locale?.code, { month: "short" }),
			...formatters
		},
		classNames: {
			root: cn$1("w-fit", defaultClassNames.root),
			months: cn$1("relative flex flex-col gap-4 md:flex-row", defaultClassNames.months),
			month: cn$1("flex w-full flex-col gap-4", defaultClassNames.month),
			nav: cn$1("absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1", defaultClassNames.nav),
			button_previous: cn$1(buttonVariants({ variant: buttonVariant }), "size-(--cell-size) p-0 select-none aria-disabled:opacity-50", defaultClassNames.button_previous),
			button_next: cn$1(buttonVariants({ variant: buttonVariant }), "size-(--cell-size) p-0 select-none aria-disabled:opacity-50", defaultClassNames.button_next),
			month_caption: cn$1("flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)", defaultClassNames.month_caption),
			dropdowns: cn$1("flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium", defaultClassNames.dropdowns),
			dropdown_root: cn$1("relative rounded-(--cell-radius)", defaultClassNames.dropdown_root),
			dropdown: cn$1("absolute inset-0 bg-popover opacity-0", defaultClassNames.dropdown),
			caption_label: cn$1("font-medium select-none", captionLayout === "label" ? "text-sm" : "flex items-center gap-1 rounded-(--cell-radius) text-sm [&>svg]:size-3.5 [&>svg]:text-muted-foreground", defaultClassNames.caption_label),
			month_grid: cn$1("w-full border-collapse", defaultClassNames.month_grid),
			weekdays: cn$1("flex", defaultClassNames.weekdays),
			weekday: cn$1("flex-1 rounded-(--cell-radius) text-[0.8rem] font-normal text-muted-foreground select-none", defaultClassNames.weekday),
			week: cn$1("mt-2 flex w-full", defaultClassNames.week),
			week_number_header: cn$1("w-(--cell-size) select-none", defaultClassNames.week_number_header),
			week_number: cn$1("text-[0.8rem] text-muted-foreground select-none", defaultClassNames.week_number),
			day: cn$1("group/day relative aspect-square h-full w-full rounded-(--cell-radius) p-0 text-center select-none [&:last-child[data-selected=true]_button]:rounded-r-(--cell-radius)", props.showWeekNumber ? "[&:nth-child(2)[data-selected=true]_button]:rounded-l-(--cell-radius)" : "[&:first-child[data-selected=true]_button]:rounded-l-(--cell-radius)", defaultClassNames.day),
			range_start: cn$1("relative isolate z-0 rounded-l-(--cell-radius) bg-muted after:absolute after:inset-y-0 after:right-0 after:w-4 after:bg-muted", defaultClassNames.range_start),
			range_middle: cn$1("rounded-none", defaultClassNames.range_middle),
			range_end: cn$1("relative isolate z-0 rounded-r-(--cell-radius) bg-muted after:absolute after:inset-y-0 after:left-0 after:w-4 after:bg-muted", defaultClassNames.range_end),
			today: cn$1("rounded-(--cell-radius) bg-muted text-foreground data-[selected=true]:rounded-none", defaultClassNames.today),
			outside: cn$1("text-muted-foreground aria-selected:text-muted-foreground", defaultClassNames.outside),
			disabled: cn$1("text-muted-foreground opacity-50", defaultClassNames.disabled),
			hidden: cn$1("invisible", defaultClassNames.hidden),
			...classNames
		},
		components: {
			Root: ({ className, rootRef, ...props }) => {
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"data-slot": "calendar",
					ref: rootRef,
					className: cn$1(className),
					...props
				});
			},
			Chevron: ({ className, orientation, ...props }) => {
				if (orientation === "left") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_tabler_icons_react.IconChevronLeft, {
					className: cn$1("size-4", className),
					...props
				});
				if (orientation === "right") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_tabler_icons_react.IconChevronRight, {
					className: cn$1("size-4", className),
					...props
				});
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_tabler_icons_react.IconChevronDown, {
					className: cn$1("size-4", className),
					...props
				});
			},
			DayButton: ({ ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDayButton, {
				locale,
				...props
			}),
			WeekNumber: ({ children, ...props }) => {
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					...props,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex size-(--cell-size) items-center justify-center text-center",
						children
					})
				});
			},
			...components
		},
		...props
	});
}
function CalendarDayButton({ className, day, modifiers, locale, ...props }) {
	const defaultClassNames = getDefaultClassNames();
	const ref = import_react.useRef(null);
	import_react.useEffect(() => {
		if (modifiers.focused) ref.current?.focus();
	}, [modifiers.focused]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		variant: "ghost",
		size: "icon",
		"data-day": day.date.toLocaleDateString(locale?.code),
		"data-selected-single": modifiers.selected && !modifiers.range_start && !modifiers.range_end && !modifiers.range_middle,
		"data-range-start": modifiers.range_start,
		"data-range-end": modifiers.range_end,
		"data-range-middle": modifiers.range_middle,
		className: cn$1("relative isolate z-10 flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 border-0 leading-none font-normal group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:border-ring group-data-[focused=true]/day:ring-[3px] group-data-[focused=true]/day:ring-ring/50 data-[range-end=true]:rounded-(--cell-radius) data-[range-end=true]:rounded-r-(--cell-radius) data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-middle=true]:rounded-none data-[range-middle=true]:bg-muted data-[range-middle=true]:text-foreground data-[range-start=true]:rounded-(--cell-radius) data-[range-start=true]:rounded-l-(--cell-radius) data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground dark:hover:text-foreground [&>span]:text-xs [&>span]:opacity-70", defaultClassNames.day, className),
		...props
	});
}
function Card({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("rounded-xl border border-border bg-card text-card-foreground shadow-lift", className),
		...props
	});
}
function Input({ className, type = "text", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		type,
		className: cn("flex h-11 w-full rounded-md border border-input bg-card px-3 text-sm text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50", className),
		...props
	});
}
function Textarea({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		"data-slot": "textarea",
		className: cn$1("flex field-sizing-content min-h-16 w-full resize-none rounded-2xl border border-transparent bg-input/50 px-3 py-3 text-base transition-[color,box-shadow,background-color] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40", className),
		...props
	});
}
function InputGroup({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-slot": "input-group",
		role: "group",
		className: cn$1("group/input-group relative flex h-9 w-full min-w-0 items-center rounded-4xl border border-transparent bg-input/50 transition-[color,box-shadow,background-color] outline-none in-data-[slot=combobox-content]:focus-within:border-inherit in-data-[slot=combobox-content]:focus-within:ring-0 has-data-[align=block-end]:rounded-3xl has-data-[align=block-start]:rounded-3xl has-[textarea]:rounded-2xl has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>textarea]:h-auto has-[[data-slot=input-group-control]:focus-visible]:[&:not(:has([popover]_[data-slot=input-group-control]:focus-visible))]:border-ring has-[[data-slot=input-group-control]:focus-visible]:[&:not(:has([popover]_[data-slot=input-group-control]:focus-visible))]:ring-3 has-[[data-slot=input-group-control]:focus-visible]:[&:not(:has([popover]_[data-slot=input-group-control]:focus-visible))]:ring-ring/30 has-[[data-slot][aria-invalid=true]]:[&:not(:has([popover]_[data-slot][aria-invalid=true]))]:border-destructive has-[[data-slot][aria-invalid=true]]:[&:not(:has([popover]_[data-slot][aria-invalid=true]))]:ring-3 has-[[data-slot][aria-invalid=true]]:[&:not(:has([popover]_[data-slot][aria-invalid=true]))]:ring-destructive/20 dark:has-[[data-slot][aria-invalid=true]]:[&:not(:has([popover]_[data-slot][aria-invalid=true]))]:ring-destructive/40 has-[>[data-align=block-end]]:[&>input]:pt-3 has-[>[data-align=block-start]]:[&>input]:pb-3 has-[>[data-align=inline-end]]:[&>input]:pr-1.5 has-[>[data-align=inline-start]]:[&>input]:pl-1.5", className),
		...props
	});
}
var inputGroupAddonVariants = cva("flex h-auto cursor-text items-center justify-center gap-2 py-2 text-sm font-medium text-muted-foreground select-none group-data-[disabled=true]/input-group:opacity-50 **:data-[slot=kbd]:rounded-3xl **:data-[slot=kbd]:bg-muted-foreground/10 **:data-[slot=kbd]:px-1.5 [&>svg:not([class*='size-'])]:size-4", {
	variants: { align: {
		"inline-start": "order-first pl-3 has-[>button]:-ml-1 has-[>kbd]:-ml-1",
		"inline-end": "order-last pr-3 has-[>button]:-mr-1 has-[>kbd]:-mr-1",
		"block-start": "order-first w-full justify-start px-3 pt-3 group-has-[>input]/input-group:pt-3.5 [.border-b]:pb-3.5",
		"block-end": "order-last w-full justify-start px-3 pb-3 group-has-[>input]/input-group:pb-3.5 [.border-t]:pt-3.5"
	} },
	defaultVariants: { align: "inline-start" }
});
function InputGroupAddon({ className, align = "inline-start", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "group",
		"data-slot": "input-group-addon",
		"data-align": align,
		className: cn$1(inputGroupAddonVariants({ align }), className),
		onClick: (e) => {
			if (e.target.closest("button")) return;
			e.currentTarget.parentElement?.querySelector("input")?.focus();
		},
		...props
	});
}
var inputGroupButtonVariants = cva("flex items-center gap-2 rounded-4xl text-sm shadow-none", {
	variants: { size: {
		xs: "h-6 gap-1 rounded-xl px-1.5 [&>svg:not([class*='size-'])]:size-3.5",
		sm: "",
		"icon-xs": "size-6 rounded-xl p-0 has-[>svg]:p-0",
		"icon-sm": "size-8 p-0 has-[>svg]:p-0"
	} },
	defaultVariants: { size: "xs" }
});
function InputGroupButton({ className, type = "button", variant = "ghost", size = "xs", render, children, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		type,
		"data-size": size,
		variant,
		className: cn$1(inputGroupButtonVariants({ size }), className),
		asChild: Boolean(render),
		...props,
		children: render ?? children
	});
}
function InputGroupText({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn$1("flex items-center gap-2 text-sm text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4", className),
		...props
	});
}
function InputGroupInput({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
		"data-slot": "input-group-control",
		className: cn$1("flex-1 rounded-none border-0 bg-transparent shadow-none ring-0 focus-visible:ring-0 aria-invalid:ring-0 dark:bg-transparent", className),
		...props
	});
}
var Combobox = ComboboxRoot;
function ComboboxTrigger({ className, children, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ComboboxTrigger$1, {
		"data-slot": "combobox-trigger",
		className: cn$1("[&_svg:not([class*='size-'])]:size-4", className),
		...props,
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_tabler_icons_react.IconChevronDown, { className: "pointer-events-none size-4 text-muted-foreground" })]
	});
}
function ComboboxClear({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComboboxClear$1, {
		"data-slot": "combobox-clear",
		render: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputGroupButton, {
			variant: "ghost",
			size: "icon-xs"
		}),
		className: cn$1(className),
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_tabler_icons_react.IconX, { className: "pointer-events-none" })
	});
}
function ComboboxInput({ className, children, disabled = false, showTrigger = true, showClear = false, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(InputGroup, {
		className: cn$1("w-auto", className),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComboboxInput$1, {
				render: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputGroupInput, { disabled }),
				...props
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(InputGroupAddon, {
				align: "inline-end",
				children: [showTrigger && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputGroupButton, {
					size: "icon-xs",
					variant: "ghost",
					render: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComboboxTrigger, {}),
					"data-slot": "input-group-button",
					className: "group-has-data-[slot=combobox-clear]/input-group:hidden data-pressed:bg-transparent",
					disabled
				}), showClear && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComboboxClear, { disabled })]
			}),
			children
		]
	});
}
function ComboboxContent({ className, side = "bottom", sideOffset = 6, align = "start", alignOffset = 0, anchor, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComboboxPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComboboxPositioner, {
		side,
		sideOffset,
		align,
		alignOffset,
		anchor,
		className: "isolate z-50",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComboboxPopup, {
			"data-slot": "combobox-content",
			"data-chips": !!anchor,
			className: cn$1("group/combobox-content relative max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) min-w-[calc(var(--anchor-width)+--spacing(7))] origin-(--transform-origin) overflow-hidden rounded-3xl bg-popover text-popover-foreground shadow-lg ring-1 ring-foreground/5 duration-100 data-[chips=true]:min-w-(--anchor-width) data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 *:data-[slot=input-group]:m-1.5 *:data-[slot=input-group]:mb-0 *:data-[slot=input-group]:h-8 *:data-[slot=input-group]:border-input/30 *:data-[slot=input-group]:bg-input/50 *:data-[slot=input-group]:shadow-none dark:ring-foreground/10 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className),
			...props
		})
	}) });
}
function ComboboxList({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComboboxList$1, {
		"data-slot": "combobox-list",
		className: cn$1("no-scrollbar max-h-[min(calc(--spacing(72)---spacing(9)),calc(var(--available-height)---spacing(9)))] scroll-py-1.5 overflow-y-auto overscroll-contain p-1.5 data-empty:p-0", className),
		...props
	});
}
function ComboboxItem({ className, children, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ComboboxItem$1, {
		"data-slot": "combobox-item",
		className: cn$1("relative flex w-full cursor-default items-center gap-2.5 rounded-2xl py-2 pr-8 pl-3 text-sm font-medium outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground not-data-[variant=destructive]:data-highlighted:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className),
		...props,
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComboboxItemIndicator, {
			render: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "pointer-events-none absolute right-2 flex size-4 items-center justify-center" }),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_tabler_icons_react.IconCheck, { className: "pointer-events-none" })
		})]
	});
}
function ComboboxEmpty({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComboboxEmpty$1, {
		"data-slot": "combobox-empty",
		className: cn$1("hidden w-full justify-center py-2 text-center text-sm text-muted-foreground group-data-empty/combobox-content:flex", className),
		...props
	});
}
var Dialog = Dialog$1;
function DialogOverlay({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
		className: cn("fixed inset-0 z-50 bg-foreground/40", className),
		...props
	});
}
function DialogContent({ className, children, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
		className: cn("fixed inset-x-4 top-12 z-50 mx-auto grid max-h-dvh w-full max-w-lg gap-4 overflow-y-auto rounded-xl border border-border bg-card p-5 text-card-foreground shadow-lift", className),
		...props,
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
			className: "absolute top-3 right-3 inline-flex size-11 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_tabler_icons_react.IconX, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: "Close"
			})]
		})]
	})] });
}
function DialogHeader({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("flex flex-col gap-1 pr-10", className),
		...props
	});
}
function DialogTitle({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
		className: cn("text-base font-semibold text-balance", className),
		...props
	});
}
function DialogDescription({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
		className: cn("text-sm text-muted-foreground text-pretty", className),
		...props
	});
}
function DropdownMenu({ ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuRoot, {
		"data-slot": "dropdown-menu",
		...props
	});
}
function DropdownMenuTrigger({ ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuTrigger, {
		"data-slot": "dropdown-menu-trigger",
		...props
	});
}
function DropdownMenuContent({ align = "start", alignOffset = 0, side = "bottom", sideOffset = 4, className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuPositioner, {
		className: "isolate z-50 outline-none",
		align,
		alignOffset,
		side,
		sideOffset,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuPopup, {
			"data-slot": "dropdown-menu-content",
			className: cn$1("z-50 max-h-(--available-height) w-(--anchor-width) min-w-48 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-3xl bg-popover p-1.5 text-popover-foreground shadow-lg ring-1 ring-foreground/5 duration-100 outline-none data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 dark:ring-foreground/10 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:overflow-hidden data-closed:fade-out-0 data-closed:zoom-out-95", className),
			...props
		})
	}) });
}
function DropdownMenuItem({ className, inset, variant = "default", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuItem, {
		"data-slot": "dropdown-menu-item",
		"data-inset": inset,
		"data-variant": variant,
		className: cn$1("group/dropdown-menu-item relative flex cursor-default items-center gap-2.5 rounded-2xl px-3 py-2 text-sm font-medium outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-inset:pl-9.5 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-[variant=destructive]:*:[svg]:text-destructive", className),
		...props
	});
}
function Label({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label$1, {
		className: cn("text-xs font-medium text-muted-foreground", className),
		...props
	});
}
function Popover({ ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverRoot, {
		"data-slot": "popover",
		...props
	});
}
function PopoverTrigger({ ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger$1, {
		"data-slot": "popover-trigger",
		...props
	});
}
function PopoverContent({ className, align = "center", alignOffset = 0, side = "bottom", sideOffset = 4, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverPositioner, {
		align,
		alignOffset,
		side,
		sideOffset,
		className: "isolate z-50",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverPopup, {
			"data-slot": "popover-content",
			className: cn$1("z-50 flex w-72 origin-(--transform-origin) flex-col gap-4 rounded-3xl bg-popover p-4 text-sm text-popover-foreground shadow-lg ring-1 ring-foreground/5 outline-hidden duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 dark:ring-foreground/10 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", className),
			...props
		})
	}) });
}
function PopoverHeader({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-slot": "popover-header",
		className: cn$1("flex flex-col gap-1 text-sm", className),
		...props
	});
}
function PopoverTitle({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTitle$1, {
		"data-slot": "popover-title",
		className: cn$1("text-base font-medium", className),
		...props
	});
}
function Progress({ className, children, value, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ProgressRoot, {
		value,
		"data-slot": "progress",
		className: cn$1("flex flex-wrap gap-3", className),
		...props,
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressTrack, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressIndicator, {}) })]
	});
}
function ProgressTrack({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressTrack$1, {
		className: cn$1("relative flex h-3 w-full items-center overflow-x-hidden rounded-full bg-muted", className),
		"data-slot": "progress-track",
		...props
	});
}
function ProgressIndicator({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressIndicator$1, {
		"data-slot": "progress-indicator",
		className: cn$1("h-full bg-primary transition-all", className),
		...props
	});
}
function ProgressLabel({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressLabel$1, {
		className: cn$1("text-sm font-medium", className),
		"data-slot": "progress-label",
		...props
	});
}
function ProgressValue({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressValue$1, {
		className: cn$1("ml-auto text-sm text-muted-foreground tabular-nums", className),
		"data-slot": "progress-value",
		...props
	});
}
function ScrollArea({ className, children, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ScrollArea$1, {
		className: cn("relative overflow-hidden", className),
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollAreaViewport, {
			className: "size-full rounded-[inherit]",
			children
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollAreaScrollbar, {
			orientation: "vertical",
			className: "flex w-2.5 touch-none p-0.5 select-none",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollAreaThumb, { className: "relative flex-1 rounded-full bg-border" })
		})]
	});
}
var Select = Select$1;
var SelectValue = SelectValue$1;
function SelectTrigger({ className, children, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectTrigger$1, {
		className: cn("flex h-11 w-full items-center justify-between gap-2 rounded-md border border-input bg-card px-3 text-sm text-foreground shadow-sm focus:outline-none focus:ring-2 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50", className),
		...props,
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectIcon, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_tabler_icons_react.IconChevronDown, { className: "size-4 text-muted-foreground" })
		})]
	});
}
function SelectContent({ className, children, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent$1, {
		className: cn("z-50 max-h-72 overflow-hidden rounded-md border border-border bg-card text-card-foreground shadow-lift", className),
		position: "popper",
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectViewport, {
			className: "p-1",
			children
		})
	}) });
}
function SelectItem({ className, children, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem$1, {
		className: cn("relative flex min-h-11 cursor-pointer items-center rounded-sm pr-8 pl-2 text-sm outline-none focus:bg-muted data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "absolute right-2 flex size-4 items-center justify-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_tabler_icons_react.IconCheck, { className: "size-4" }) })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemText, { children })]
	});
}
function Separator({ className, orientation = "horizontal", decorative = true, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator$1, {
		decorative,
		orientation,
		className: cn("shrink-0 bg-border", orientation === "horizontal" ? "h-px w-full" : "h-full w-px", className),
		...props
	});
}
function Switch({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch$1, {
		className: cn("peer inline-flex h-6 w-11 shrink-0 items-center rounded-full border border-border bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary", className),
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchThumb, { className: cn("pointer-events-none block size-5 rounded-full bg-card shadow-lift transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0.5") })
	});
}
function Tabs({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs$1, {
		className: cn("flex flex-col", className),
		...props
	});
}
function TabsList({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsList$1, {
		className: cn("inline-flex h-11 items-center gap-1 rounded-lg bg-muted p-1", className),
		...props
	});
}
function TabsTrigger({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger$1, {
		className: cn("inline-flex h-9 items-center justify-center rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-lift", className),
		...props
	});
}
function TabsContent({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent$1, {
		className: cn("min-h-0 outline-none", className),
		...props
	});
}
var toggleVariants = cva("group/toggle inline-flex items-center justify-center gap-1 rounded-3xl text-sm font-medium whitespace-nowrap transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 aria-pressed:bg-muted dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", {
	variants: {
		variant: {
			default: "bg-transparent",
			outline: "border border-input bg-transparent hover:bg-muted"
		},
		size: {
			default: "h-9 min-w-9 px-3 has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5",
			sm: "h-8 min-w-8 px-3 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
			lg: "h-10 min-w-10 px-4 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function Toggle({ className, variant = "default", size = "default", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle$1, {
		"data-slot": "toggle",
		className: cn$1(toggleVariants({
			variant,
			size,
			className
		})),
		...props
	});
}
var ToggleGroupContext = import_react.createContext({
	size: "default",
	variant: "default",
	spacing: 2,
	orientation: "horizontal"
});
function ToggleGroup({ className, variant, size, spacing = 2, orientation = "horizontal", children, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleGroup$1, {
		"data-slot": "toggle-group",
		"data-variant": variant,
		"data-size": size,
		"data-spacing": spacing,
		"data-orientation": orientation,
		style: { "--gap": spacing },
		className: cn$1("group/toggle-group flex w-fit flex-row items-center gap-[--spacing(var(--gap))] data-[spacing=0]:data-[variant=outline]:rounded-3xl data-vertical:flex-col data-vertical:items-stretch", className),
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleGroupContext.Provider, {
			value: {
				variant,
				size,
				spacing,
				orientation
			},
			children
		})
	});
}
function ToggleGroupItem({ className, children, variant = "default", size = "default", ...props }) {
	const context = import_react.useContext(ToggleGroupContext);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle$1, {
		"data-slot": "toggle-group-item",
		"data-variant": context.variant || variant,
		"data-size": context.size || size,
		"data-spacing": context.spacing,
		className: cn$1("shrink-0 group-data-[spacing=0]/toggle-group:rounded-none group-data-[spacing=0]/toggle-group:px-3 group-data-[spacing=0]/toggle-group:shadow-none focus:z-10 focus-visible:z-10 group-data-[spacing=0]/toggle-group:has-data-[icon=inline-end]:pr-2.5 group-data-[spacing=0]/toggle-group:has-data-[icon=inline-start]:pl-2.5 group-data-horizontal/toggle-group:data-[spacing=0]:first:rounded-l-3xl group-data-vertical/toggle-group:data-[spacing=0]:first:rounded-t-3xl group-data-horizontal/toggle-group:data-[spacing=0]:last:rounded-r-3xl group-data-vertical/toggle-group:data-[spacing=0]:last:rounded-b-3xl data-[state=on]:bg-muted group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:border-l-0 group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:border-t-0 group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-l group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-t", toggleVariants({
			variant: context.variant || variant,
			size: context.size || size
		}), className),
		...props,
		children
	});
}
var TooltipProvider = TooltipProvider$1;
var Tooltip = Tooltip$1;
var TooltipTrigger = TooltipTrigger$1;
function TooltipContent({ className, sideOffset = 6, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContent$1, {
		sideOffset,
		className: cn("z-50 rounded-md bg-foreground px-2 py-1 text-xs text-background shadow-lift", className),
		...props
	}) });
}
var GAP = {
	0: "gap-0",
	1: "gap-1",
	2: "gap-2",
	3: "gap-3",
	4: "gap-4",
	5: "gap-5",
	6: "gap-6",
	8: "gap-8"
};
var PAD = {
	0: "p-0",
	1: "p-1",
	2: "p-2",
	3: "p-3",
	4: "p-4",
	5: "p-5",
	6: "p-6",
	8: "p-8"
};
var COLS = {
	1: "grid-cols-1",
	2: "grid-cols-2",
	3: "grid-cols-3",
	4: "grid-cols-4",
	5: "grid-cols-5",
	6: "grid-cols-6"
};
function scale(value, fallback) {
	if (value === 0 || value === 1 || value === 2 || value === 3 || value === 4 || value === 5 || value === 6 || value === 8) return value;
	return fallback;
}
function nodeClassName(node) {
	const p = node.props;
	const classes = [];
	if (node.kind === "row") {
		classes.push(p.stackOnMobile ? "flex flex-col sm:flex-row" : "flex flex-row");
		if (p.wrap || p.stackOnMobile) classes.push("flex-wrap");
	}
	if (node.kind === "column") classes.push("flex flex-col");
	if (node.kind === "grid" || node.kind === "asset-grid") {
		const cols = Math.min(6, Math.max(1, p.columns ?? (node.kind === "asset-grid" ? 4 : 2)));
		classes.push("grid", COLS[cols] ?? "grid-cols-2");
	}
	if (node.kind === "row" || node.kind === "column" || node.kind === "grid" || node.kind === "asset-grid" || node.kind === "card") classes.push(GAP[scale(p.gap, node.kind === "asset-grid" ? 2 : 3)]);
	if (p.align === "start") classes.push("items-start");
	if (p.align === "center") classes.push("items-center");
	if (p.align === "end") classes.push("items-end");
	if (p.align === "stretch") classes.push("items-stretch");
	if (p.justify === "start") classes.push("justify-start");
	if (p.justify === "center") classes.push("justify-center");
	if (p.justify === "end") classes.push("justify-end");
	if (p.justify === "between") classes.push("justify-between");
	if ((node.kind === "column" || node.kind === "row") && p.align === "center" && p.justify === "center") classes.push("text-center");
	if (p.padding != null) classes.push(PAD[scale(p.padding, 0)]);
	if (p.border && node.kind !== "card") classes.push("border border-border bg-card");
	if (p.rounded && node.kind !== "card") classes.push("rounded-xl");
	if (p.width === "full") classes.push("w-full min-w-0");
	if (node.kind === "text" && p.role === "title") classes.push("text-base font-semibold text-foreground text-balance");
	if (node.kind === "text" && p.role === "description") classes.push("max-w-sm text-sm text-muted-foreground text-pretty");
	if (node.kind === "text" && p.role === "filename") classes.push("truncate text-sm font-medium text-foreground");
	if (node.kind === "text" && (!p.role || p.role === "none")) classes.push("text-sm text-foreground");
	if (node.kind === "scroll-area") classes.push("h-64 w-full");
	if (node.kind === "avatar") classes.push(p.size === "sm" ? "size-8" : p.size === "lg" ? "size-16" : "size-10");
	if (node.kind === "icon") classes.push(p.size === "xl" ? "size-10" : p.size === "lg" ? "size-8" : "size-5", "text-muted-foreground");
	if ((node.kind === "textarea" || node.kind === "select" || node.kind === "combobox" || node.kind === "input-group" || node.kind === "progress" || node.kind === "tabs") && p.width === "full") classes.push("w-full min-w-0");
	return classes.join(" ");
}
function mark(id, name, body) {
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1a1814"/>${body}</svg>`;
	return {
		id,
		name,
		url: `data:image/svg+xml,${encodeURIComponent(svg)}`
	};
}
var copper = "#e08a4f";
var paper = "#f4f1ea";
var SAMPLE_ASSETS = [
	mark("orbit", "Orbit", `<circle cx="32" cy="32" r="14" fill="none" stroke="${copper}" stroke-width="4"/><circle cx="32" cy="18" r="3" fill="${paper}"/>`),
	mark("northmark", "Northmark", `<path d="M32 12 50 32 32 52 14 32Z" fill="none" stroke="${paper}" stroke-width="3"/>`),
	mark("lattice", "Lattice", `<path d="M20 16h24M20 32h24M20 48h24M16 20v24M32 20v24M48 20v24" stroke="${copper}" stroke-width="3"/>`),
	mark("copperleaf", "Copperleaf", `<path d="M18 40c8-18 20-22 28-22-2 16-10 28-24 32-2-4-4-8-4-10Z" fill="${copper}"/>`),
	mark("quarry", "Quarry", `<path d="M16 22h32M18 32h28M22 42h20" stroke="${paper}" stroke-width="4" stroke-linecap="round"/>`),
	mark("helix", "Helix", `<path d="M18 18c16 0 12 28 28 28M18 46c16 0 12-28 28-28" fill="none" stroke="${copper}" stroke-width="3"/>`),
	mark("harbor", "Harbor", `<path d="M14 38a18 18 0 0 1 36 0" fill="none" stroke="${paper}" stroke-width="4"/><path d="M32 20v18" stroke="${copper}" stroke-width="4"/>`),
	mark("keel", "Keel", `<path d="M32 14 50 46H14Z" fill="${copper}"/>`),
	mark("aperture", "Aperture", `<path d="M32 14 48 24v16L32 50 16 40V24Z" fill="none" stroke="${paper}" stroke-width="3"/>`),
	mark("nimbus", "Nimbus", `<circle cx="26" cy="34" r="8" fill="${paper}"/><circle cx="38" cy="34" r="10" fill="${copper}"/><circle cx="32" cy="26" r="7" fill="${paper}"/>`),
	mark("flint", "Flint", `<path d="M22 46 42 18" stroke="${copper}" stroke-width="6" stroke-linecap="round"/>`),
	mark("vesper", "Vesper", `<circle cx="22" cy="22" r="4" fill="${paper}"/><circle cx="42" cy="22" r="4" fill="${copper}"/><circle cx="22" cy="42" r="4" fill="${copper}"/><circle cx="42" cy="42" r="4" fill="${paper}"/>`)
];
function filterAssets(assets, query) {
	const needle = query.trim().toLowerCase();
	if (!needle) return assets;
	return assets.filter((asset) => asset.name.toLowerCase().includes(needle));
}
var NODE_KINDS = [
	"row",
	"column",
	"grid",
	"card",
	"button",
	"avatar",
	"input",
	"badge",
	"dialog",
	"separator",
	"icon",
	"text",
	"scroll-area",
	"asset-grid",
	"label",
	"textarea",
	"select",
	"combobox",
	"switch",
	"toggle",
	"toggle-group",
	"input-group",
	"calendar",
	"progress",
	"breadcrumb",
	"tabs",
	"dropdown-menu",
	"popover",
	"tooltip"
];
var CONTAINER_KINDS = /* @__PURE__ */ new Set([
	"row",
	"column",
	"grid",
	"card",
	"dialog",
	"scroll-area",
	"tabs",
	"dropdown-menu",
	"popover",
	"tooltip"
]);
function optionList(text, fallback) {
	const parts = (text ?? "").split(",").map((part) => part.trim()).filter(Boolean);
	return parts.length ? parts : fallback;
}
var SCALES = [
	0,
	1,
	2,
	3,
	4,
	5,
	6,
	8
];
function isContainer(kind) {
	return CONTAINER_KINDS.has(kind);
}
/** Stored schema names stay stable so existing templates and saved work keep their icons. */
var TABLER_BY_NAME = {
	Aperture: import_tabler_icons_react.IconAperture,
	ArrowRight: import_tabler_icons_react.IconArrowRight,
	BadgeCheck: import_tabler_icons_react.IconRosetteDiscountCheck,
	Bell: import_tabler_icons_react.IconBell,
	Box: import_tabler_icons_react.IconBox,
	Camera: import_tabler_icons_react.IconCamera,
	Check: import_tabler_icons_react.IconCheck,
	ChevronDown: import_tabler_icons_react.IconChevronDown,
	ChevronUp: import_tabler_icons_react.IconChevronUp,
	ChevronsLeft: import_tabler_icons_react.IconChevronsLeft,
	ChevronsRight: import_tabler_icons_react.IconChevronsRight,
	Circle: import_tabler_icons_react.IconCircle,
	CircleUser: import_tabler_icons_react.IconUserCircle,
	Columns3: import_tabler_icons_react.IconLayoutColumns,
	Compass: import_tabler_icons_react.IconCompass,
	Copy: import_tabler_icons_react.IconCopy,
	CopyPlus: import_tabler_icons_react.IconCopyPlus,
	Download: import_tabler_icons_react.IconDownload,
	Eye: import_tabler_icons_react.IconEye,
	Feather: import_tabler_icons_react.IconFeather,
	FileImage: import_tabler_icons_react.IconPhoto,
	FolderOpen: import_tabler_icons_react.IconFolderOpen,
	Frame: import_tabler_icons_react.IconFrame,
	Gem: import_tabler_icons_react.IconDiamond,
	Grid2x2: import_tabler_icons_react.IconGrid3x3,
	Heart: import_tabler_icons_react.IconHeart,
	Hexagon: import_tabler_icons_react.IconHexagon,
	ImageIcon: import_tabler_icons_react.IconPhoto,
	ImagePlus: import_tabler_icons_react.IconPhotoPlus,
	Images: import_tabler_icons_react.IconLibraryPhoto,
	Inbox: import_tabler_icons_react.IconInbox,
	Layers: import_tabler_icons_react.IconStack2,
	LayoutGrid: import_tabler_icons_react.IconLayoutGrid,
	Leaf: import_tabler_icons_react.IconLeaf,
	Mail: import_tabler_icons_react.IconMail,
	Minus: import_tabler_icons_react.IconMinus,
	Monitor: import_tabler_icons_react.IconDeviceDesktop,
	Moon: import_tabler_icons_react.IconMoon,
	Mountain: import_tabler_icons_react.IconMountain,
	MousePointer2: import_tabler_icons_react.IconPointer,
	Palette: import_tabler_icons_react.IconPalette,
	PanelLeft: import_tabler_icons_react.IconLayoutSidebar,
	Plus: import_tabler_icons_react.IconPlus,
	Rows3: import_tabler_icons_react.IconLayoutRows,
	Search: import_tabler_icons_react.IconSearch,
	SeparatorHorizontal: import_tabler_icons_react.IconSeparatorHorizontal,
	Settings2: import_tabler_icons_react.IconSettings,
	SlidersHorizontal: import_tabler_icons_react.IconAdjustmentsHorizontal,
	Smartphone: import_tabler_icons_react.IconDeviceMobile,
	Sparkles: import_tabler_icons_react.IconSparkles,
	Square: import_tabler_icons_react.IconSquare,
	Star: import_tabler_icons_react.IconStar,
	Sun: import_tabler_icons_react.IconSun,
	Tablet: import_tabler_icons_react.IconDeviceTablet,
	Trash2: import_tabler_icons_react.IconTrash,
	Type: import_tabler_icons_react.IconTypography,
	Upload: import_tabler_icons_react.IconUpload,
	User: import_tabler_icons_react.IconUser,
	WandSparkles: import_tabler_icons_react.IconWand,
	X: import_tabler_icons_react.IconX,
	Zap: import_tabler_icons_react.IconBolt
};
var TABLER_EXPORT = {
	Aperture: "IconAperture",
	ArrowRight: "IconArrowRight",
	BadgeCheck: "IconRosetteDiscountCheck",
	Bell: "IconBell",
	Box: "IconBox",
	Camera: "IconCamera",
	Check: "IconCheck",
	ChevronDown: "IconChevronDown",
	ChevronUp: "IconChevronUp",
	ChevronsLeft: "IconChevronsLeft",
	ChevronsRight: "IconChevronsRight",
	Circle: "IconCircle",
	CircleUser: "IconUserCircle",
	Columns3: "IconLayoutColumns",
	Compass: "IconCompass",
	Copy: "IconCopy",
	CopyPlus: "IconCopyPlus",
	Download: "IconDownload",
	Eye: "IconEye",
	Feather: "IconFeather",
	FileImage: "IconPhoto",
	FolderOpen: "IconFolderOpen",
	Frame: "IconFrame",
	Gem: "IconDiamond",
	Grid2x2: "IconGrid3x3",
	Heart: "IconHeart",
	Hexagon: "IconHexagon",
	ImageIcon: "IconPhoto",
	ImagePlus: "IconPhotoPlus",
	Images: "IconLibraryPhoto",
	Inbox: "IconInbox",
	Layers: "IconStack2",
	LayoutGrid: "IconLayoutGrid",
	Leaf: "IconLeaf",
	Mail: "IconMail",
	Minus: "IconMinus",
	Monitor: "IconDeviceDesktop",
	Moon: "IconMoon",
	Mountain: "IconMountain",
	MousePointer2: "IconPointer",
	Palette: "IconPalette",
	PanelLeft: "IconLayoutSidebar",
	Plus: "IconPlus",
	Rows3: "IconLayoutRows",
	Search: "IconSearch",
	SeparatorHorizontal: "IconSeparatorHorizontal",
	Settings2: "IconSettings",
	SlidersHorizontal: "IconAdjustmentsHorizontal",
	Smartphone: "IconDeviceMobile",
	Sparkles: "IconSparkles",
	Square: "IconSquare",
	Star: "IconStar",
	Sun: "IconSun",
	Tablet: "IconDeviceTablet",
	Trash2: "IconTrash",
	Type: "IconTypography",
	Upload: "IconUpload",
	User: "IconUser",
	WandSparkles: "IconWand",
	X: "IconX",
	Zap: "IconBolt"
};
var ICON_NAMES = Object.keys(TABLER_BY_NAME).sort();
function tablerExportName(name) {
	if (name && TABLER_EXPORT[name]) return TABLER_EXPORT[name];
	return "IconPhoto";
}
function IconByName({ name, className }) {
	const Icon = name && TABLER_BY_NAME[name] || import_tabler_icons_react.IconPhoto;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
		className,
		"aria-hidden": "true"
	});
}
function hidden(node, active) {
	if (node.props.hideWhen === "empty") return !active;
	if (node.props.hideWhen === "filled") return Boolean(active);
	return false;
}
function disabled(node, active) {
	if (node.props.disableWhen === "empty") return !active;
	if (node.props.disableWhen === "filled") return Boolean(active);
	return false;
}
function boundText(node, runtime, fallback = "") {
	if (node.props.role === "filename") return runtime.fileName ?? node.props.text ?? "No icon selected";
	if (node.props.bind) {
		const value = runtime.propValues[node.props.bind];
		if (value) return value;
	}
	return node.props.text ?? fallback;
}
function testId(node) {
	if (node.props.action === "triggerFileUpload") return "upload-new";
	if (node.props.action === "openAssetDialog") return "select-existing";
	if (node.props.action === "clearValue") return "remove-icon";
}
function runAction(node, runtime) {
	if (node.props.action === "triggerFileUpload") runtime.onUpload();
	if (node.props.action === "openAssetDialog") runtime.setDialogOpen(true);
	if (node.props.action === "clearValue") runtime.onClear();
	if (node.props.action === "customCallback") runtime.onAction(node.props.actionId || node.props.label || node.id);
}
function select(event, node, runtime) {
	event.stopPropagation();
	runtime.onSelect(node.id);
}
function frame(node, runtime, className, children) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-node-id": node.id,
		onClick: (event) => select(event, node, runtime),
		className: cn(className, runtime.wireframe && "relative outline outline-1 outline-dashed outline-primary/50", runtime.selectedId === node.id && "ring-2 ring-primary"),
		children: [runtime.wireframe ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "pointer-events-none absolute top-1 left-1 z-10 rounded bg-primary px-1.5 py-0.5 text-xs text-primary-foreground",
			children: node.kind
		}) : null, children]
	});
}
function buttonSize(size) {
	if (size === "sm" || size === "lg" || size === "icon") return size;
	return "default";
}
function badgeVariant(variant) {
	if (variant === "default" || variant === "outline" || variant === "destructive") return variant;
	return "secondary";
}
function SchemaRenderer({ node, runtime, isRoot = false }) {
	if (hidden(node, runtime.active) && node.props.role !== "meta") return null;
	const className = cn(nodeClassName(node), isRoot && runtime.propValues.className);
	const kids = node.children?.map((child) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SchemaRenderer, {
		node: child,
		runtime
	}, child.id));
	if (node.kind === "row" || node.kind === "column" || node.kind === "grid") return frame(node, runtime, className, kids);
	if (node.kind === "card") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		"data-node-id": node.id,
		onClick: (event) => select(event, node, runtime),
		className: cn(className, runtime.selectedId === node.id && "ring-2 ring-primary", runtime.wireframe && "relative"),
		children: kids
	});
	if (node.kind === "separator") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-node-id": node.id,
		onClick: (event) => select(event, node, runtime),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {})
	});
	if (node.kind === "icon") return frame(node, runtime, "inline-flex", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconByName, {
		name: node.props.icon,
		className
	}));
	if (node.kind === "text") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		"data-node-id": node.id,
		onClick: (event) => select(event, node, runtime),
		className: cn(className, runtime.selectedId === node.id && "ring-2 ring-primary"),
		children: boundText(node, runtime)
	});
	if (node.kind === "badge") {
		if (node.props.role === "meta" && (!runtime.active || !runtime.meta)) return null;
		const text = node.props.role === "meta" ? runtime.meta : boundText(node, runtime, "Badge");
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
			"data-node-id": node.id,
			variant: badgeVariant(node.props.variant),
			onClick: (event) => select(event, node, runtime),
			className: cn(runtime.selectedId === node.id && "ring-2 ring-primary"),
			children: text
		});
	}
	if (node.kind === "avatar") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Avatar, {
		"data-node-id": node.id,
		onClick: (event) => select(event, node, runtime),
		className: cn(className, runtime.selectedId === node.id && "ring-2 ring-primary"),
		children: [node.props.role === "preview" && runtime.active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarImage, {
			src: runtime.active,
			alt: ""
		}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AvatarFallback, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconByName, {
			name: node.props.icon || "ImageIcon",
			className: "size-5 text-muted-foreground"
		}) })]
	});
	if (node.kind === "button") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		"data-node-id": node.id,
		"data-testid": testId(node),
		variant: node.props.variant ?? "default",
		size: buttonSize(node.props.size),
		disabled: disabled(node, runtime.active),
		onClick: (event) => {
			select(event, node, runtime);
			runAction(node, runtime);
		},
		className: cn(runtime.selectedId === node.id && "ring-2 ring-primary ring-offset-2 ring-offset-background"),
		children: [node.props.icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconByName, { name: node.props.icon }) : null, node.props.label]
	});
	if (node.kind === "input") {
		if (node.props.role === "search") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			"data-node-id": node.id,
			value: runtime.query,
			onClick: (event) => select(event, node, runtime),
			onChange: (event) => runtime.setQuery(event.target.value),
			placeholder: node.props.placeholder ?? "Search",
			"aria-label": node.props.placeholder ?? "Search",
			className: cn(runtime.selectedId === node.id && "ring-2 ring-primary")
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			"data-node-id": node.id,
			onClick: (event) => select(event, node, runtime),
			placeholder: node.props.placeholder,
			"aria-label": node.props.placeholder || "Input"
		});
	}
	if (node.kind === "scroll-area") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollArea, {
		"data-node-id": node.id,
		onClick: (event) => select(event, node, runtime),
		className: cn(className, runtime.selectedId === node.id && "ring-2 ring-primary"),
		children: kids
	});
	if (node.kind === "dialog") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: runtime.dialogOpen,
		onOpenChange: runtime.setDialogOpen,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			"data-testid": "asset-dialog",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: node.props.title ?? "Choose" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-node-id": node.id,
				onClick: (event) => select(event, node, runtime),
				className: "grid gap-3",
				children: kids
			})]
		})
	});
	if (node.kind === "asset-grid") {
		const filtered = filterAssets(runtime.assets, runtime.query);
		return frame(node, runtime, className, filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "col-span-full py-6 text-center text-sm text-muted-foreground",
			children: "No icons match."
		}) : filtered.map((asset) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			"data-testid": `asset-${asset.id}`,
			onClick: (event) => {
				event.stopPropagation();
				runtime.onSelect(node.id);
				runtime.onPick(asset);
			},
			className: "flex min-h-11 flex-col items-center gap-2 rounded-lg border border-border bg-card p-3 text-center transition-colors hover:bg-muted",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: asset.url,
				alt: "",
				className: "size-10 rounded-md object-cover outline outline-1 -outline-offset-1 outline-foreground/10"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs text-muted-foreground",
				children: asset.name
			})]
		}, asset.id)));
	}
	if (node.kind === "label") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
		"data-node-id": node.id,
		onClick: (event) => select(event, node, runtime),
		className: cn(runtime.selectedId === node.id && "ring-2 ring-primary"),
		children: node.props.text || "Label"
	});
	if (node.kind === "textarea") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
		"data-node-id": node.id,
		onClick: (event) => select(event, node, runtime),
		placeholder: node.props.placeholder,
		"aria-label": node.props.placeholder || "Textarea",
		className: cn(className, runtime.selectedId === node.id && "ring-2 ring-primary")
	});
	if (node.kind === "select") {
		const options = optionList(node.props.text, [
			"Design",
			"Code",
			"Ship"
		]);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"data-node-id": node.id,
			onClick: (event) => select(event, node, runtime),
			className,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
				defaultValue: options[0],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
					"aria-label": node.props.placeholder || "Select",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: node.props.placeholder || "Choose" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
					value: option,
					children: option
				}, option)) })]
			})
		});
	}
	if (node.kind === "combobox") {
		const options = optionList(node.props.text, [
			"Design",
			"Code",
			"Ship"
		]);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"data-node-id": node.id,
			onClick: (event) => select(event, node, runtime),
			className,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Combobox, {
				items: options,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComboboxInput, {
					placeholder: node.props.placeholder || "Search",
					"aria-label": node.props.placeholder || "Combobox"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ComboboxContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComboboxEmpty, { children: "No results." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComboboxList, { children: (item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComboboxItem, {
					value: item,
					children: item
				}, item) })] })]
			})
		});
	}
	if (node.kind === "switch") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		"data-node-id": node.id,
		onClick: (event) => select(event, node, runtime),
		className: cn("flex min-h-11 items-center gap-2 text-sm", runtime.selectedId === node.id && "ring-2 ring-primary"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, { defaultChecked: Boolean(node.props.checked) }), node.props.label || "Switch"]
	});
	if (node.kind === "toggle") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
		"data-node-id": node.id,
		defaultPressed: Boolean(node.props.checked),
		onClick: (event) => select(event, node, runtime),
		className: cn(runtime.selectedId === node.id && "ring-2 ring-primary"),
		children: node.props.label || "Toggle"
	});
	if (node.kind === "toggle-group") {
		const options = optionList(node.props.text, [
			"Day",
			"Week",
			"Month"
		]);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"data-node-id": node.id,
			onClick: (event) => select(event, node, runtime),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleGroup, {
				defaultValue: [options[0]],
				"aria-label": "Toggle group",
				children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleGroupItem, {
					value: option,
					children: option
				}, option))
			})
		});
	}
	if (node.kind === "input-group") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-node-id": node.id,
		onClick: (event) => select(event, node, runtime),
		className,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(InputGroup, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputGroupAddon, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputGroupText, { children: node.props.label || "https://" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InputGroupInput, {
			placeholder: node.props.placeholder || "example.com",
			"aria-label": node.props.placeholder || "Input"
		})] })
	});
	if (node.kind === "calendar") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-node-id": node.id,
		onClick: (event) => select(event, node, runtime),
		className: "w-fit rounded-md",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
			mode: "single",
			className: cn(runtime.selectedId === node.id && "ring-2 ring-primary")
		})
	});
	if (node.kind === "progress") {
		const value = node.props.value ?? 40;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"data-node-id": node.id,
			onClick: (event) => select(event, node, runtime),
			className,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Progress, {
				value,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressLabel, { children: node.props.label || "Progress" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressValue, {})]
			})
		});
	}
	if (node.kind === "breadcrumb") {
		const parts = optionList(node.props.text, [
			"Home",
			"Library",
			"Page"
		]);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Breadcrumb, {
			"data-node-id": node.id,
			onClick: (event) => select(event, node, runtime),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BreadcrumbList, { children: parts.map((part, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "contents",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BreadcrumbItem, { children: index === parts.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BreadcrumbPage, { children: part }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BreadcrumbLink, {
					href: "#",
					children: part
				}) }), index < parts.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BreadcrumbSeparator, {}) : null]
			}, `${part}-${index}`)) })
		});
	}
	if (node.kind === "tabs") {
		const labels = optionList(node.props.text, ["Preview", "Code"]);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"data-node-id": node.id,
			onClick: (event) => select(event, node, runtime),
			className,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
				defaultValue: "0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsList, { children: labels.map((label, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
					value: String(index),
					children: label
				}, label)) }), labels.map((label, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: String(index),
					className: "pt-3",
					children: node.children?.[index] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SchemaRenderer, {
						node: node.children[index],
						runtime
					}) : label
				}, label))]
			})
		});
	}
	if (node.kind === "dropdown-menu") {
		const options = optionList(node.props.text, [
			"Edit",
			"Duplicate",
			"Delete"
		]);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-node-id": node.id,
			onClick: (event) => select(event, node, runtime),
			className: "grid gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
				className: "inline-flex h-11 items-center rounded-md border border-border bg-card px-4 text-sm",
				children: node.props.label || "Open menu"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuContent, { children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, { children: option }, option)) })] }), kids]
		});
	}
	if (node.kind === "popover") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-node-id": node.id,
		onClick: (event) => select(event, node, runtime),
		className: "grid gap-2",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
			className: "inline-flex h-11 items-center rounded-md border border-border bg-card px-4 text-sm",
			children: node.props.label || "Open panel"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTitle, { children: node.props.title || "Details" }) }), kids] })] })
	});
	if (node.kind === "tooltip") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tooltip, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipTrigger, {
		"data-node-id": node.id,
		onClick: (event) => select(event, node, runtime),
		className: "inline-flex h-11 items-center rounded-md border border-border bg-card px-4 text-sm",
		children: node.props.label || "Hover me"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContent, { children: node.props.text || "More information" })] }) });
	return null;
}
function uid(prefix = "n") {
	return `${prefix}_${Math.random().toString(36).slice(2, 8)}`;
}
function toPascal(name) {
	const cleaned = name.replace(/[^A-Za-z0-9]/g, "");
	if (!cleaned) return "Component";
	const pascal = cleaned[0].toUpperCase() + cleaned.slice(1);
	if (!/^[A-Z][A-Za-z0-9]*$/.test(pascal)) return "Component";
	return pascal;
}
function cloneNode(node) {
	return {
		id: uid(),
		kind: node.kind,
		props: { ...node.props },
		children: node.children?.map(cloneNode)
	};
}
function findNode(root, id) {
	if (root.id === id) return root;
	for (const child of root.children ?? []) {
		const found = findNode(child, id);
		if (found) return found;
	}
	return null;
}
function locate(root, id, parent = null) {
	if (root.id === id) return {
		node: root,
		parent,
		index: parent?.children?.findIndex((child) => child.id === id) ?? 0
	};
	for (const child of root.children ?? []) {
		const found = locate(child, id, root);
		if (found) return found;
	}
	return null;
}
function replaceChildren(root, parentId, children) {
	if (root.id === parentId) return {
		...root,
		children
	};
	return {
		...root,
		children: root.children?.map((child) => replaceChildren(child, parentId, children))
	};
}
function patchNode(root, id, patch) {
	if (root.id === id) {
		const props = {
			...root.props,
			...patch
		};
		for (const key of Object.keys(patch)) if (patch[key] === void 0) delete props[key];
		return {
			...root,
			props
		};
	}
	return {
		...root,
		children: root.children?.map((child) => patchNode(child, id, patch))
	};
}
function deleteNode(root, id) {
	if (root.id === id) return root;
	return {
		...root,
		children: root.children?.filter((child) => child.id !== id).map((child) => deleteNode(child, id))
	};
}
function insertNode(root, parentId, node, index) {
	if (root.id === parentId) {
		const children = [...root.children ?? []];
		const at = index == null ? children.length : Math.max(0, Math.min(index, children.length));
		children.splice(at, 0, node);
		return {
			...root,
			children
		};
	}
	return {
		...root,
		children: root.children?.map((child) => insertNode(child, parentId, node, index))
	};
}
function parentOf(root, id) {
	const found = locate(root, id);
	if (!found?.parent) return null;
	return {
		parentId: found.parent.id,
		index: found.index
	};
}
function duplicateNode(root, id) {
	const found = locate(root, id);
	if (!found?.parent) return root;
	return insertNode(root, found.parent.id, cloneNode(found.node), found.index + 1);
}
function moveNode(root, id, direction) {
	const found = locate(root, id);
	if (!found?.parent) return root;
	const siblings = [...found.parent.children ?? []];
	if (direction === "up" || direction === "down") {
		const next = direction === "up" ? found.index - 1 : found.index + 1;
		if (next < 0 || next >= siblings.length) return root;
		const [item] = siblings.splice(found.index, 1);
		siblings.splice(next, 0, item);
		return replaceChildren(root, found.parent.id, siblings);
	}
	if (direction === "nest") {
		const previous = siblings[found.index - 1];
		if (!previous || !CONTAINER_KINDS.has(previous.kind)) return root;
		const [item] = siblings.splice(found.index, 1);
		siblings[found.index - 1] = {
			...previous,
			children: [...previous.children ?? [], item]
		};
		return replaceChildren(root, found.parent.id, siblings);
	}
	const parentLoc = locate(root, found.parent.id);
	if (!parentLoc?.parent) return root;
	const [item] = siblings.splice(found.index, 1);
	return insertNode(replaceChildren(root, found.parent.id, siblings), parentLoc.parent.id, item, parentLoc.index + 1);
}
var PRIMITIVE_ORDER = [
	"button",
	"avatar",
	"input",
	"badge",
	"dialog",
	"card",
	"scroll-area",
	"separator",
	"label",
	"textarea",
	"select",
	"combobox",
	"switch",
	"toggle",
	"toggle-group",
	"input-group",
	"calendar",
	"progress",
	"breadcrumb",
	"tabs",
	"dropdown-menu",
	"popover",
	"tooltip"
];
function analyze(root) {
	const icons = /* @__PURE__ */ new Set();
	const primitives = /* @__PURE__ */ new Set();
	let upload = false;
	let dialog = false;
	let clear = false;
	let search = false;
	let assets = false;
	let preview = false;
	let meta = false;
	let filename = false;
	let callback = false;
	let gated = false;
	const walk = (node) => {
		if (node.props.icon) icons.add(node.props.icon);
		if (PRIMITIVE_ORDER.includes(node.kind)) primitives.add(node.kind);
		if (node.props.action === "triggerFileUpload") upload = true;
		if (node.props.action === "openAssetDialog") dialog = true;
		if (node.props.action === "clearValue") clear = true;
		if (node.props.action === "customCallback") callback = true;
		if (node.kind === "dialog") dialog = true;
		if (node.kind === "asset-grid") assets = true;
		if (node.props.role === "search") search = true;
		if (node.props.role === "preview") preview = true;
		if (node.props.role === "meta") meta = true;
		if (node.props.role === "filename") filename = true;
		if (node.props.disableWhen === "empty" || node.props.disableWhen === "filled") gated = true;
		if (node.props.hideWhen === "empty" || node.props.hideWhen === "filled") gated = true;
		node.children?.forEach(walk);
	};
	walk(root);
	return {
		upload,
		dialog,
		clear,
		search,
		assets,
		preview,
		meta,
		filename,
		callback,
		needsValue: upload || clear || preview || meta || filename || gated,
		icons: [...icons].sort(),
		primitives: PRIMITIVE_ORDER.filter((name) => primitives.has(name))
	};
}
function deriveBindings(root) {
	const flags = analyze(root);
	const bindings = [];
	if (flags.needsValue) bindings.push({
		name: "value",
		kind: "value",
		tsType: "string | null"
	});
	if (flags.upload) bindings.push({
		name: "fileRef",
		kind: "fileRef",
		tsType: "RefObject<HTMLInputElement | null>"
	});
	if (flags.dialog) bindings.push({
		name: "dialogOpen",
		kind: "dialogOpen",
		tsType: "boolean"
	});
	if (flags.search || flags.assets) bindings.push({
		name: "query",
		kind: "query",
		tsType: "string"
	});
	if (flags.meta || flags.filename) bindings.push({
		name: "meta",
		kind: "meta",
		tsType: "string | null"
	});
	return bindings;
}
function ensureProp(props, field) {
	if (!props.some((item) => item.name === field.name)) props.push(field);
}
function resolveSchema(input) {
	const flags = analyze(input.rootNode);
	const props = input.propsInterface.filter((field) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(field.name));
	ensureProp(props, {
		name: "className",
		tsType: "string",
		optional: true
	});
	if (flags.needsValue) {
		ensureProp(props, {
			name: "value",
			tsType: "string | null",
			optional: true,
			doc: "Currently selected asset URL."
		});
		ensureProp(props, {
			name: "onChange",
			tsType: "(url: string | null, file?: File) => void",
			optional: true,
			doc: "Fires when the selection changes."
		});
	}
	if (flags.assets) ensureProp(props, {
		name: "existingIcons",
		tsType: "AssetItem[]",
		optional: true,
		doc: "Library shown in the picker."
	});
	if (flags.callback) ensureProp(props, {
		name: "onAction",
		tsType: "(actionId: string) => void",
		optional: true
	});
	return {
		...input,
		componentName: toPascal(input.componentName),
		description: input.description.trim(),
		propsInterface: props,
		stateBindings: deriveBindings(input.rootNode)
	};
}
function asScale(value) {
	const number = typeof value === "number" ? value : Number(value);
	return SCALES.includes(number) ? number : void 0;
}
var VARIANTS = /* @__PURE__ */ new Set([
	"default",
	"secondary",
	"outline",
	"ghost",
	"destructive",
	"link"
]);
var SIZES = /* @__PURE__ */ new Set([
	"sm",
	"default",
	"lg",
	"icon",
	"xl"
]);
var ACTIONS = /* @__PURE__ */ new Set([
	"none",
	"triggerFileUpload",
	"openAssetDialog",
	"clearValue",
	"customCallback"
]);
var RULES = /* @__PURE__ */ new Set([
	"never",
	"empty",
	"filled"
]);
var ROLES = /* @__PURE__ */ new Set([
	"none",
	"preview",
	"meta",
	"filename",
	"search",
	"title",
	"description"
]);
var ALIGNS = /* @__PURE__ */ new Set([
	"start",
	"center",
	"end",
	"stretch"
]);
var JUSTIFY = /* @__PURE__ */ new Set([
	"start",
	"center",
	"end",
	"between"
]);
function asEnum(value, allowed) {
	return typeof value === "string" && allowed.has(value) ? value : void 0;
}
function normalizeNode(value) {
	if (!value || typeof value !== "object") return null;
	const raw = value;
	if (typeof raw.kind !== "string" || !NODE_KINDS.includes(raw.kind)) return null;
	const propsIn = raw.props ?? {};
	const props = {};
	if (typeof propsIn.label === "string") props.label = propsIn.label.slice(0, 80);
	if (typeof propsIn.text === "string") props.text = propsIn.text.slice(0, 240);
	if (typeof propsIn.title === "string") props.title = propsIn.title.slice(0, 120);
	if (typeof propsIn.placeholder === "string") props.placeholder = propsIn.placeholder.slice(0, 80);
	if (typeof propsIn.icon === "string") props.icon = propsIn.icon.replace(/[^A-Za-z0-9]/g, "").slice(0, 40);
	if (typeof propsIn.bind === "string" && /^[A-Za-z_][A-Za-z0-9_]*$/.test(propsIn.bind)) props.bind = propsIn.bind;
	if (typeof propsIn.actionId === "string") props.actionId = propsIn.actionId.slice(0, 40);
	const variant = asEnum(propsIn.variant, VARIANTS);
	const size = asEnum(propsIn.size, SIZES);
	const action = asEnum(propsIn.action, ACTIONS);
	const disableWhen = asEnum(propsIn.disableWhen, RULES);
	const hideWhen = asEnum(propsIn.hideWhen, RULES);
	const role = asEnum(propsIn.role, ROLES);
	const align = asEnum(propsIn.align, ALIGNS);
	const justify = asEnum(propsIn.justify, JUSTIFY);
	if (variant) props.variant = variant;
	if (size) props.size = size;
	if (action) props.action = action;
	if (disableWhen) props.disableWhen = disableWhen;
	if (hideWhen) props.hideWhen = hideWhen;
	if (role) props.role = role;
	if (align) props.align = align;
	if (justify) props.justify = justify;
	const gap = asScale(propsIn.gap);
	const padding = asScale(propsIn.padding);
	if (gap != null) props.gap = gap;
	if (padding != null) props.padding = padding;
	if (propsIn.border === true) props.border = true;
	if (propsIn.rounded === true) props.rounded = true;
	if (propsIn.wrap === true) props.wrap = true;
	if (propsIn.stackOnMobile === true) props.stackOnMobile = true;
	if (propsIn.width === "full" || propsIn.width === "auto") props.width = propsIn.width;
	if (typeof propsIn.columns === "number") props.columns = Math.max(1, Math.min(6, Math.round(propsIn.columns)));
	if (propsIn.checked === true) props.checked = true;
	if (typeof propsIn.value === "number" && Number.isFinite(propsIn.value)) props.value = Math.max(0, Math.min(100, Math.round(propsIn.value)));
	const children = Array.isArray(raw.children) ? raw.children.map(normalizeNode).filter((child) => Boolean(child)) : void 0;
	return {
		id: typeof raw.id === "string" && raw.id ? raw.id.slice(0, 40) : uid(),
		kind: raw.kind,
		props,
		children: children && children.length > 0 ? children : void 0
	};
}
function nodeLabel(node) {
	return node.props.label || node.props.text || node.props.title || node.props.placeholder || node.kind;
}
var SHADCN = {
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
	tooltip: "tooltip"
};
function jsString(value) {
	return JSON.stringify(value);
}
function jsxText(value) {
	return value.replace(/&/g, "&").replace(/</g, "<").replace(/>/g, ">").replace(/\{/g, "&#123;").replace(/\}/g, "&#125;");
}
function ident(name) {
	return /^[A-Za-z_][A-Za-z0-9_]*$/.test(name) ? name : "prop";
}
function propLine(field) {
	const optional = field.optional ? "?" : "";
	return `${field.doc ? `  /** ${field.doc.replace(/\*\//g, "")} */\n` : ""}  ${ident(field.name)}${optional}: ${field.tsType.replace(/[;\n]/g, "")};`;
}
function classAttr(node, isRoot) {
	const value = nodeClassName(node);
	if (isRoot) return ` className={cn(${jsString(value)}, className)}`;
	if (!value) return "";
	return ` className=${jsString(value)}`;
}
function disabledExpr(node) {
	if (node.props.disableWhen === "empty") return "disabled={!active}";
	if (node.props.disableWhen === "filled") return "disabled={Boolean(active)}";
	return "";
}
function clickExpr(node) {
	switch (node.props.action) {
		case "triggerFileUpload": return "onClick={openFilePicker}";
		case "openAssetDialog": return "onClick={openAssetDialog}";
		case "clearValue": return "onClick={clearValue}";
		case "customCallback": return `onClick={() => onAction?.(${jsString(node.props.actionId || node.props.label || node.id)})}`;
		default: return "";
	}
}
function attrs(parts) {
	return parts.filter(Boolean).map((part) => `\n${part}`).join("");
}
function emitNode(node, level, isRoot) {
	const pad = "  ".repeat(level);
	const inner = (node.children ?? []).map((child) => emitNode(child, level + 1, false)).join("\n");
	const hidden = node.props.hideWhen === "empty" ? "active" : node.props.hideWhen === "filled" ? "!active" : "";
	let jsx = "";
	if (node.kind === "row" || node.kind === "column" || node.kind === "grid") jsx = `${pad}<div${classAttr(node, isRoot)}>\n${inner}\n${pad}</div>`;
	else if (node.kind === "card") jsx = `${pad}<Card${classAttr(node, isRoot)}>\n${inner}\n${pad}</Card>`;
	else if (node.kind === "separator") jsx = `${pad}<Separator />`;
	else if (node.kind === "icon") jsx = `${pad}<${tablerExportName(node.props.icon || "ImageIcon")}${classAttr(node, false)} aria-hidden="true" />`;
	else if (node.kind === "text") {
		let body = jsxText(node.props.text ?? "");
		if (node.props.role === "filename") body = `{fileName ?? ${jsString(node.props.text ?? "No icon selected")}}`;
		else if (node.props.bind) body = `{${ident(node.props.bind)} ?? ${jsString(node.props.text ?? "")}}`;
		jsx = `${pad}<p${classAttr(node, false)}>${body}</p>`;
	} else if (node.kind === "badge") {
		const variant = node.props.variant && node.props.variant !== "default" ? ` variant=${jsString(node.props.variant)}` : "";
		let body = jsxText(node.props.text ?? "");
		if (node.props.role === "meta") body = "{meta}";
		else if (node.props.bind) body = `{${ident(node.props.bind)} ?? ${jsString(node.props.text ?? "")}}`;
		jsx = `${pad}<Badge${variant}>${body}</Badge>`;
		if (node.props.role === "meta") jsx = `${pad}{active && meta ? (\n${pad}  <Badge${variant}>{meta}</Badge>\n${pad}) : null}`;
	} else if (node.kind === "avatar") {
		const icon = tablerExportName(node.props.icon || "ImageIcon");
		const image = node.props.role === "preview" ? `\n${pad}  {active ? <AvatarImage src={active} alt="" /> : null}` : "";
		jsx = `${pad}<Avatar${classAttr(node, false)}>${image}\n${pad}  <AvatarFallback>\n${pad}    <${icon} className="size-5 text-muted-foreground" aria-hidden="true" />\n${pad}  </AvatarFallback>\n${pad}</Avatar>`;
	} else if (node.kind === "button") {
		const variant = node.props.variant && node.props.variant !== "default" ? `variant=${jsString(node.props.variant)}` : "";
		const size = node.props.size && node.props.size !== "default" ? `size=${jsString(node.props.size)}` : "";
		const icon = node.props.icon ? `\n${pad}  <${tablerExportName(node.props.icon)} aria-hidden="true" />` : "";
		const label = node.props.label ? `\n${pad}  ${jsxText(node.props.label)}` : "";
		jsx = `${pad}<Button${attrs([
			`${pad}  type="button"`,
			variant ? `${pad}  ${variant}` : "",
			size ? `${pad}  ${size}` : "",
			disabledExpr(node) ? `${pad}  ${disabledExpr(node)}` : "",
			clickExpr(node) ? `${pad}  ${clickExpr(node)}` : ""
		])}\n${pad}>${icon}${label}\n${pad}</Button>`;
	} else if (node.kind === "input") {
		if (node.props.role === "search") jsx = `${pad}<Input\n${pad}  value={query}\n${pad}  onChange={(event) => setQuery(event.target.value)}\n${pad}  placeholder=${jsString(node.props.placeholder ?? "Search")}\n${pad}  aria-label=${jsString(node.props.placeholder ?? "Search")}\n${pad}/>`;
		else jsx = `${pad}<Input placeholder=${jsString(node.props.placeholder ?? "")} />`;
	} else if (node.kind === "scroll-area") jsx = `${pad}<ScrollArea${classAttr(node, false)}>\n${inner}\n${pad}</ScrollArea>`;
	else if (node.kind === "dialog") {
		jsx = `${pad}<Dialog open={dialogOpen} onOpenChange={setDialogOpen}>\n${pad}  <DialogContent>\n${pad}    <DialogHeader>\n${pad}      <DialogTitle>${jsxText(node.props.title ?? "Choose")}</DialogTitle>\n${pad}    </DialogHeader>\n${inner ? inner.split("\n").map((line) => line ? `${pad}  ${line.trimStart()}` : line).join("\n") : ""}\n${pad}  </DialogContent>\n${pad}</Dialog>`;
		const dialogChildren = (node.children ?? []).map((child) => emitNode(child, level + 2, false)).join("\n");
		jsx = `${pad}<Dialog open={dialogOpen} onOpenChange={setDialogOpen}>\n${pad}  <DialogContent>\n${pad}    <DialogHeader>\n${pad}      <DialogTitle>${jsxText(node.props.title ?? "Choose")}</DialogTitle>\n${pad}    </DialogHeader>\n${dialogChildren}\n${pad}  </DialogContent>\n${pad}</Dialog>`;
	} else if (node.kind === "label") jsx = `${pad}<Label>${jsxText(node.props.text ?? "Label")}</Label>`;
	else if (node.kind === "textarea") jsx = `${pad}<Textarea placeholder=${jsString(node.props.placeholder ?? "")}${classAttr(node, false)} />`;
	else if (node.kind === "select") {
		const options = optionList(node.props.text, [
			"Design",
			"Code",
			"Ship"
		]);
		const items = options.map((option) => `${pad}    <SelectItem value=${jsString(option)}>${jsxText(option)}</SelectItem>`).join("\n");
		jsx = `${pad}<Select defaultValue=${jsString(options[0] ?? "")}>\n${pad}  <SelectTrigger aria-label=${jsString(node.props.placeholder || "Select")}>\n${pad}    <SelectValue placeholder=${jsString(node.props.placeholder || "Choose")} />\n${pad}  </SelectTrigger>\n${pad}  <SelectContent>\n${items}\n${pad}  </SelectContent>\n${pad}</Select>`;
	} else if (node.kind === "combobox") {
		const options = optionList(node.props.text, [
			"Design",
			"Code",
			"Ship"
		]);
		jsx = `${pad}<Combobox items={${JSON.stringify(options)}}>\n${pad}  <ComboboxInput placeholder=${jsString(node.props.placeholder || "Search")} />\n${pad}  <ComboboxContent>\n${pad}    <ComboboxEmpty>No results.</ComboboxEmpty>\n${pad}    <ComboboxList>\n${pad}      {(item) => (\n${pad}        <ComboboxItem key={item} value={item}>\n${pad}          {item}\n${pad}        </ComboboxItem>\n${pad}      )}\n${pad}    </ComboboxList>\n${pad}  </ComboboxContent>\n${pad}</Combobox>`;
	} else if (node.kind === "switch") jsx = `${pad}<label className="flex items-center gap-2 text-sm">\n${pad}  <Switch${node.props.checked ? " defaultChecked" : ""} />\n${pad}  ${jsxText(node.props.label || "Switch")}\n${pad}</label>`;
	else if (node.kind === "toggle") jsx = `${pad}<Toggle${node.props.checked ? " defaultPressed" : ""}>${jsxText(node.props.label || "Toggle")}</Toggle>`;
	else if (node.kind === "toggle-group") {
		const options = optionList(node.props.text, [
			"Day",
			"Week",
			"Month"
		]);
		const items = options.map((option) => `${pad}  <ToggleGroupItem value=${jsString(option)}>${jsxText(option)}</ToggleGroupItem>`).join("\n");
		jsx = `${pad}<ToggleGroup defaultValue={[${jsString(options[0] ?? "")}]}>\n${items}\n${pad}</ToggleGroup>`;
	} else if (node.kind === "input-group") jsx = `${pad}<InputGroup>\n${pad}  <InputGroupAddon>\n${pad}    <InputGroupText>${jsxText(node.props.label || "https://")}</InputGroupText>\n${pad}  </InputGroupAddon>\n${pad}  <InputGroupInput placeholder=${jsString(node.props.placeholder || "")} />\n${pad}</InputGroup>`;
	else if (node.kind === "calendar") jsx = `${pad}<Calendar mode="single" />`;
	else if (node.kind === "progress") jsx = `${pad}<Progress value={${node.props.value ?? 40}}>\n${pad}  <ProgressLabel>${jsxText(node.props.label || "Progress")}</ProgressLabel>\n${pad}  <ProgressValue />\n${pad}</Progress>`;
	else if (node.kind === "breadcrumb") {
		const parts = optionList(node.props.text, [
			"Home",
			"Library",
			"Page"
		]);
		jsx = `${pad}<Breadcrumb>\n${pad}  <BreadcrumbList>\n${parts.map((part, index) => {
			const body = index === parts.length - 1 ? `<BreadcrumbPage>${jsxText(part)}</BreadcrumbPage>` : `<BreadcrumbLink href="#">${jsxText(part)}</BreadcrumbLink>`;
			const sep = index < parts.length - 1 ? `\n${pad}    <BreadcrumbSeparator />` : "";
			return `${pad}    <BreadcrumbItem>${body}</BreadcrumbItem>${sep}`;
		}).join("\n")}\n${pad}  </BreadcrumbList>\n${pad}</Breadcrumb>`;
	} else if (node.kind === "tabs") {
		const labels = optionList(node.props.text, ["Preview", "Code"]);
		const triggers = labels.map((label, index) => `${pad}    <TabsTrigger value=${jsString(String(index))}>${jsxText(label)}</TabsTrigger>`).join("\n");
		const panels = labels.map((label, index) => {
			const child = node.children?.[index];
			const body = child ? `\n${emitNode(child, level + 2, false)}\n${pad}  ` : jsxText(label);
			return `${pad}  <TabsContent value=${jsString(String(index))}>${body}</TabsContent>`;
		}).join("\n");
		jsx = `${pad}<Tabs defaultValue="0"${classAttr(node, false)}>\n${pad}  <TabsList>\n${triggers}\n${pad}  </TabsList>\n${panels}\n${pad}</Tabs>`;
	} else if (node.kind === "dropdown-menu") {
		const items = optionList(node.props.text, [
			"Edit",
			"Duplicate",
			"Delete"
		]).map((option) => `${pad}    <DropdownMenuItem>${jsxText(option)}</DropdownMenuItem>`).join("\n");
		jsx = `${pad}<DropdownMenu>\n${pad}  <DropdownMenuTrigger>${jsxText(node.props.label || "Open menu")}</DropdownMenuTrigger>\n${pad}  <DropdownMenuContent>\n${items}\n${pad}  </DropdownMenuContent>\n${pad}</DropdownMenu>`;
	} else if (node.kind === "popover") {
		const popoverChildren = (node.children ?? []).map((child) => emitNode(child, level + 2, false)).join("\n");
		jsx = `${pad}<Popover>\n${pad}  <PopoverTrigger>${jsxText(node.props.label || "Open panel")}</PopoverTrigger>\n${pad}  <PopoverContent>\n${pad}    <PopoverHeader>\n${pad}      <PopoverTitle>${jsxText(node.props.title || "Details")}</PopoverTitle>\n${pad}    </PopoverHeader>\n${popoverChildren}\n${pad}  </PopoverContent>\n${pad}</Popover>`;
	} else if (node.kind === "tooltip") jsx = `${pad}<TooltipProvider>\n${pad}  <Tooltip>\n${pad}    <TooltipTrigger>${jsxText(node.props.label || "Hover me")}</TooltipTrigger>\n${pad}    <TooltipContent>${jsxText(node.props.text || "More information")}</TooltipContent>\n${pad}  </Tooltip>\n${pad}</TooltipProvider>`;
	else if (node.kind === "asset-grid") jsx = `${pad}<div${classAttr(node, false)}>\n${pad}  {filtered.length === 0 ? (\n${pad}    <p className="col-span-full py-6 text-center text-sm text-muted-foreground">No icons match.</p>\n${pad}  ) : (\n${pad}    filtered.map((asset) => (\n${pad}      <button\n${pad}        key={asset.id}\n${pad}        type="button"\n${pad}        onClick={() => pickAsset(asset)}\n${pad}        className="flex min-h-11 flex-col items-center gap-2 rounded-lg border border-border bg-card p-3 text-center transition-colors hover:bg-muted"\n${pad}      >\n${pad}        <img src={asset.url} alt="" className="size-10 rounded-md object-cover outline outline-1 -outline-offset-1 outline-foreground/10" />\n${pad}        <span className="text-xs text-muted-foreground">{asset.name}</span>\n${pad}      </button>\n${pad}    ))\n${pad}  )}\n${pad}</div>`;
	if (!jsx) jsx = `${pad}<div />`;
	if (!hidden || node.props.role === "meta") return jsx;
	return `${pad}{${hidden} ? (\n${jsx}\n${pad}) : null}`;
}
function reactImports(flags) {
	const values = [];
	if (flags.upload) values.push("useEffect", "useRef");
	if (flags.needsValue || flags.filename || flags.meta || flags.dialog || flags.search || flags.assets) values.push("useState");
	if (!values.length && !flags.upload) return "";
	const typeList = flags.upload ? ", type ChangeEvent" : "";
	return `import { ${values.join(", ")}${typeList} } from "react";`;
}
function dependencyCommand(schema) {
	const flags = analyze(resolveSchema(schema).rootNode);
	const add = flags.primitives.map((name) => SHADCN[name]).filter(Boolean);
	return {
		shadcn: add.length ? `npx shadcn@latest add ${add.join(" ")}` : "npx shadcn@latest add button",
		npm: flags.icons.length ? "npm install @tabler/icons-react" : "",
		primitives: add
	};
}
function serializeToTsx(input) {
	const schema = resolveSchema(input);
	const flags = analyze(schema.rootNode);
	const lines = [];
	if (schema.useClient) lines.push(`"use client";`, "");
	const reactImport = reactImports(flags);
	if (reactImport) lines.push(reactImport);
	if (flags.icons.length) {
		const iconImports = [...new Set(flags.icons.map((name) => tablerExportName(name)))].sort();
		lines.push(`import { ${iconImports.join(", ")} } from "@tabler/icons-react";`);
	}
	if (flags.primitives.includes("avatar")) lines.push(flags.preview ? `import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";` : `import { Avatar, AvatarFallback } from "@/components/ui/avatar";`);
	if (flags.primitives.includes("badge")) lines.push(`import { Badge } from "@/components/ui/badge";`);
	if (flags.primitives.includes("button")) lines.push(`import { Button } from "@/components/ui/button";`);
	if (flags.primitives.includes("card")) lines.push(`import { Card } from "@/components/ui/card";`);
	if (flags.primitives.includes("dialog")) lines.push(`import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";`);
	if (flags.primitives.includes("input")) lines.push(`import { Input } from "@/components/ui/input";`);
	if (flags.primitives.includes("scroll-area")) lines.push(`import { ScrollArea } from "@/components/ui/scroll-area";`);
	if (flags.primitives.includes("separator")) lines.push(`import { Separator } from "@/components/ui/separator";`);
	if (flags.primitives.includes("label")) lines.push(`import { Label } from "@/components/ui/label";`);
	if (flags.primitives.includes("textarea")) lines.push(`import { Textarea } from "@/components/ui/textarea";`);
	if (flags.primitives.includes("select")) lines.push(`import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";`);
	if (flags.primitives.includes("combobox")) lines.push(`import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox";`);
	if (flags.primitives.includes("switch")) lines.push(`import { Switch } from "@/components/ui/switch";`);
	if (flags.primitives.includes("toggle")) lines.push(`import { Toggle } from "@/components/ui/toggle";`);
	if (flags.primitives.includes("toggle-group")) lines.push(`import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";`);
	if (flags.primitives.includes("input-group")) lines.push(`import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@/components/ui/input-group";`);
	if (flags.primitives.includes("calendar")) lines.push(`import { Calendar } from "@/components/ui/calendar";`);
	if (flags.primitives.includes("progress")) lines.push(`import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";`);
	if (flags.primitives.includes("breadcrumb")) lines.push(`import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";`);
	if (flags.primitives.includes("tabs")) lines.push(`import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";`);
	if (flags.primitives.includes("dropdown-menu")) lines.push(`import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";`);
	if (flags.primitives.includes("popover")) lines.push(`import { Popover, PopoverContent, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";`);
	if (flags.primitives.includes("tooltip")) lines.push(`import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";`);
	lines.push(`import { cn } from "@/lib/utils";`, "");
	if (flags.assets) {
		lines.push(`export interface AssetItem {`, `  id: string;`, `  name: string;`, `  url: string;`, `}`, "");
		lines.push(`const DEFAULT_ICONS: AssetItem[] = [`);
		for (const asset of SAMPLE_ASSETS) lines.push(`  { id: ${jsString(asset.id)}, name: ${jsString(asset.name)}, url: ${jsString(asset.url)} },`);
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
		lines.push(`  const filtered = icons.filter((asset) => asset.name.toLowerCase().includes(query.trim().toLowerCase()));`);
	}
	if (flags.upload) lines.push(``, `  useEffect(() => {`, `    return () => {`, `      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);`, `    };`, `  }, []);`, ``, `  function revokeObjectUrl() {`, `    if (!objectUrlRef.current) return;`, `    URL.revokeObjectURL(objectUrlRef.current);`, `    objectUrlRef.current = null;`, `  }`);
	if (flags.needsValue) lines.push(``, `  function commit(next: string | null, file?: File) {`, `    if (value === undefined) setInternalUrl(next);`, `    onChange?.(next, file);`, `  }`);
	if (flags.meta || flags.filename) lines.push(``, `  function measure(url: string, name: string) {`, flags.filename ? `    setFileName(name);` : `    void name;`, `    const image = new Image();`, `    image.onload = () => {`, flags.meta ? `      setMeta(\`\${image.naturalWidth}×\${image.naturalHeight}\`);` : `      void image.naturalWidth;`, `    };`, `    image.src = url;`, `  }`);
	if (flags.upload) lines.push(``, `  function onFileChange(event: ChangeEvent<HTMLInputElement>) {`, `    const file = event.target.files?.[0];`, `    event.target.value = "";`, `    if (!file) return;`, `    revokeObjectUrl();`, `    const url = URL.createObjectURL(file);`, `    objectUrlRef.current = url;`, flags.meta || flags.filename ? `    measure(url, file.name);` : "", `    commit(url, file);`, `  }`, ``, `  function openFilePicker() {`, `    fileRef.current?.click();`, `  }`);
	if (flags.dialog) lines.push(``, `  function openAssetDialog() {`, `    setDialogOpen(true);`, `  }`);
	if (flags.assets) lines.push(``, `  function pickAsset(asset: AssetItem) {`, flags.upload ? `    revokeObjectUrl();` : "", flags.meta || flags.filename ? `    measure(asset.url, asset.name);` : "", flags.needsValue ? `    commit(asset.url);` : "", `    setDialogOpen(false);`, `  }`);
	if (flags.clear) lines.push(``, `  function clearValue() {`, flags.upload ? `    revokeObjectUrl();` : "", flags.filename ? `    setFileName(null);` : "", flags.meta ? `    setMeta(null);` : "", `    commit(null);`, `  }`);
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
	} else lines.push(emitNode(schema.rootNode, 2, true));
	lines.push(`  );`, `}`, ``);
	return lines.filter((line) => line !== void 0).join("\n").replace(/\n{3,}/g, "\n\n");
}
function node$1(kind, props, children) {
	return {
		id: uid(),
		kind,
		props,
		children
	};
}
var PALETTE = [
	{
		key: "row",
		group: "Layout",
		label: "Row",
		hint: "Horizontal flex",
		icon: "Rows3"
	},
	{
		key: "column",
		group: "Layout",
		label: "Column",
		hint: "Vertical flex",
		icon: "Columns3"
	},
	{
		key: "grid",
		group: "Layout",
		label: "Grid",
		hint: "Even columns",
		icon: "Grid2x2"
	},
	{
		key: "card",
		group: "Layout",
		label: "Card",
		hint: "Surface with border",
		icon: "Square"
	},
	{
		key: "button",
		group: "Primitives",
		label: "Button",
		hint: "Action control",
		icon: "MousePointer2"
	},
	{
		key: "avatar",
		group: "Primitives",
		label: "Avatar / Preview",
		hint: "Image or fallback",
		icon: "CircleUser"
	},
	{
		key: "input",
		group: "Primitives",
		label: "Input",
		hint: "Text field",
		icon: "Type"
	},
	{
		key: "badge",
		group: "Primitives",
		label: "Badge",
		hint: "Metadata chip",
		icon: "BadgeCheck"
	},
	{
		key: "dialog-picker",
		group: "Primitives",
		label: "Dialog Picker",
		hint: "Searchable icon dialog",
		icon: "LayoutGrid"
	},
	{
		key: "file-trigger",
		group: "Primitives",
		label: "File Trigger",
		hint: "Hidden file input",
		icon: "Upload"
	},
	{
		key: "separator",
		group: "Primitives",
		label: "Separator",
		hint: "Hairline divider",
		icon: "Minus"
	},
	{
		key: "breadcrumb",
		group: "Layout",
		label: "Breadcrumb",
		hint: "Path of links",
		icon: "ArrowRight"
	},
	{
		key: "tabs",
		group: "Layout",
		label: "Tabs",
		hint: "Switch between panels",
		icon: "PanelLeft"
	},
	{
		key: "label",
		group: "Forms",
		label: "Label",
		hint: "Field caption",
		icon: "Type"
	},
	{
		key: "textarea",
		group: "Forms",
		label: "Textarea",
		hint: "Multi-line text",
		icon: "Type"
	},
	{
		key: "select",
		group: "Forms",
		label: "Select",
		hint: "Choose one option",
		icon: "ChevronDown"
	},
	{
		key: "combobox",
		group: "Forms",
		label: "Combobox",
		hint: "Search and choose",
		icon: "Search"
	},
	{
		key: "switch",
		group: "Forms",
		label: "Switch",
		hint: "On or off",
		icon: "SlidersHorizontal"
	},
	{
		key: "toggle",
		group: "Forms",
		label: "Toggle",
		hint: "Pressed state",
		icon: "Check"
	},
	{
		key: "toggle-group",
		group: "Forms",
		label: "Toggle Group",
		hint: "Exclusive choices",
		icon: "Grid2x2"
	},
	{
		key: "input-group",
		group: "Forms",
		label: "Input Group",
		hint: "Field with an addon",
		icon: "Inbox"
	},
	{
		key: "calendar",
		group: "Forms",
		label: "Calendar",
		hint: "Pick a date",
		icon: "Layers"
	},
	{
		key: "progress",
		group: "Forms",
		label: "Progress",
		hint: "Completion bar",
		icon: "SlidersHorizontal"
	},
	{
		key: "dropdown-menu",
		group: "Overlays",
		label: "Dropdown Menu",
		hint: "Actions in a menu",
		icon: "PanelLeft"
	},
	{
		key: "popover",
		group: "Overlays",
		label: "Popover",
		hint: "Floating panel",
		icon: "Box"
	},
	{
		key: "tooltip",
		group: "Overlays",
		label: "Tooltip",
		hint: "Hint on hover",
		icon: "Eye"
	}
];
function createPaletteNodes(key) {
	switch (key) {
		case "row": return [node$1("row", {
			gap: 3,
			align: "center",
			wrap: true,
			width: "full"
		})];
		case "column": return [node$1("column", {
			gap: 3,
			width: "full"
		})];
		case "grid": return [node$1("grid", {
			columns: 2,
			gap: 3,
			width: "full"
		})];
		case "card": return [node$1("card", { width: "full" }, [node$1("column", {
			gap: 2,
			padding: 4,
			width: "full"
		}, [node$1("text", {
			role: "title",
			text: "Card title"
		})])])];
		case "button": return [node$1("button", {
			label: "Button",
			icon: "Plus",
			variant: "default",
			action: "customCallback",
			actionId: "click"
		})];
		case "avatar": return [node$1("avatar", {
			role: "preview",
			size: "lg",
			icon: "ImageIcon"
		})];
		case "input": return [node$1("input", {
			placeholder: "Type here",
			width: "full"
		})];
		case "badge": return [node$1("badge", {
			text: "Label",
			variant: "secondary"
		})];
		case "file-trigger": return [node$1("button", {
			label: "Upload New",
			icon: "Upload",
			variant: "default",
			action: "triggerFileUpload",
			actionId: "upload"
		})];
		case "separator": return [node$1("separator", { width: "full" })];
		case "breadcrumb": return [node$1("breadcrumb", { text: "Home, Library, Page" })];
		case "tabs": return [node$1("tabs", {
			text: "Preview, Code",
			width: "full"
		}, [node$1("text", { text: "Preview panel" }), node$1("text", { text: "Code panel" })])];
		case "label": return [node$1("label", { text: "Label" })];
		case "textarea": return [node$1("textarea", {
			placeholder: "Write a note",
			width: "full"
		})];
		case "select": return [node$1("select", {
			placeholder: "Choose",
			text: "Design, Code, Ship",
			width: "full"
		})];
		case "combobox": return [node$1("combobox", {
			placeholder: "Search",
			text: "Design, Code, Ship",
			width: "full"
		})];
		case "switch": return [node$1("switch", {
			label: "Enabled",
			checked: false
		})];
		case "toggle": return [node$1("toggle", { label: "Bold" })];
		case "toggle-group": return [node$1("toggle-group", { text: "Day, Week, Month" })];
		case "input-group": return [node$1("input-group", {
			label: "https://",
			placeholder: "example.com",
			width: "full"
		})];
		case "calendar": return [node$1("calendar", {})];
		case "progress": return [node$1("progress", {
			label: "Progress",
			value: 40,
			width: "full"
		})];
		case "dropdown-menu": return [node$1("dropdown-menu", {
			label: "Open menu",
			text: "Edit, Duplicate, Delete"
		}, [node$1("text", { text: "Menu details" })])];
		case "popover": return [node$1("popover", {
			label: "Open panel",
			title: "Details"
		}, [node$1("text", { text: "Popover content" })])];
		case "tooltip": return [node$1("tooltip", {
			label: "Hover me",
			text: "More information"
		})];
		case "dialog-picker": return [node$1("button", {
			label: "Select Existing",
			icon: "Images",
			variant: "outline",
			action: "openAssetDialog",
			actionId: "select"
		}), node$1("dialog", { title: "Select an existing icon" }, [node$1("column", {
			gap: 3,
			width: "full"
		}, [node$1("input", {
			role: "search",
			placeholder: "Search icons",
			width: "full"
		}), node$1("scroll-area", { width: "full" }, [node$1("asset-grid", {
			columns: 4,
			gap: 2
		})])])])];
		default: return [];
	}
}
function node(id, kind, props, children) {
	return children ? {
		id,
		kind,
		props,
		children
	} : {
		id,
		kind,
		props
	};
}
function createTemplates() {
	return [
		{
			id: "icon-uploader",
			componentName: "IconUploader",
			description: "Preview an icon, upload a new file, or pick one from a library.",
			useClient: true,
			propsInterface: [
				{
					name: "value",
					tsType: "string | null",
					optional: true,
					doc: "Currently selected asset URL."
				},
				{
					name: "existingIcons",
					tsType: "AssetItem[]",
					optional: true,
					doc: "Library shown in the picker."
				},
				{
					name: "onChange",
					tsType: "(url: string | null, file?: File) => void",
					optional: true,
					doc: "Fires when the selection changes."
				},
				{
					name: "className",
					tsType: "string",
					optional: true
				}
			],
			stateBindings: [],
			rootNode: node("iu-root", "column", {
				gap: 4,
				padding: 5,
				border: true,
				rounded: true,
				width: "full"
			}, [
				node("iu-preview", "row", {
					gap: 4,
					align: "center",
					width: "full"
				}, [node("iu-avatar", "avatar", {
					role: "preview",
					size: "lg",
					icon: "ImageIcon"
				}), node("iu-copy", "column", {
					gap: 1,
					width: "full"
				}, [node("iu-filename", "text", {
					role: "filename",
					text: "No icon selected"
				}), node("iu-badge", "badge", {
					role: "meta",
					variant: "secondary",
					hideWhen: "empty"
				})])]),
				node("iu-actions", "row", {
					gap: 2,
					align: "center",
					wrap: true,
					stackOnMobile: true
				}, [
					node("iu-upload", "button", {
						label: "Upload New",
						icon: "Upload",
						variant: "default",
						action: "triggerFileUpload",
						actionId: "upload"
					}),
					node("iu-select", "button", {
						label: "Select Existing",
						icon: "Images",
						variant: "outline",
						action: "openAssetDialog",
						actionId: "select"
					}),
					node("iu-remove", "button", {
						label: "Remove",
						icon: "Trash2",
						variant: "ghost",
						action: "clearValue",
						actionId: "remove",
						disableWhen: "empty"
					})
				]),
				node("iu-dialog", "dialog", { title: "Select an existing icon" }, [node("iu-dialog-body", "column", {
					gap: 3,
					width: "full"
				}, [node("iu-search", "input", {
					role: "search",
					placeholder: "Search icons",
					width: "full"
				}), node("iu-scroll", "scroll-area", { width: "full" }, [node("iu-grid", "asset-grid", {
					columns: 4,
					gap: 2
				})])])])
			])
		},
		{
			id: "profile-header",
			componentName: "ProfileHeaderCard",
			description: "Identity header with avatar, role, and two actions.",
			useClient: true,
			propsInterface: [
				{
					name: "name",
					tsType: "string",
					optional: true
				},
				{
					name: "role",
					tsType: "string",
					optional: true
				},
				{
					name: "badge",
					tsType: "string",
					optional: true
				},
				{
					name: "onAction",
					tsType: "(actionId: string) => void",
					optional: true
				},
				{
					name: "className",
					tsType: "string",
					optional: true
				}
			],
			stateBindings: [],
			rootNode: node("ph-root", "card", { width: "full" }, [node("ph-body", "column", {
				gap: 4,
				padding: 5,
				width: "full"
			}, [
				node("ph-row", "row", {
					gap: 4,
					align: "center",
					width: "full"
				}, [node("ph-avatar", "avatar", {
					size: "lg",
					icon: "CircleUser"
				}), node("ph-copy", "column", {
					gap: 1,
					width: "full"
				}, [
					node("ph-name", "text", {
						role: "title",
						text: "Avery Chen",
						bind: "name"
					}),
					node("ph-role", "text", {
						role: "description",
						text: "Product designer",
						bind: "role"
					}),
					node("ph-badge", "badge", {
						variant: "secondary",
						text: "Pro",
						bind: "badge"
					})
				])]),
				node("ph-sep", "separator", {}),
				node("ph-actions", "row", {
					gap: 2,
					wrap: true,
					stackOnMobile: true
				}, [node("ph-message", "button", {
					label: "Message",
					icon: "Mail",
					variant: "default",
					action: "customCallback",
					actionId: "message"
				}), node("ph-view", "button", {
					label: "View profile",
					icon: "ArrowRight",
					variant: "outline",
					action: "customCallback",
					actionId: "view-profile"
				})])
			])])
		},
		{
			id: "empty-state",
			componentName: "EmptyStateAction",
			description: "Quiet empty state with a single primary action.",
			useClient: true,
			propsInterface: [
				{
					name: "title",
					tsType: "string",
					optional: true
				},
				{
					name: "description",
					tsType: "string",
					optional: true
				},
				{
					name: "onAction",
					tsType: "(actionId: string) => void",
					optional: true
				},
				{
					name: "className",
					tsType: "string",
					optional: true
				}
			],
			stateBindings: [],
			rootNode: node("es-root", "column", {
				gap: 3,
				padding: 8,
				align: "center",
				justify: "center",
				border: true,
				rounded: true,
				width: "full"
			}, [
				node("es-icon", "icon", {
					icon: "Inbox",
					size: "xl"
				}),
				node("es-title", "text", {
					role: "title",
					text: "Nothing here yet",
					bind: "title"
				}),
				node("es-copy", "text", {
					role: "description",
					text: "Upload an icon or choose one from the library.",
					bind: "description"
				}),
				node("es-action", "button", {
					label: "Add icon",
					icon: "Plus",
					variant: "default",
					action: "customCallback",
					actionId: "add"
				})
			])
		}
	].map(resolveSchema);
}
function createBlankComponent(existing) {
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
		propsInterface: [{
			name: "className",
			tsType: "string",
			optional: true
		}],
		stateBindings: [],
		rootNode: node(uid("root"), "column", {
			gap: 3,
			padding: 5,
			border: true,
			rounded: true,
			width: "full"
		}, [node(uid(), "text", {
			role: "title",
			text: "New component"
		}), node(uid(), "text", {
			role: "description",
			text: "Insert primitives from the palette."
		})])
	});
}
var STARTER_IDS = [
	"icon-uploader",
	"profile-header",
	"empty-state"
];
var STORAGE_KEY = "stencil.workbench.v1";
var starters = createTemplates();
function containsKind(node, kind) {
	if (node.kind === kind) return true;
	return node.children?.some((child) => containsKind(child, kind)) ?? false;
}
function commit(get, set, recipe, selectedNodeId) {
	const current = get().active();
	const next = resolveSchema(recipe(current));
	set({
		components: get().components.map((item) => item.id === current.id ? next : item),
		...selectedNodeId !== void 0 ? { selectedNodeId } : {}
	});
}
var useWorkbench = create((set, get) => ({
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
		set({
			activeId: id,
			selectedNodeId: schema.rootNode.id,
			pane: "canvas"
		});
	},
	selectNode: (id) => set({ selectedNodeId: id }),
	setViewport: (viewport) => set({ viewport }),
	setPreviewTheme: (previewTheme) => set({ previewTheme }),
	setWireframe: (wireframe) => set({ wireframe }),
	setPane: (pane) => set({ pane }),
	rename: (name) => commit(get, set, (schema) => ({
		...schema,
		componentName: name || schema.componentName
	})),
	setDescription: (description) => commit(get, set, (schema) => ({
		...schema,
		description
	})),
	setUseClient: (useClient) => commit(get, set, (schema) => ({
		...schema,
		useClient
	})),
	patchSelected: (props) => {
		const id = get().selectedNodeId;
		if (!id) return;
		commit(get, set, (schema) => ({
			...schema,
			rootNode: patchNode(schema.rootNode, id, props)
		}));
	},
	moveSelected: (direction) => {
		const id = get().selectedNodeId;
		if (!id) return;
		commit(get, set, (schema) => ({
			...schema,
			rootNode: moveNode(schema.rootNode, id, direction)
		}));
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
		commit(get, set, (current) => ({
			...current,
			rootNode: deleteNode(current.rootNode, id)
		}), parentOf(schema.rootNode, id)?.parentId ?? schema.rootNode.id);
	},
	duplicateSelected: () => {
		const id = get().selectedNodeId;
		if (!id || id === get().active().rootNode.id) return;
		commit(get, set, (schema) => ({
			...schema,
			rootNode: duplicateNode(schema.rootNode, id)
		}));
	},
	insertPalette: (key, explicitParent) => {
		const created = createPaletteNodes(key);
		if (!created.length) return;
		commit(get, set, (schema) => {
			const selectedId = get().selectedNodeId;
			const selected = selectedId ? findNode(schema.rootNode, selectedId) : null;
			const located = selectedId ? parentOf(schema.rootNode, selectedId) : null;
			const target = explicitParent ?? (selected && isContainer(selected.kind) ? selected.id : located?.parentId ?? schema.rootNode.id);
			const index = explicitParent || selected && isContainer(selected.kind) ? void 0 : located ? located.index + 1 : void 0;
			let root = schema.rootNode;
			if (key === "dialog-picker") {
				const [button, dialog] = created;
				root = insertNode(root, target, button, index);
				if (dialog && !containsKind(schema.rootNode, "dialog")) root = insertNode(root, root.id, dialog);
				return {
					...schema,
					rootNode: root
				};
			}
			for (const item of created) root = insertNode(root, target, item, index);
			return {
				...schema,
				rootNode: root
			};
		}, created[0]?.id);
	},
	updateProp: (index, field) => commit(get, set, (schema) => {
		const propsInterface = schema.propsInterface.map((item, itemIndex) => itemIndex === index ? field : item);
		return {
			...schema,
			propsInterface
		};
	}),
	addProp: () => commit(get, set, (schema) => ({
		...schema,
		propsInterface: [...schema.propsInterface, {
			name: `prop${schema.propsInterface.length + 1}`,
			tsType: "string",
			optional: true
		}]
	})),
	removeProp: (index) => commit(get, set, (schema) => ({
		...schema,
		propsInterface: schema.propsInterface.filter((_, itemIndex) => itemIndex !== index)
	})),
	resetStarter: () => {
		const current = get().active();
		if (!STARTER_IDS.includes(current.id)) return;
		const fresh = createTemplates().find((item) => item.id === current.id);
		if (!fresh) return;
		set({
			components: get().components.map((item) => item.id === fresh.id ? fresh : item),
			selectedNodeId: fresh.rootNode.id
		});
	},
	newComponent: () => {
		const blank = createBlankComponent(get().components);
		set({
			components: [...get().components, blank],
			activeId: blank.id,
			selectedNodeId: blank.rootNode.id,
			pane: "canvas"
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
			propsInterface: Array.isArray(incoming.propsInterface) && incoming.propsInterface.length ? incoming.propsInterface : current.propsInterface,
			stateBindings: [],
			rootNode: root
		});
		set({
			components: get().components.map((item) => item.id === current.id ? next : item),
			selectedNodeId: next.rootNode.id
		});
		return true;
	},
	hydrate: () => {
		if (get().hydrated) return;
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			if (raw) {
				const parsed = JSON.parse(raw);
				if (Array.isArray(parsed.components) && parsed.components.length > 0) {
					const components = parsed.components.map((item) => {
						const rootNode = normalizeNode(item.rootNode);
						if (!rootNode || typeof item.componentName !== "string" || typeof item.id !== "string") return null;
						return resolveSchema({
							...item,
							rootNode,
							stateBindings: item.stateBindings ?? []
						});
					}).filter((item) => Boolean(item));
					if (components.length) {
						const activeId = components.some((item) => item.id === parsed.activeId) ? parsed.activeId : components[0].id;
						set({
							components,
							activeId,
							selectedNodeId: components.find((item) => item.id === activeId)?.rootNode.id ?? null,
							previewTheme: parsed.previewTheme === "dark" ? "dark" : "light",
							hydrated: true
						});
						return;
					}
				}
			}
		} catch {}
		set({ hydrated: true });
	}
}));
function persistWorkbench(state) {
	if (!state.hydrated) return;
	localStorage.setItem(STORAGE_KEY, JSON.stringify({
		components: state.components,
		activeId: state.activeId,
		previewTheme: state.previewTheme
	}));
}
function isStarter(id) {
	return STARTER_IDS.includes(id);
}
var VIEWPORTS = [
	{
		id: "desktop",
		label: "Desktop",
		icon: import_tabler_icons_react.IconDeviceDesktop
	},
	{
		id: "tablet",
		label: "Tablet",
		icon: import_tabler_icons_react.IconDeviceTablet
	},
	{
		id: "mobile",
		label: "Mobile",
		icon: import_tabler_icons_react.IconDeviceMobile
	}
];
function useComponentSource() {
	const schema = useWorkbench((state) => state.active());
	return (0, import_react.useMemo)(() => serializeToTsx(schema), [schema]);
}
function Canvas() {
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
	const rename = useWorkbench((state) => state.rename);
	const setUseClient = useWorkbench((state) => state.setUseClient);
	const code = useComponentSource();
	const fileRef = (0, import_react.useRef)(null);
	const objectUrl = (0, import_react.useRef)(null);
	const [value, setValue] = (0, import_react.useState)(null);
	const [fileName, setFileName] = (0, import_react.useState)(null);
	const [meta, setMeta] = (0, import_react.useState)(null);
	const [dialogOpen, setDialogOpen] = (0, import_react.useState)(false);
	const [query, setQuery] = (0, import_react.useState)("");
	const [events, setEvents] = (0, import_react.useState)([]);
	const [propValues, setPropValues] = (0, import_react.useState)({});
	(0, import_react.useEffect)(() => {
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
	function log(message) {
		setEvents((current) => [{
			id: `${Date.now()}`,
			message
		}, ...current].slice(0, 6));
	}
	function revoke() {
		if (!objectUrl.current) return;
		URL.revokeObjectURL(objectUrl.current);
		objectUrl.current = null;
	}
	function measure(url, name) {
		setFileName(name);
		const image = new Image();
		image.onload = () => setMeta(`${image.naturalWidth}×${image.naturalHeight}`);
		image.src = url;
	}
	function commit(next, file) {
		setValue(next);
		log(file ? `onChange(url, ${file.name})` : `onChange(${next ? "url" : "null"})`);
	}
	function onFile(event) {
		const file = event.target.files?.[0];
		event.target.value = "";
		if (!file) return;
		revoke();
		const url = URL.createObjectURL(file);
		objectUrl.current = url;
		measure(url, file.name);
		commit(url, file);
	}
	function onPick(asset) {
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
	const runtime = {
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
		assets: SAMPLE_ASSETS
	};
	const stringProps = schema.propsInterface.filter((field) => field.tsType === "string" && field.name !== "className");
	const selectedNode = selectedId ? findNode(schema.rootNode, selectedId) : null;
	const canDeleteSelected = Boolean(selectedNode && selectedNode.id !== schema.rootNode.id);
	const canvasEmpty = !schema.rootNode.children?.length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
		defaultValue: "preview",
		className: "min-h-0 flex-1",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2 border-b border-border px-3 py-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						"aria-label": "Component name",
						value: schema.componentName,
						onChange: (event) => rename(event.target.value),
						className: "h-11 max-w-56 font-medium"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex rounded-lg bg-muted p-1",
						children: VIEWPORTS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: viewport === item.id ? "secondary" : "ghost",
							"aria-label": item.label,
							onClick: () => setViewport(item.id),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden md:inline",
								children: item.label
							})]
						}, item.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: "outline",
						onClick: () => setPreviewTheme(previewTheme === "dark" ? "light" : "dark"),
						"aria-label": "Toggle preview theme",
						children: [previewTheme === "dark" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_tabler_icons_react.IconSun, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_tabler_icons_react.IconMoon, {}), previewTheme === "dark" ? "Light" : "Dark"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "ml-auto flex items-center gap-2 text-sm text-muted-foreground",
						children: ["Boundaries", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
							checked: wireframe,
							onCheckedChange: setWireframe,
							"aria-label": "Wireframe boundaries"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2 px-3 pt-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
					value: "preview",
					children: "Live preview"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
					value: "code",
					"data-testid": "code-tab",
					children: "TSX"
				})] }), canDeleteSelected && selectedNode ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "lg",
					variant: "outline",
					className: "ml-auto",
					onClick: () => removeNode(selectedNode.id),
					"aria-label": `Delete ${nodeLabel(selectedNode)}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_tabler_icons_react.IconTrash, {}), "Delete"]
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
				value: "preview",
				className: "flex min-h-0 flex-1 flex-col",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: cn("min-h-0 flex-1 overflow-auto p-4 draft-surface", previewTheme === "dark" && "dark"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: cn("mx-auto bg-background text-foreground", viewport === "mobile" && "w-full max-w-frame-sm", viewport === "tablet" && "w-full max-w-frame-md", viewport === "desktop" && "w-full"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: fileRef,
								type: "file",
								accept: "image/*,.svg",
								className: "sr-only",
								onChange: onFile,
								tabIndex: -1,
								"data-testid": "file-input"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SchemaRenderer, {
								node: schema.rootNode,
								runtime,
								isRoot: true
							}),
							canvasEmpty ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm text-muted-foreground text-pretty",
								children: "Nothing placed yet. Add a layout or primitive from the palette."
							}) : null
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-h-48 overflow-auto border-t border-border bg-card px-4 py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
							children: "Test props"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex flex-wrap gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm",
									children: ["value ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-xs text-muted-foreground",
										children: value ? "set" : "empty"
									})]
								}),
								fileName ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm",
									children: fileName
								}) : null,
								meta ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm tabular-nums",
									children: meta
								}) : null,
								stringProps.map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									"aria-label": field.name,
									placeholder: field.name,
									value: propValues[field.name] ?? "",
									onChange: (event) => setPropValues((current) => ({
										...current,
										[field.name]: event.target.value
									})),
									className: "h-11 max-w-48"
								}, field.name))
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-2 space-y-1 font-mono text-xs text-muted-foreground",
							children: [events.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Callbacks appear here." }) : null, events.map((event) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: event.message }, event.id))]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
				value: "code",
				className: "min-h-0 flex-1 overflow-auto bg-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3 border-b border-border px-4 py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
								checked: schema.useClient,
								onCheckedChange: setUseClient,
								"aria-label": "Use client directive"
							}), "\"use client\""]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "outline",
							onClick: () => {
								navigator.clipboard.writeText(code);
								toast.success(`Copied ${schema.componentName}.tsx`);
							},
							children: "Copy"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-auto p-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HighlightedCode, { code })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "px-4 pb-4 text-xs text-muted-foreground",
						children: ["Generated from the schema, not the DOM. Install: ", dependencyCommand(schema).shadcn]
					})
				]
			})
		]
	});
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var refineSchema = createServerFn({ method: "POST" }).validator((input) => {
	const prompt = input?.prompt?.trim() ?? "";
	if (prompt.length < 3) throw new Error("Describe the change you want.");
	if (!input?.schema?.rootNode) throw new Error("Missing schema.");
	return {
		prompt: prompt.slice(0, 2e3),
		schema: input.schema
	};
}).handler(createSsrRpc("8861fccedb2bdfa90970cf9b5f07434331fe608532c3900cf2a79d9cdba096e5"));
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "grid gap-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: label }), children]
	});
}
function Choice({ label, value, options, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
		label,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
			value,
			onValueChange: onChange,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
				"aria-label": label,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
				value: option.value,
				children: option.label
			}, option.value)) })]
		})
	});
}
var SCALES_OPTIONS = SCALES.map((scale) => ({
	value: String(scale),
	label: String(scale)
}));
function Inspector() {
	const schema = useWorkbench((state) => state.active());
	const selectedId = useWorkbench((state) => state.selectedNodeId);
	const patchSelected = useWorkbench((state) => state.patchSelected);
	const removeNode = useWorkbench((state) => state.removeNode);
	const setDescription = useWorkbench((state) => state.setDescription);
	const updateProp = useWorkbench((state) => state.updateProp);
	const addProp = useWorkbench((state) => state.addProp);
	const removeProp = useWorkbench((state) => state.removeProp);
	const replaceActive = useWorkbench((state) => state.replaceActive);
	const node = selectedId ? findNode(schema.rootNode, selectedId) : null;
	const [prompt, setPrompt] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [note, setNote] = (0, import_react.useState)("Gemini 2.5 Flash when a key is set. Otherwise Grok updates the same schema.");
	const props = node?.props;
	function patch(partial) {
		patchSelected(partial);
	}
	async function refine() {
		if (busy || prompt.trim().length < 3) return;
		setBusy(true);
		setNote("Refining schema…");
		try {
			const result = await refineSchema({ data: {
				prompt,
				schema
			} });
			if (!result.ok) {
				setNote(result.error);
				return;
			}
			if (!replaceActive(result.schema)) {
				setNote("The model returned a schema that could not be applied.");
				return;
			}
			setNote(`Updated with ${result.model}.`);
			toast.success(`Schema updated with ${result.model}`);
			setPrompt("");
		} catch (error) {
			setNote(error instanceof Error ? error.message : "Could not refine the schema.");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollArea, {
		className: "h-full",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-6 p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "grid gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
							children: "Component"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium",
							children: schema.componentName
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Description",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								value: schema.description,
								onChange: (event) => setDescription(event.target.value),
								className: "min-h-20 w-full rounded-md border border-input bg-card px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Props interface" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "ghost",
									onClick: addProp,
									children: "Add"
								})]
							}), schema.propsInterface.map((field, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-[1fr_1fr_auto] gap-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										"aria-label": "Prop name",
										value: field.name,
										onChange: (event) => updateProp(index, {
											...field,
											name: event.target.value.replace(/[^A-Za-z0-9_]/g, "")
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										"aria-label": "Prop type",
										value: field.tsType,
										onChange: (event) => updateProp(index, {
											...field,
											tsType: event.target.value
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "icon",
										variant: "ghost",
										"aria-label": "Remove prop",
										onClick: () => removeProp(index),
										children: "×"
									})
								]
							}, `${field.name}-${index}`))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1",
							children: schema.stateBindings.map((binding) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground",
								children: [
									binding.name,
									": ",
									binding.tsType
								]
							}, binding.name))
						})
					]
				}),
				node && props ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "grid gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
							children: [
								node.kind,
								" · ",
								node.id
							]
						}),
						node.id === schema.rootNode.id ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "lg",
							variant: "outline",
							onClick: () => removeNode(node.id),
							"aria-label": `Delete ${node.kind}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_tabler_icons_react.IconTrash, {}), "Delete"]
						}),
						(node.kind === "button" || node.kind === "badge" || node.kind === "text" || node.kind === "dialog" || node.kind === "label" || node.kind === "switch" || node.kind === "toggle" || node.kind === "progress" || node.kind === "input-group" || node.kind === "dropdown-menu" || node.kind === "popover" || node.kind === "tooltip") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: node.kind === "dialog" || node.kind === "popover" ? "Title" : node.kind === "text" || node.kind === "label" ? "Text" : "Label",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: node.kind === "dialog" || node.kind === "popover" ? props.title ?? "" : node.kind === "text" || node.kind === "label" ? props.text ?? "" : props.label ?? "",
								onChange: (event) => patch(node.kind === "dialog" || node.kind === "popover" ? { title: event.target.value } : node.kind === "text" || node.kind === "label" ? { text: event.target.value } : { label: event.target.value })
							})
						}),
						node.kind === "input" || node.kind === "textarea" || node.kind === "select" || node.kind === "combobox" || node.kind === "input-group" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Placeholder",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: props.placeholder ?? "",
								onChange: (event) => patch({ placeholder: event.target.value })
							})
						}) : null,
						node.kind === "select" || node.kind === "combobox" || node.kind === "toggle-group" || node.kind === "breadcrumb" || node.kind === "tabs" || node.kind === "dropdown-menu" || node.kind === "tooltip" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: node.kind === "tooltip" ? "Hint" : "Options",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: props.text ?? "",
								onChange: (event) => patch({ text: event.target.value })
							})
						}) : null,
						node.kind === "switch" || node.kind === "toggle" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "On" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
								checked: Boolean(props.checked),
								onCheckedChange: (checked) => patch({ checked: checked || void 0 })
							})]
						}) : null,
						node.kind === "progress" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Value",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								min: 0,
								max: 100,
								value: props.value ?? 40,
								onChange: (event) => patch({ value: Number(event.target.value) })
							})
						}) : null,
						(node.kind === "button" || node.kind === "badge") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
							label: "Variant",
							value: props.variant ?? "default",
							options: [
								"default",
								"secondary",
								"outline",
								"ghost",
								"destructive"
							].map((value) => ({
								value,
								label: value
							})),
							onChange: (value) => patch({ variant: value })
						}),
						(node.kind === "button" || node.kind === "avatar" || node.kind === "icon") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
							label: "Size",
							value: props.size ?? "default",
							options: [
								"sm",
								"default",
								"lg",
								"icon",
								"xl"
							].map((value) => ({
								value,
								label: value
							})),
							onChange: (value) => patch({ size: value })
						}),
						(node.kind === "button" || node.kind === "avatar" || node.kind === "icon") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Icon",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid max-h-36 grid-cols-6 gap-1 overflow-auto rounded-md border border-border p-1",
								children: ICON_NAMES.map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": name,
									title: name,
									onClick: () => patch({ icon: name }),
									className: `grid size-11 place-items-center rounded-md ${props.icon === name ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconByName, {
										name,
										className: "size-4"
									})
								}, name))
							})
						}),
						node.kind === "button" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
							label: "Action",
							value: props.action ?? "none",
							options: [
								["none", "None"],
								["triggerFileUpload", "Upload file"],
								["openAssetDialog", "Open asset dialog"],
								["clearValue", "Clear value"],
								["customCallback", "Custom callback"]
							].map(([value, label]) => ({
								value,
								label
							})),
							onChange: (value) => patch({ action: value })
						}) : null,
						(node.kind === "button" || node.kind === "badge" || node.kind === "avatar" || node.kind === "text") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
							label: "Disable when",
							value: props.disableWhen ?? "never",
							options: [
								["never", "Never"],
								["empty", "Value is empty"],
								["filled", "Value is set"]
							].map(([value, label]) => ({
								value,
								label
							})),
							onChange: (value) => patch({ disableWhen: value })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
							label: "Hide when",
							value: props.hideWhen ?? "never",
							options: [
								["never", "Never"],
								["empty", "Value is empty"],
								["filled", "Value is set"]
							].map(([value, label]) => ({
								value,
								label
							})),
							onChange: (value) => patch({ hideWhen: value })
						})] }),
						(node.kind === "avatar" || node.kind === "text" || node.kind === "badge" || node.kind === "input") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
							label: "Role",
							value: props.role ?? "none",
							options: [
								"none",
								"preview",
								"filename",
								"meta",
								"search",
								"title",
								"description"
							].map((value) => ({
								value,
								label: value
							})),
							onChange: (value) => patch({ role: value })
						}),
						(node.kind === "row" || node.kind === "column" || node.kind === "grid" || node.kind === "card") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
								label: "Gap",
								value: String(props.gap ?? 3),
								options: SCALES_OPTIONS,
								onChange: (value) => patch({ gap: Number(value) })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
								label: "Padding",
								value: String(props.padding ?? 0),
								options: SCALES_OPTIONS,
								onChange: (value) => patch({ padding: Number(value) })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
								label: "Align",
								value: props.align ?? "stretch",
								options: [
									"start",
									"center",
									"end",
									"stretch"
								].map((value) => ({
									value,
									label: value
								})),
								onChange: (value) => patch({ align: value })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
								label: "Justify",
								value: props.justify ?? "start",
								options: [
									"start",
									"center",
									"end",
									"between"
								].map((value) => ({
									value,
									label: value
								})),
								onChange: (value) => patch({ justify: value })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Border" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
									checked: Boolean(props.border),
									onCheckedChange: (checked) => patch({ border: checked || void 0 })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Rounded" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
									checked: Boolean(props.rounded),
									onCheckedChange: (checked) => patch({ rounded: checked || void 0 })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Full width" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
									checked: props.width === "full",
									onCheckedChange: (checked) => patch({ width: checked ? "full" : "auto" })
								})]
							})
						] }),
						node.kind === "row" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Stack on mobile" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
								checked: Boolean(props.stackOnMobile),
								onCheckedChange: (checked) => patch({ stackOnMobile: checked || void 0 })
							})]
						}) : null,
						(node.kind === "grid" || node.kind === "asset-grid") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
							label: "Columns",
							value: String(props.columns ?? 2),
							options: [
								1,
								2,
								3,
								4,
								5,
								6
							].map((value) => ({
								value: String(value),
								label: String(value)
							})),
							onChange: (value) => patch({ columns: Number(value) })
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Select a node in the outline or preview."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "grid gap-2 border-t border-border pt-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-semibold",
							children: "Refine with Gemini"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground text-pretty",
							children: note
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							value: prompt,
							onChange: (event) => setPrompt(event.target.value),
							placeholder: "Add a max file size warning badge below the buttons and stack the actions vertically on mobile.",
							className: "min-h-24 w-full rounded-md border border-input bg-card px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: refine,
							disabled: busy || prompt.trim().length < 3,
							children: busy ? "Refining…" : "Update schema"
						})
					]
				})
			]
		})
	});
}
function TreeRows({ node, depth }) {
	const selectedId = useWorkbench((state) => state.selectedNodeId);
	const selectNode = useWorkbench((state) => state.selectNode);
	const moveSelected = useWorkbench((state) => state.moveSelected);
	const duplicateSelected = useWorkbench((state) => state.duplicateSelected);
	const removeNode = useWorkbench((state) => state.removeNode);
	const insertPalette = useWorkbench((state) => state.insertPalette);
	const selected = selectedId === node.id;
	const rootId = useWorkbench((state) => state.active().rootNode.id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: cn("min-w-0 rounded-md", selected && "bg-card shadow-lift"),
			onDragOver: (event) => event.preventDefault(),
			onDrop: (event) => {
				event.preventDefault();
				event.stopPropagation();
				const key = event.dataTransfer.getData("text/plain");
				if (!key) return;
				insertPalette(key, isContainer(node.kind) ? node.id : void 0);
				selectNode(node.id);
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 items-center gap-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => selectNode(node.id),
					className: "flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-md px-2 text-left text-sm",
					style: { paddingLeft: `${depth + .5}rem` },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "w-16 shrink-0 truncate text-xs tracking-wide text-muted-foreground uppercase",
						children: node.kind
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate",
						children: nodeLabel(node)
					})]
				}), node.id === rootId ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "icon",
					variant: "ghost",
					className: "shrink-0",
					"aria-label": `Delete ${nodeLabel(node)}`,
					onClick: (event) => {
						event.stopPropagation();
						removeNode(node.id);
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_tabler_icons_react.IconTrash, {})
				})]
			}), selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-1 px-2 pb-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "icon",
						variant: "ghost",
						"aria-label": "Move up",
						onClick: () => moveSelected("up"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_tabler_icons_react.IconChevronUp, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "icon",
						variant: "ghost",
						"aria-label": "Move down",
						onClick: () => moveSelected("down"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_tabler_icons_react.IconChevronDown, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "icon",
						variant: "ghost",
						"aria-label": "Nest into previous",
						onClick: () => moveSelected("nest"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_tabler_icons_react.IconChevronsRight, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "icon",
						variant: "ghost",
						"aria-label": "Unnest",
						onClick: () => moveSelected("unnest"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_tabler_icons_react.IconChevronsLeft, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "icon",
						variant: "ghost",
						"aria-label": "Duplicate",
						disabled: node.id === rootId,
						onClick: duplicateSelected,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_tabler_icons_react.IconCopyPlus, {})
					})
				]
			}) : null]
		}), node.children?.map((child) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TreeRows, {
			node: child,
			depth: depth + 1
		}, child.id))]
	});
}
function Sidebar() {
	const components = useWorkbench((state) => state.components);
	const activeId = useWorkbench((state) => state.activeId);
	const selectComponent = useWorkbench((state) => state.selectComponent);
	const newComponent = useWorkbench((state) => state.newComponent);
	const resetStarter = useWorkbench((state) => state.resetStarter);
	const insertPalette = useWorkbench((state) => state.insertPalette);
	const root = useWorkbench((state) => state.active().rootNode);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollArea, {
		className: "h-full",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-w-0 flex-col gap-6 overflow-x-hidden p-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "flex flex-col gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
								children: "Templates"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "outline",
								onClick: newComponent,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_tabler_icons_react.IconPlus, {}), "New"]
							})]
						}),
						components.map((component) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => selectComponent(component.id),
							className: cn("rounded-lg border border-transparent px-3 py-2 text-left", component.id === activeId ? "border-border bg-card shadow-lift" : "hover:bg-card/70"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-sm font-medium",
								children: component.componentName
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-0.5 block text-xs text-muted-foreground text-pretty",
								children: component.description
							})]
						}, component.id)),
						isStarter(activeId) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "sm",
							onClick: resetStarter,
							children: "Reset starter"
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "flex flex-col gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
						children: "Palette"
					}), [
						"Layout",
						"Primitives",
						"Forms",
						"Overlays"
					].map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: group
						}), PALETTE.filter((item) => item.group === group).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							draggable: true,
							onDragStart: (event) => event.dataTransfer.setData("text/plain", item.key),
							onClick: () => insertPalette(item.key),
							className: "flex min-h-11 items-center gap-3 rounded-lg px-2 text-left hover:bg-card",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-8 place-items-center rounded-md bg-card text-primary shadow-lift",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconByName, {
									name: item.icon,
									className: "size-4"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-sm font-medium",
								children: item.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xs text-muted-foreground",
								children: item.hint
							})] })]
						}, item.key))]
					}, group))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "flex min-w-0 flex-col gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xs font-medium tracking-wide text-muted-foreground uppercase",
							children: "Outline"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TreeRows, {
							node: root,
							depth: 0
						}),
						root.children?.length ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "px-2 text-sm text-muted-foreground text-pretty",
							children: "No placed components. Add a layout or primitive from the palette."
						})
					]
				})
			]
		})
	});
}
var PANES = [
	{
		id: "build",
		label: "Build"
	},
	{
		id: "canvas",
		label: "Preview"
	},
	{
		id: "inspect",
		label: "Inspect"
	}
];
function Workbench() {
	const pane = useWorkbench((state) => state.pane);
	const setPane = useWorkbench((state) => state.setPane);
	const schema = useWorkbench((state) => state.active());
	const code = useComponentSource();
	const deps = dependencyCommand(schema);
	const [depsOpen, setDepsOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		useWorkbench.getState().hydrate();
		return useWorkbench.subscribe((state) => persistWorkbench(state));
	}, []);
	function copyCode() {
		navigator.clipboard.writeText(code).then(() => {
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TooltipProvider, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-dvh flex-col overflow-hidden bg-background text-foreground",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "flex items-center gap-3 border-b border-border bg-card px-3 py-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-11 place-items-center rounded-md bg-primary text-primary-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_tabler_icons_react.IconFrame, { className: "size-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 leading-tight",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold tracking-tight",
								children: "Stencil"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "hidden text-xs text-muted-foreground sm:block",
								children: "Component workbench"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "ml-auto flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "lg",
									variant: "default",
									onClick: copyCode,
									"aria-label": "Copy tsx",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_tabler_icons_react.IconCopy, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden sm:inline",
										children: "Copy .tsx"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "lg",
									variant: "outline",
									onClick: downloadCode,
									"aria-label": "Download tsx",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_tabler_icons_react.IconDownload, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden sm:inline",
										children: "Download"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "lg",
									variant: "outline",
									onClick: () => setDepsOpen(true),
									"aria-label": "Dependencies",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_tabler_icons_react.IconPackage, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden md:inline",
										children: "Dependencies"
									})]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-3 gap-1 border-b border-border p-2 xl:hidden",
					children: PANES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "lg",
						variant: pane === item.id ? "secondary" : "ghost",
						onClick: () => setPane(item.id),
						children: item.label
					}, item.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-h-0 flex-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
							className: cn("min-h-0 w-full flex-col border-r border-border bg-muted/50 xl:w-sidebar xl:shrink-0", pane === "build" ? "flex" : "hidden xl:flex"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sidebar, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
							className: cn("min-h-0 min-w-0 flex-1 flex-col", pane === "canvas" ? "flex" : "hidden xl:flex"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Canvas, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
							className: cn("min-h-0 w-full flex-col border-l border-border bg-card xl:w-inspector xl:shrink-0", pane === "inspect" ? "flex" : "hidden xl:flex"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Inspector, {})
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: depsOpen,
			onOpenChange: setDepsOpen,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "CLI dependencies" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
					"Primitives used by ",
					schema.componentName,
					". The file also imports ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "cn" }),
					" from",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "@/lib/utils" }),
					"."
				] })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "overflow-auto rounded-lg bg-muted p-3 font-mono text-xs",
					children: deps.shadcn
				}),
				deps.npm ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "overflow-auto rounded-lg bg-muted p-3 font-mono text-xs",
					children: deps.npm
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => {
						navigator.clipboard.writeText([deps.shadcn, deps.npm].filter(Boolean).join("\n"));
						toast.success("Copied install command");
					},
					children: "Copy install command"
				})
			] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, { position: "bottom-right" })
	] });
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Workbench, {});
}
export { Home as component };
