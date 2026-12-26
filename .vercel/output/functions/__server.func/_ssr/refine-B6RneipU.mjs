import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
// node_modules/.nitro/vite/services/ssr/assets/refine-B6RneipU.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var INSTRUCTIONS = `You edit a ComponentSchema for a visual React workbench. Return only JSON, no markdown.
Shape:
{
  "componentName": "PascalCase",
  "description": "string",
  "useClient": true,
  "propsInterface": [{"name":"className","tsType":"string","optional":true}],
  "rootNode": {"id":"string","kind":"column","props":{},"children":[]}
}
Allowed kind: row, column, grid, card, button, avatar, input, badge, dialog, separator, icon, text, scroll-area, asset-grid, label, textarea, select, combobox, switch, toggle, toggle-group, input-group, calendar, progress, breadcrumb, tabs, dropdown-menu, popover, tooltip.
Useful props: label, text, title, placeholder, variant (default|secondary|outline|ghost|destructive), size (sm|default|lg|icon|xl), icon (PascalCase lucide name), action (none|triggerFileUpload|openAssetDialog|clearValue|customCallback), actionId, disableWhen (never|empty|filled), hideWhen, role (none|preview|meta|filename|search|title|description), bind, gap, align, justify, padding, border, rounded, columns, wrap, width (auto|full), stackOnMobile, checked, value (0-100). Option lists for select, combobox, toggle-group, breadcrumb, tabs, and dropdown-menu go in text as comma-separated labels.
gap and padding must be 0, 1, 2, 3, 4, 5, 6, or 8.
Preserve ids of nodes you keep. Do not return HTML or TSX.`;
function extractJson(text) {
	const trimmed = text.trim();
	const raw = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/)?.[1] ?? trimmed;
	const start = raw.indexOf("{");
	const end = raw.lastIndexOf("}");
	if (start < 0 || end <= start) throw new Error("The model did not return JSON.");
	return JSON.parse(raw.slice(start, end + 1));
}
async function callGemini(apiKey, prompt) {
	const { GoogleGenAI } = await import("../_libs/@google/genai.mjs");
	return (await new GoogleGenAI({ apiKey }).models.generateContent({
		model: "gemini-2.5-flash",
		contents: prompt,
		config: {
			temperature: .2,
			maxOutputTokens: 8e3,
			responseMimeType: "application/json"
		}
	})).text ?? "";
}
async function callGrok(apiKey, prompt) {
	const response = await fetch("https://api.x.ai/v1/chat/completions", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${apiKey}`
		},
		body: JSON.stringify({
			model: "grok-4.5",
			temperature: .2,
			max_tokens: 8e3,
			messages: [{
				role: "system",
				content: INSTRUCTIONS
			}, {
				role: "user",
				content: prompt
			}]
		})
	});
	if (!response.ok) throw new Error(`AI request failed (${response.status}).`);
	return (await response.json()).choices?.[0]?.message?.content ?? "";
}
var refineSchema_createServerFn_handler = createServerRpc({
	id: "8861fccedb2bdfa90970cf9b5f07434331fe608532c3900cf2a79d9cdba096e5",
	name: "refineSchema",
	filename: "src/lib/ai/refine.ts"
}, (opts) => refineSchema.__executeServer(opts));
var refineSchema = createServerFn({ method: "POST" }).validator((input) => {
	const prompt = input?.prompt?.trim() ?? "";
	if (prompt.length < 3) throw new Error("Describe the change you want.");
	if (!input?.schema?.rootNode) throw new Error("Missing schema.");
	return {
		prompt: prompt.slice(0, 2e3),
		schema: input.schema
	};
}).handler(refineSchema_createServerFn_handler, async ({ data }) => {
	const prompt = `${INSTRUCTIONS}\n\nRequest:\n${data.prompt}\n\nCurrent schema:\n${JSON.stringify(data.schema)}`;
	const geminiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY;
	try {
		const text = geminiKey ? await callGemini(geminiKey, prompt) : process.env.XAI_API_KEY ? await callGrok(process.env.XAI_API_KEY, prompt) : null;
		if (!text) return {
			ok: false,
			error: "AI is not available in this environment."
		};
		const parsed = extractJson(text);
		const schema = parsed.schema ?? parsed;
		if (!schema.rootNode) return {
			ok: false,
			error: "The model returned a schema without a root."
		};
		return {
			ok: true,
			model: geminiKey ? "gemini-2.5-flash" : "grok-4.5",
			schema
		};
	} catch (error) {
		return {
			ok: false,
			error: error instanceof Error ? error.message : "Could not refine the schema."
		};
	}
});
export { refineSchema_createServerFn_handler };
