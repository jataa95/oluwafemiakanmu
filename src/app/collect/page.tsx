import type { Metadata } from "next";
import { Collect } from "@/components/Collect";
import { Faq } from "@/components/Faq";

export const metadata: Metadata = {
  title: "Collect",
  description:
    "How to collect an original painting by Oluwafemi Akanmu: inquiry, secure purchase, worldwide shipping in a protective tube, and framing.",
  alternates: { canonical: "/collect" },
};

export default function CollectPage() {
  return (
    <>
      <Collect asPage />
      <Faq />
    </>
  );
}
