type Report = { title: string; summary: string; highlights: string[]; recommendations: string[] };

// A leading = + - @ can run as a formula in spreadsheet apps.
const cell = (value: string) => `"${(/^[=+\-@\t\r]/.test(value) ? `'${value}` : value).replaceAll('"', '""')}"`;

export function toCsv(r: Report) {
  const rows = [["Section", "Text"], ["Title", r.title], ["Summary", r.summary], ...r.highlights.map((x) => ["Highlight", x]), ...r.recommendations.map((x) => ["Recommendation", x])];
  return rows.map((row) => row.map(cell).join(",")).join("\r\n");
}

export function toMarkdown(r: Report) {
  const list = (items: string[]) => items.map((x) => `- ${x}`).join("\n");
  return `# ${r.title}\n\n${r.summary}\n\n## Highlights\n\n${list(r.highlights)}\n\n## Recommendations\n\n${list(r.recommendations)}\n`;
}
