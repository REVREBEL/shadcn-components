import { createServerFn } from "@tanstack/react-start";
import type { ComponentSchema } from "@/lib/schema/types";

const INSTRUCTIONS = `You edit a ComponentSchema for a visual React workbench. Return only JSON, no markdown.
Shape:
{
  "componentName": "PascalCase",
  "description": "string",
  "useClient": true,
  "propsInterface": [{"name":"className","tsType":"string","optional":true}],
  "rootNode": {"id":"string","kind":"column","props":{},"children":[]}
}
Allowed kind: row, column, grid, card, button, avatar, input, badge, dialog, separator, icon, text, scroll-area, asset-grid, label, textarea, select, combobox, switch, toggle, toggle-group, input-group, calendar, progress, breadcrumb, tabs, dropdown-menu, popover, tooltip, accordion, alert, alert-dialog, aspect-ratio, attachment, bubble, button-group, carousel, chart, checkbox, code-block, collapsible, command, context-menu, direction, drawer, empty, field, hover-card, input-otp, item, kbd, marker, menubar, message, message-scroller, native-select, navigation-menu, pagination, questionnaire, radio-group, resizable, sheet, sidebar, skeleton, slider, spinner, table, toast, trace.
Useful props: label, text, title, placeholder, variant (default|secondary|outline|ghost|destructive), size (sm|default|lg|icon|xl), icon (PascalCase lucide name), action (none|triggerFileUpload|openAssetDialog|clearValue|customCallback), actionId, disableWhen (never|empty|filled), hideWhen, role (none|preview|meta|filename|search|title|description), bind, gap, align, justify, padding, border, rounded, columns, rows, wrap, width (auto|full), stackOnMobile, checked, value (0-100), databaseNotation, textAlign, fontSize, fontWeight, fontFamily, letterSpacing, paddingTop, paddingBottom, paddingLeft, paddingRight, color. Text style props accept a CSS token such as text-sm or a raw value such as 14px, and apply to text, label, badge, kbd, and marker. An input, textarea, select, combobox, input-group, native-select, or input-otp may contain label children, which render above the control. columns is 1-6 on grid and column. rows is 1-6 on row. databaseNotation is a short note naming the table or API that should populate that node; it is emitted as a code comment. Option lists for select, combobox, toggle-group, breadcrumb, tabs, and dropdown-menu go in text as comma-separated labels.
gap and padding must be 0, 1, 2, 3, 4, 5, 6, or 8.
Preserve ids of nodes you keep. Do not return HTML or TSX.`;

function extractJson(text: string): unknown {
  const trimmed = text.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/);
  const raw = fenced?.[1] ?? trimmed;
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start < 0 || end <= start) throw new Error("The model did not return JSON.");
  return JSON.parse(raw.slice(start, end + 1));
}

async function callGemini(apiKey: string, prompt: string) {
  const { GoogleGenAI } = await import("@google/genai");
  const ai = new GoogleGenAI({ apiKey });
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      temperature: 0.2,
      maxOutputTokens: 8000,
      responseMimeType: "application/json",
    },
  });
  return response.text ?? "";
}

async function callGrok(apiKey: string, prompt: string) {
  const response = await fetch("https://api.x.ai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "grok-4.5",
      temperature: 0.2,
      max_tokens: 8000,
      messages: [
        { role: "system", content: INSTRUCTIONS },
        { role: "user", content: prompt },
      ],
    }),
  });
  if (!response.ok) throw new Error(`AI request failed (${response.status}).`);
  const body = (await response.json()) as { choices?: { message?: { content?: string } }[] };
  return body.choices?.[0]?.message?.content ?? "";
}

export const refineSchema = createServerFn({ method: "POST" })
  .validator((input: { prompt: string; schema: ComponentSchema }) => {
    const prompt = input?.prompt?.trim() ?? "";
    if (prompt.length < 3) throw new Error("Describe the change you want.");
    if (!input?.schema?.rootNode) throw new Error("Missing schema.");
    return { prompt: prompt.slice(0, 2000), schema: input.schema };
  })
  .handler(async ({ data }) => {
    const prompt = `${INSTRUCTIONS}\n\nRequest:\n${data.prompt}\n\nCurrent schema:\n${JSON.stringify(data.schema)}`;
    const geminiKey =
      process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY;
    try {
      const text = geminiKey
        ? await callGemini(geminiKey, prompt)
        : process.env.XAI_API_KEY
          ? await callGrok(process.env.XAI_API_KEY, prompt)
          : null;
      if (!text) return { ok: false as const, error: "AI is not available in this environment." };
      const parsed = extractJson(text) as { schema?: ComponentSchema } & Partial<ComponentSchema>;
      const schema = (parsed.schema ?? parsed) as ComponentSchema;
      if (!schema.rootNode) return { ok: false as const, error: "The model returned a schema without a root." };
      return {
        ok: true as const,
        model: geminiKey ? "gemini-2.5-flash" : "grok-4.5",
        schema,
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : "Could not refine the schema.";
      return { ok: false as const, error: message };
    }
  });
