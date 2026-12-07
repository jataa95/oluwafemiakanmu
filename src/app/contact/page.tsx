import type { Metadata } from "next";
import { InquirySection } from "@/components/Inquiry";

export const metadata: Metadata = {
  title: "Inquire",
  description:
    "Ask about an original painting, request a shipping quote, or start a commission with Oluwafemi Akanmu.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <InquirySection />;
}
