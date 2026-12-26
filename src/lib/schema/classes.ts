import { isTextStyleKind, type NodeProps, type Scale, type SchemaNode } from "./types";
import type { CSSProperties } from "react";

const GAP: Record<Scale, string> = {
  0: "gap-0",
  1: "gap-1",
  2: "gap-2",
  3: "gap-3",
  4: "gap-4",
  5: "gap-5",
  6: "gap-6",
  8: "gap-8",
};

const PAD: Record<Scale, string> = {
  0: "p-0",
  1: "p-1",
  2: "p-2",
  3: "p-3",
  4: "p-4",
  5: "p-5",
  6: "p-6",
  8: "p-8",
};

const COLS: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
  5: "grid-cols-5",
  6: "grid-cols-6",
};

const ROWS: Record<number, string> = {
  1: "grid-rows-1",
  2: "grid-rows-2",
  3: "grid-rows-3",
  4: "grid-rows-4",
  5: "grid-rows-5",
  6: "grid-rows-6",
};

function count(value: number | undefined, fallback: number) {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.min(6, Math.max(1, Math.round(value)));
}

function scale(value: number | undefined, fallback: Scale): Scale {
  if (value === 0 || value === 1 || value === 2 || value === 3 || value === 4 || value === 5 || value === 6 || value === 8) {
    return value;
  }
  return fallback;
}

export function nodeClassName(node: SchemaNode, parentKind?: SchemaNode["kind"]): string {
  const p = node.props;
  const classes: string[] = [];

  if (node.kind === "row") {
    const rows = count(p.rows, 1);
    if (rows > 1) {
      classes.push("grid", ROWS[rows] ?? "grid-rows-2", p.stackOnMobile ? "grid-flow-row sm:grid-flow-col" : "grid-flow-col");
    } else {
      classes.push(p.stackOnMobile ? "flex flex-col sm:flex-row" : "flex flex-row");
      if (p.wrap || p.stackOnMobile) classes.push("flex-wrap");
    }
  }
  if (node.kind === "column") {
    const cols = count(p.columns, 1);
    if (cols > 1) classes.push("grid", COLS[cols] ?? "grid-cols-2");
    else classes.push("flex flex-col");
  }
  if (node.kind === "grid" || node.kind === "asset-grid") {
    const cols = count(p.columns, node.kind === "asset-grid" ? 4 : 2);
    classes.push("grid", COLS[cols] ?? "grid-cols-2");
  }
  if (node.kind === "row" || node.kind === "column" || node.kind === "grid" || node.kind === "asset-grid" || node.kind === "card") {
    classes.push(GAP[scale(p.gap, node.kind === "asset-grid" ? 2 : 3)]);
  }
  if (p.align === "start") classes.push("items-start");
  if (p.align === "center") classes.push("items-center");
  if (p.align === "end") classes.push("items-end");
  if (p.align === "stretch") classes.push("items-stretch");
  if (p.justify === "start") classes.push("justify-start");
  if (p.justify === "center") classes.push("justify-center");
  if (p.justify === "end") classes.push("justify-end");
  if (p.justify === "between") classes.push("justify-between");
  if ((node.kind === "column" || node.kind === "row") && p.align === "center" && p.justify === "center") {
    classes.push("text-center");
  }
  if (p.padding != null) classes.push(PAD[scale(p.padding, 0)]);
  if (p.border && node.kind !== "card") classes.push("border border-border bg-card");
  if (p.rounded && node.kind !== "card") classes.push("rounded-xl");
  if (node.kind === "column" && parentKind === "row") classes.push("min-w-0 flex-1");
  else if (p.width === "full") classes.push("w-full min-w-0");
  if (node.kind === "text" && p.role === "title") classes.push("text-base font-semibold text-foreground text-balance");
  if (node.kind === "text" && p.role === "description") classes.push("max-w-sm text-sm text-muted-foreground text-pretty");
  if (node.kind === "text" && p.role === "filename") classes.push("truncate text-sm font-medium text-foreground");
  if (node.kind === "text" && (!p.role || p.role === "none")) classes.push("text-sm text-foreground");
  if (isTextStyleKind(node.kind)) classes.push(...textStyleClasses(p));
  if (node.kind === "label") classes.push(p.textAlign ? "w-full" : "w-fit");
  if (node.kind === "scroll-area") classes.push("h-64 w-full");
  if (node.kind === "avatar") {
    classes.push(p.size === "sm" ? "size-8" : p.size === "lg" ? "size-16" : "size-10");
  }
  if (node.kind === "icon") {
    classes.push(
      p.size === "xl" ? "size-10" : p.size === "lg" ? "size-8" : "size-5",
      "text-muted-foreground",
    );
  }
  if (
    (node.kind === "textarea" ||
      node.kind === "select" ||
      node.kind === "combobox" ||
      node.kind === "input-group" ||
      node.kind === "progress" ||
      node.kind === "tabs") &&
    p.width === "full"
  ) {
    classes.push("w-full min-w-0");
  }
  return classes.join(" ");
}

