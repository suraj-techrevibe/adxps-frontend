import { redirect } from "next/navigation";
import { parseSearchParam } from "@workspace/utils/parse-search-params";

/**
 * /events?type=...&location=...&date=...
 *
 * Maps incoming params to the /search page's query format:
 *   type / category  → category
 *   location         → location
 *   date             → date
 *   keywords         → keywords
 *
 * Slug-style values (e.g. "performing-visual-arts", "sydney-nsw")
 * are converted to human-readable strings by replacing hyphens with spaces.
 */
type EventsPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function slugToLabel(value: string): string {
  return value
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export default async function EventsPage({ searchParams }: EventsPageProps) {
  const params = await searchParams;

  const type = parseSearchParam(params.type, "string");
  const category = parseSearchParam(params.category, "string");
  const location = parseSearchParam(params.location, "string");
  const date = parseSearchParam(params.date, "string");
  const keywords = parseSearchParam(params.keywords, "string");

  const query = new URLSearchParams();

  // category takes priority; fall back to type (slug-encoded category)
  const resolvedCategory = category.length
    ? category
    : type.length
      ? slugToLabel(type)
      : "";

  if (resolvedCategory.length) query.set("category", resolvedCategory);

  if (location.length) {
    // Strip trailing region suffix like "-nsw", "-vic" etc. for cleaner location search
    const cleanLocation = slugToLabel(location.replace(/-[a-z]{2,3}$/, ""));
    query.set("location", cleanLocation);
  }

  if (date.length) query.set("date", date);
  if (keywords.length) query.set("keywords", keywords);

  redirect(`/search${query.toString() ? `?${query.toString()}` : ""}`);
}
