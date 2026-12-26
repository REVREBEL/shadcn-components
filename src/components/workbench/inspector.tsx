import { useState, type ReactNode } from "react";
import { IconTrash } from "@tabler/icons-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { refineSchema } from "@/lib/ai/refine";
import { ICON_NAMES, IconByName } from "@/lib/icons";
import { useWorkbench } from "@/lib/schema/store";
import { findNode } from "@/lib/schema/tree";
import type { NodeProps, Scale } from "@/lib/schema/types";
import { isTextStyleKind, REGISTERED_KINDS, SCALES } from "@/lib/schema/types";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="grid gap-1.5">
      <Label>{label}</Label>
      {children}
    </label>
  );
}

function Choice({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
}) {
  return (
    <Field label={label}>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger aria-label={label}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}

const SCALES_OPTIONS = SCALES.map((scale) => ({ value: String(scale), label: String(scale) }));

export function Inspector() {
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
  const [prompt, setPrompt] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("Gemini 2.5 Flash when a key is set. Otherwise Grok updates the same schema.");

  const props = node?.props;

  function patch(partial: Partial<NodeProps>) {
    patchSelected(partial);
  }

  async function refine() {
    if (busy || prompt.trim().length < 3) return;
    setBusy(true);
    setNote("Refining schema…");
    try {
      const result = await refineSchema({ data: { prompt, schema } });
      if (!result.ok) {
        setNote(result.error);
        return;
      }
      const applied = replaceActive(result.schema);
      if (!applied) {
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

  return (
    <ScrollArea className="h-full">
      <div className="flex flex-col gap-6 p-4">
        <section className="grid gap-3">
          <h2 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Component</h2>
          <p className="text-sm font-medium">{schema.componentName}</p>
          <Field label="Description">
            <textarea
              value={schema.description}
              onChange={(event) => setDescription(event.target.value)}
              className="min-h-20 w-full rounded-md border border-input bg-card px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </Field>
          <div className="grid gap-2">
            <div className="flex items-center justify-between">
              <Label>Props interface</Label>
              <Button size="sm" variant="ghost" onClick={addProp}>
                Add
              </Button>
            </div>
            {schema.propsInterface.map((field, index) => (
              <div key={`${field.name}-${index}`} className="grid grid-cols-[1fr_1fr_auto] gap-1">
                <Input
                  aria-label="Prop name"
                  value={field.name}
                  onChange={(event) => updateProp(index, { ...field, name: event.target.value.replace(/[^A-Za-z0-9_]/g, "") })}
                />
                <Input
                  aria-label="Prop type"
                  value={field.tsType}
                  onChange={(event) => updateProp(index, { ...field, tsType: event.target.value })}
                />
                <Button size="icon" variant="ghost" aria-label="Remove prop" onClick={() => removeProp(index)}>
                  ×
                </Button>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-1">
            {schema.stateBindings.map((binding) => (
              <span key={binding.name} className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">
                {binding.name}: {binding.tsType}
              </span>
            ))}
          </div>
        </section>

        {node && props ? (
          <section className="grid gap-3">
            <h2 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              {node.kind} · {node.id}
            </h2>
            {node.id === schema.rootNode.id ? null : (
              <Button
                size="lg"
                variant="outline"
                onClick={() => removeNode(node.id)}
                aria-label={`Delete ${node.kind}`}
              >
                <IconTrash />
                Delete
              </Button>
            )}
            <Field label="Database notation">
              <Input
                value={props.databaseNotation ?? ""}
                placeholder="Table or API, such as users or GET /api/icons"
                onChange={(event) => patch({ databaseNotation: event.target.value || undefined })}
              />
            </Field>
            {(node.kind === "button" ||
              node.kind === "badge" ||
              node.kind === "text" ||
              node.kind === "dialog" ||
              node.kind === "label" ||
              node.kind === "switch" ||
              node.kind === "toggle" ||
              node.kind === "progress" ||
              node.kind === "input-group" ||
              node.kind === "dropdown-menu" ||
              node.kind === "popover" ||
              node.kind === "tooltip") && (
              <Field
                label={
                  node.kind === "dialog" || node.kind === "popover"
                    ? "Title"
                    : node.kind === "text" || node.kind === "label"
                      ? "Text"
                      : "Label"
                }
              >
                <Input
                  value={
                    node.kind === "dialog" || node.kind === "popover"
                      ? props.title ?? ""
                      : node.kind === "text" || node.kind === "label"
                        ? props.text ?? ""
                        : props.label ?? ""
                  }
                  onChange={(event) =>
                    patch(
                      node.kind === "dialog" || node.kind === "popover"
                        ? { title: event.target.value }
                        : node.kind === "text" || node.kind === "label"
                          ? { text: event.target.value }
                          : { label: event.target.value },
                    )
                  }
                />
              </Field>
            )}
            {node.kind === "input" ||
            node.kind === "textarea" ||
            node.kind === "select" ||
            node.kind === "combobox" ||
            node.kind === "input-group" ? (
              <Field label="Placeholder">
                <Input value={props.placeholder ?? ""} onChange={(event) => patch({ placeholder: event.target.value })} />
              </Field>
            ) : null}
            {node.kind === "select" ||
            node.kind === "combobox" ||
            node.kind === "toggle-group" ||
            node.kind === "breadcrumb" ||
            node.kind === "tabs" ||
            node.kind === "dropdown-menu" ||
            node.kind === "tooltip" ? (
              <Field label={node.kind === "tooltip" ? "Hint" : "Options"}>
                <Input value={props.text ?? ""} onChange={(event) => patch({ text: event.target.value })} />
              </Field>
            ) : null}
            {REGISTERED_KINDS.has(node.kind) ? (
              <>
                <Field label="Label">
                  <Input value={props.label ?? ""} onChange={(event) => patch({ label: event.target.value })} />
                </Field>
                <Field label="Title">
                  <Input value={props.title ?? ""} onChange={(event) => patch({ title: event.target.value })} />
                </Field>
                <Field label="Text">
                  <Input value={props.text ?? ""} onChange={(event) => patch({ text: event.target.value })} />
                </Field>
              </>
            ) : null}
            {node.kind === "switch" || node.kind === "toggle" ? (
              <div className="flex items-center justify-between gap-3">
                <Label>On</Label>
                <Switch checked={Boolean(props.checked)} onCheckedChange={(checked) => patch({ checked: checked || undefined })} />
              </div>
            ) : null}
            {node.kind === "progress" ? (
              <Field label="Value">
                <Input
                  type="number"
                  min={0}
                  max={100}
                  value={props.value ?? 40}
                  onChange={(event) => patch({ value: Number(event.target.value) })}
                />
              </Field>
            ) : null}
            {(node.kind === "button" || node.kind === "badge") && (
              <Choice
                label="Variant"
                value={props.variant ?? "default"}
                options={["default", "secondary", "outline", "ghost", "destructive"].map((value) => ({ value, label: value }))}
                onChange={(value) => patch({ variant: value as NodeProps["variant"] })}
              />
            )}
            {(node.kind === "button" || node.kind === "avatar" || node.kind === "icon") && (
              <Choice
                label="Size"
                value={props.size ?? "default"}
                options={["sm", "default", "lg", "icon", "xl"].map((value) => ({ value, label: value }))}
                onChange={(value) => patch({ size: value as NodeProps["size"] })}
              />
            )}
            {(node.kind === "button" || node.kind === "avatar" || node.kind === "icon") && (
              <Field label="Icon">
                <div className="grid max-h-36 grid-cols-6 gap-1 overflow-auto rounded-md border border-border p-1">
                  {ICON_NAMES.map((name) => (
                    <button
                      key={name}
                      type="button"
                      aria-label={name}
                      title={name}
                      onClick={() => patch({ icon: name })}
                      className={`grid size-11 place-items-center rounded-md ${props.icon === name ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}
                    >
                      <IconByName name={name} className="size-4" />
                    </button>
                  ))}
                </div>
              </Field>
            )}
            {node.kind === "button" ? (
              <Choice
                label="Action"
                value={props.action ?? "none"}
                options={[
                  ["none", "None"],
                  ["triggerFileUpload", "Upload file"],
                  ["openAssetDialog", "Open asset dialog"],
                  ["clearValue", "Clear value"],
                  ["customCallback", "Custom callback"],
                ].map(([value, label]) => ({ value, label }))}
                onChange={(value) => patch({ action: value as NodeProps["action"] })}
              />
            ) : null}
            {(node.kind === "button" || node.kind === "badge" || node.kind === "avatar" || node.kind === "text") && (
              <>
                <Choice
                  label="Disable when"
                  value={props.disableWhen ?? "never"}
                  options={[
                    ["never", "Never"],
                    ["empty", "Value is empty"],
                    ["filled", "Value is set"],
                  ].map(([value, label]) => ({ value, label }))}
                  onChange={(value) => patch({ disableWhen: value as NodeProps["disableWhen"] })}
                />
                <Choice
                  label="Hide when"
                  value={props.hideWhen ?? "never"}
                  options={[
                    ["never", "Never"],
                    ["empty", "Value is empty"],
                    ["filled", "Value is set"],
                  ].map(([value, label]) => ({ value, label }))}
                  onChange={(value) => patch({ hideWhen: value as NodeProps["hideWhen"] })}
                />
              </>
            )}
            {(node.kind === "avatar" || node.kind === "text" || node.kind === "badge" || node.kind === "input") && (
              <Choice
                label="Role"
                value={props.role ?? "none"}
                options={["none", "preview", "filename", "meta", "search", "title", "description"].map((value) => ({
                  value,
                  label: value,
                }))}
                onChange={(value) => patch({ role: value as NodeProps["role"] })}
              />
            )}
            {(node.kind === "row" || node.kind === "column" || node.kind === "grid" || node.kind === "card") && (
              <>
                <Choice
                  label="Gap"
                  value={String(props.gap ?? 3)}
                  options={SCALES_OPTIONS}
                  onChange={(value) => patch({ gap: Number(value) as Scale })}
                />
                <Choice
                  label="Padding"
                  value={String(props.padding ?? 0)}
                  options={SCALES_OPTIONS}
                  onChange={(value) => patch({ padding: Number(value) as Scale })}
                />
                <Choice
                  label="Align"
                  value={props.align ?? "stretch"}
                  options={["start", "center", "end", "stretch"].map((value) => ({ value, label: value }))}
                  onChange={(value) => patch({ align: value as NodeProps["align"] })}
                />
                <Choice
                  label="Justify"
                  value={props.justify ?? "start"}
                  options={["start", "center", "end", "between"].map((value) => ({ value, label: value }))}
                  onChange={(value) => patch({ justify: value as NodeProps["justify"] })}
                />
                <div className="flex items-center justify-between gap-3">
                  <Label>Border</Label>
                  <Switch checked={Boolean(props.border)} onCheckedChange={(checked) => patch({ border: checked || undefined })} />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <Label>Rounded</Label>
                  <Switch checked={Boolean(props.rounded)} onCheckedChange={(checked) => patch({ rounded: checked || undefined })} />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <Label>Full width</Label>
                  <Switch
                    checked={props.width === "full"}
                    onCheckedChange={(checked) => patch({ width: checked ? "full" : "auto" })}
                  />
                </div>
              </>
            )}
            {node.kind === "row" ? (
              <>
                <Choice
                  label="Number of rows"
                  value={String(props.rows ?? 1)}
                  options={[1, 2, 3, 4, 5, 6].map((value) => ({ value: String(value), label: String(value) }))}
                  onChange={(value) => patch({ rows: Number(value) })}
                />
                <div className="flex items-center justify-between gap-3">
                  <Label>Stack on mobile</Label>
                  <Switch
                    checked={Boolean(props.stackOnMobile)}
                    onCheckedChange={(checked) => patch({ stackOnMobile: checked || undefined })}
                  />
                </div>
              </>
            ) : null}
            {isTextStyleKind(node.kind) ? (
              <>
                <Field label="Text align">
                  <Input
                    value={props.textAlign ?? ""}
                    placeholder="left, right, center, or text-center"
                    onChange={(event) => patch({ textAlign: event.target.value || undefined })}
                  />
                </Field>
                <Field label="Font size">
                  <Input
                    value={props.fontSize ?? ""}
                    placeholder="text-sm or 14px"
                    onChange={(event) => patch({ fontSize: event.target.value || undefined })}
                  />
                </Field>
                <Field label="Font weight">
                  <Input
                    value={props.fontWeight ?? ""}
                    placeholder="font-semibold or 600"
                    onChange={(event) => patch({ fontWeight: event.target.value || undefined })}
                  />
                </Field>
                <Field label="Font family">
                  <Input
                    value={props.fontFamily ?? ""}
                    placeholder="font-sans or Georgia, serif"
                    onChange={(event) => patch({ fontFamily: event.target.value || undefined })}
                  />
                </Field>
                <Field label="Letter spacing">
                  <Input
                    value={props.letterSpacing ?? ""}
                    placeholder="tracking-wide or 0.04em"
                    onChange={(event) => patch({ letterSpacing: event.target.value || undefined })}
                  />
                </Field>
                <Field label="Top padding">
                  <Input
                    value={props.paddingTop ?? ""}
                    placeholder="pt-2 or 8px"
                    onChange={(event) => patch({ paddingTop: event.target.value || undefined })}
                  />
                </Field>
                <Field label="Bottom padding">
                  <Input
                    value={props.paddingBottom ?? ""}
                    placeholder="pb-2 or 8px"
                    onChange={(event) => patch({ paddingBottom: event.target.value || undefined })}
                  />
                </Field>
                <Field label="Left padding">
                  <Input
                    value={props.paddingLeft ?? ""}
                    placeholder="pl-2 or 8px"
                    onChange={(event) => patch({ paddingLeft: event.target.value || undefined })}
                  />
                </Field>
                <Field label="Right padding">
                  <Input
                    value={props.paddingRight ?? ""}
                    placeholder="pr-2 or 8px"
                    onChange={(event) => patch({ paddingRight: event.target.value || undefined })}
                  />
                </Field>
                <Field label="Color">
                  <Input
                    value={props.color ?? ""}
                    placeholder="text-primary or #1f1f1f"
                    onChange={(event) => patch({ color: event.target.value || undefined })}
                  />
                </Field>
              </>
            ) : null}
            {node.kind === "column" ? (
              <Choice
                label="Number of columns"
                value={String(props.columns ?? 1)}
                options={[1, 2, 3, 4, 5, 6].map((value) => ({ value: String(value), label: String(value) }))}
                onChange={(value) => patch({ columns: Number(value) })}
              />
            ) : null}
            {(node.kind === "grid" || node.kind === "asset-grid") && (
              <Choice
                label="Columns"
                value={String(props.columns ?? 2)}
                options={[1, 2, 3, 4, 5, 6].map((value) => ({ value: String(value), label: String(value) }))}
                onChange={(value) => patch({ columns: Number(value) })}
              />
            )}
          </section>
        ) : (
          <p className="text-sm text-muted-foreground">Select a node in the outline or preview.</p>
        )}

        <section className="grid gap-2 border-t border-border pt-4">
          <h2 className="text-sm font-semibold">Refine with Gemini</h2>
          <p className="text-xs text-muted-foreground text-pretty">{note}</p>
          <textarea
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            placeholder="Add a max file size warning badge below the buttons and stack the actions vertically on mobile."
            className="min-h-24 w-full rounded-md border border-input bg-card px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <Button onClick={refine} disabled={busy || prompt.trim().length < 3}>
            {busy ? "Refining…" : "Update schema"}
          </Button>
        </section>
      </div>
    </ScrollArea>
  );
}
