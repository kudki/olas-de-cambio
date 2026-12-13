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
