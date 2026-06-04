import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { Metrics } from "@/components/sections/Metrics";
import { PracticePreview } from "@/components/sections/PracticePreview";
import { CaseStudyFeature } from "@/components/sections/CaseStudyFeature";
import { Philosophy } from "@/components/sections/Philosophy";
import { InsightsPreview } from "@/components/sections/InsightsPreview";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "Michael Oladejo — Regulatory Risk & RegTech Advisory",
  description:
    "Helping banks turn regulatory complexity into operating models, controlled data workflows, and evidence senior stakeholders can defend. Basel, IFRS 9, RegTech, and reporting advisory.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Metrics />
      <Philosophy />
      <PracticePreview />
      <CaseStudyFeature />
      <InsightsPreview />
      <ContactCTA />
    </>
  );
}
