import { getCollection } from "astro:content";

export interface ActivityView {
  id: string;
  title: string;
  category: string;
  dateLabel: string;
  location: string;
  summary: string;
  paragraphs: string[];
  highlightQuote?: string;
  afterHighlight?: string;
  closingQuote?: string;
  images: string[];
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function formatInlineMarkdown(str: string): string {
  const escaped = escapeHtml(str);
  return escaped
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-bold text-ocean-950">$1</strong>')
    .replace(/\*(.+?)\*/g, '<strong class="font-bold text-ocean-950">$1</strong>')
    .replace(/_(.+?)_/g, '<em class="italic">$1</em>');
}

export function renderActivityBlockHtml(block: string): string {
  if (block.startsWith("### ")) {
    return `<h4 class="text-base sm:text-lg font-extrabold text-ocean-950 pt-2 text-left">${formatInlineMarkdown(block.slice(4))}</h4>`;
  }
  if (block.startsWith("> ")) {
    return `<blockquote class="rounded-2xl bg-violet-100/75 border-l-4 border-violet-600 px-4 py-3 text-sm font-bold text-ocean-950">${formatInlineMarkdown(block.slice(2))}</blockquote>`;
  }
  return `<p>${formatInlineMarkdown(block)}</p>`;
}

export async function getPublishedActivities(): Promise<ActivityView[]> {
  const entries = await getCollection("actividades", ({ data }) => data.published !== false);

  return entries
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
    .map((entry) => {
      const rawBody = (entry.body || "").trim();
      const paragraphs = rawBody
        .split(/\n{2,}/)
        .map((p) => p.replace(/\n+/g, " ").trim())
        .filter(Boolean);

      const formattedDate =
        entry.data.dateLabel ||
        entry.data.date.toLocaleDateString("es-CL", {
          day: "numeric",
          month: "long",
          year: "numeric",
        });

      return {
        id: entry.id,
        title: entry.data.title,
        category: entry.data.category,
        dateLabel: formattedDate,
        location: entry.data.location,
        summary: entry.data.summary,
        paragraphs: paragraphs.length > 0 ? paragraphs : [entry.data.summary],
        highlightQuote: entry.data.highlightQuote,
        afterHighlight: entry.data.afterHighlight,
        closingQuote: entry.data.closingQuote,
        images: entry.data.images,
      };
    });
}
