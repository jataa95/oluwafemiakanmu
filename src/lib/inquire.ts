export const INQUIRE_EVENT = "oa:inquire";

export type InquiryIntent = {
  /** Artwork slug, or a general topic such as "commission" */
  topic?: string;
};

/** Prefill the inquiry form with a topic and scroll it into view. */
export function requestInquiry(topic?: string) {
  window.dispatchEvent(new CustomEvent<InquiryIntent>(INQUIRE_EVENT, { detail: { topic } }));
  document.getElementById("inquire")?.scrollIntoView({ behavior: "smooth", block: "start" });
}
