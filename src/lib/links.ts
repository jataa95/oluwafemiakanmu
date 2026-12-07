/** URL helpers so every page links to works and the inquiry form the same way. */
export const workHref = (slug: string) => `/works/${slug}`;

/** Contact page, optionally prefilled with an artwork slug or a topic such as "commission". */
export const inquireHref = (topic?: string) =>
  topic ? `/contact?topic=${encodeURIComponent(topic)}` : "/contact";
