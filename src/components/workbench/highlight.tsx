const TOKEN =
  /(\/\/.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b(?:import|from|export|function|const|let|return|if|else|interface|type|async|await|null|true|false|new|void)\b)/gm;

function parts(line: string) {
  const chunks: { text: string; kind: "plain" | "keyword" | "string" | "comment" }[] = [];
  let last = 0;
  for (const match of line.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > last) chunks.push({ text: line.slice(last, index), kind: "plain" });
    const text = match[0];
    const kind = text.startsWith("//") ? "comment" : text.startsWith('"') || text.startsWith("'") || text.startsWith("`") ? "string" : "keyword";
    chunks.push({ text, kind });
    last = index + text.length;
  }
  if (last < line.length) chunks.push({ text: line.slice(last), kind: "plain" });
  return chunks;
}

export function HighlightedCode({ code }: { code: string }) {
  const lines = code.split("\n");
  return (
    <pre className="min-w-max font-mono text-xs leading-relaxed text-foreground">
      {lines.map((line, index) => (
        <div key={index} className="flex">
          <span className="w-10 shrink-0 pr-3 text-right text-muted-foreground tabular-nums select-none">{index + 1}</span>
          <span>
            {parts(line).length === 0
              ? " "
              : parts(line).map((part, partIndex) => (
              <span
                key={partIndex}
                className={
                  part.kind === "keyword"
                    ? "text-primary"
                    : part.kind === "string"
                      ? "text-foreground"
                      : part.kind === "comment"
                        ? "text-muted-foreground"
                        : undefined
                }
              >
                {part.text || " "}
              </span>
            ))}
          </span>
        </div>
      ))}
    </pre>
  );
}
