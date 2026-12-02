import { createFileRoute } from "@tanstack/react-router";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { MarqueeSection } from "@/components/portfolio/MarqueeSection";
import { AboutSection } from "@/components/portfolio/AboutSection";
import { ServicesSection } from "@/components/portfolio/ServicesSection";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { ExperienceSection } from "@/components/portfolio/ExperienceSection";
import { ContactSection } from "@/components/portfolio/ContactSection";
import { LangToggle } from "@/components/portfolio/LangToggle";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mariem Rebhi — AI for Telecom & Agentic AI Engineer" },
      {
        name: "description",
        content:
          "Mariem Rebhi, ICT engineering student at ENIT and SYSCOM research master's candidate: AI for 5G/6G and intelligent networks, agentic multimodal RAG, multi-agent systems, reinforcement learning and network automation.",
      },
      { property: "og:title", content: "Mariem Rebhi — AI for Telecom & Agentic AI Engineer" },
      {
        property: "og:description",
        content:
          "NetRAG (Huawei), 5G/6G EM-exposure optimization, RL intrusion detection, explainable credit-risk ML and biometric security projects by Mariem Rebhi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main style={{ backgroundColor: "#0C0C0C", overflowX: "clip" }}>
      <LangToggle />
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection />
    </main>
  );
}
