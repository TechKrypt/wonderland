/**
 * HOME — full storytelling homepage composed of sections.
 */
import { useSEO } from "@/hooks/useSEO";
import { Hero } from "@/components/sections/home/Hero";
import { Welcome } from "@/components/sections/home/Welcome";
import { AboutSnapshot } from "@/components/sections/home/AboutSnapshot";
import { ImpactStats } from "@/components/sections/home/ImpactStats";
import { FeaturedProjects } from "@/components/sections/home/FeaturedProjects";
import { UpcomingEvents } from "@/components/sections/home/UpcomingEvents";
import { WhyJoin } from "@/components/sections/home/WhyJoin";
import { Testimonials } from "@/components/sections/home/Testimonials";
import { LatestNews } from "@/components/sections/home/LatestNews";
import { Partners } from "@/components/sections/home/Partners";
import { NewsletterCTA } from "@/components/sections/home/NewsletterCTA";
import { FinalCTA } from "@/components/sections/home/FinalCTA";

export default function Home() {
  useSEO(
    "Home",
    "A borderless community of young professionals serving humanity through service projects, leadership training and professional development.",
  );

  return (
    <>
      <Hero />
      <Welcome />
      <AboutSnapshot />
      <ImpactStats />
      <FeaturedProjects />
      <UpcomingEvents />
      <WhyJoin />
      <Testimonials />
      <LatestNews />
      <Partners />
      <NewsletterCTA />
      <FinalCTA />
    </>
  );
}
