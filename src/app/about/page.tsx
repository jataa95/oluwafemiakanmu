import type { Metadata } from "next";
import { About } from "@/components/About";

export const metadata: Metadata = {
  title: "About the artist",
  description:
    "Biography, artist statement, education and exhibitions of Oluwafemi Akanmu, a mixed-media artist born in 1994 in Ogbomoso, Nigeria.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <About />;
}
