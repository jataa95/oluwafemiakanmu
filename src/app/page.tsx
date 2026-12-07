import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { HomeAbout, HomeCta, HomeSeries, HomeWorks } from "@/components/HomeSections";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <HomeWorks />
      <HomeSeries />
      <HomeAbout />
      <HomeCta />
    </>
  );
}