function tokenOrValue(value: string | undefined) {
  return value?.trim() ?? "";
}

function looksLikeClass(value: string, prefixes: string[]) {
  return prefixes.some((prefix) => value === prefix || value.startsWith(`${prefix}-`) || value.startsWith(`${prefix}:`));
}

function cssLength(value: string) {
  return /^-?\d+(\.\d+)?$/.test(value) ? `${value}px` : value;
}

export function textStyleClasses(props: NodeProps): string[] {
  const classes: string[] = [];
  const align = tokenOrValue(props.textAlign);
  if (align === "left" || align === "right" || align === "center" || align === "justify") classes.push(`text-${align}`);
  else if (looksLikeClass(align, ["text"])) classes.push(align);

  const size = tokenOrValue(props.fontSize);
  if (looksLikeClass(size, ["text"])) classes.push(size);

  const weight = tokenOrValue(props.fontWeight);
  if (looksLikeClass(weight, ["font"])) classes.push(weight);

  const family = tokenOrValue(props.fontFamily);
  if (looksLikeClass(family, ["font"]) && !family.includes(",")) classes.push(family);

  const tracking = tokenOrValue(props.letterSpacing);
  if (looksLikeClass(tracking, ["tracking"])) classes.push(tracking);

  const pads: [string | undefined, string][] = [
    [props.paddingTop, "pt"],
    [props.paddingBottom, "pb"],
    [props.paddingLeft, "pl"],
    [props.paddingRight, "pr"],
  ];
  for (const [raw, prefix] of pads) {
    const value = tokenOrValue(raw);
    if (looksLikeClass(value, [prefix, "p"])) classes.push(value);
  }

  const color = tokenOrValue(props.color);
  if (looksLikeClass(color, ["text"])) classes.push(color);
  return classes;
}

export function nodeStyle(node: SchemaNode): CSSProperties | undefined {
  if (!isTextStyleKind(node.kind)) return undefined;
  const p = node.props;
  const style: CSSProperties = {};
  const align = tokenOrValue(p.textAlign);
  if (align && align !== "left" && align !== "right" && align !== "center" && align !== "justify" && !looksLikeClass(align, ["text"])) {
    style.textAlign = align as CSSProperties["textAlign"];
  }
  const size = tokenOrValue(p.fontSize);
  if (size && !looksLikeClass(size, ["text"])) style.fontSize = cssLength(size);
  const weight = tokenOrValue(p.fontWeight);
  if (weight && !looksLikeClass(weight, ["font"])) style.fontWeight = weight;
  const family = tokenOrValue(p.fontFamily);
  if (family && !(looksLikeClass(family, ["font"]) && !family.includes(","))) style.fontFamily = family;
  const tracking = tokenOrValue(p.letterSpacing);
  if (tracking && !looksLikeClass(tracking, ["tracking"])) style.letterSpacing = cssLength(tracking);
  const padMap = [
    ["paddingTop", p.paddingTop, "pt"],
    ["paddingBottom", p.paddingBottom, "pb"],
    ["paddingLeft", p.paddingLeft, "pl"],
    ["paddingRight", p.paddingRight, "pr"],
  ] as const;
  for (const [cssKey, raw, prefix] of padMap) {
    const value = tokenOrValue(raw);
    if (value && !looksLikeClass(value, [prefix, "p"])) style[cssKey] = cssLength(value);
  }
  const color = tokenOrValue(p.color);
  if (color && !looksLikeClass(color, ["text"])) style.color = color;
  return Object.keys(style).length ? style : undefined;
}
