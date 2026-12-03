import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FadeIn } from "./FadeIn";
import { ProjectLinkButton } from "./Buttons";
import type { Project } from "@/lib/profile";
import { useContent } from "@/lib/i18n";

const RADIUS = "rounded-[32px] sm:rounded-[44px] md:rounded-[56px]";

function ProjectCard({
  project,
  index,
  total,
  progress,
}: {
  project: Project;
  index: number;
  total: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const { UI } = useContent();
  const targetScale = 1 - (total - 1 - index) * 0.02;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);

  return (
    <div className="mb-8 md:sticky md:top-24 md:mb-0 md:flex md:min-h-[88vh] md:items-start md:justify-center lg:top-28">
      <motion.div
        style={{ scale, top: `${index * 22}px`, backgroundColor: "#0C0C0C" }}
        className={`relative w-full border-2 border-[#D7E2EA] p-5 sm:p-7 md:p-9 ${RADIUS}`}
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
            <span
              className="font-black leading-none text-[#D7E2EA]"
              style={{ fontSize: "clamp(3rem, 9vw, 120px)" }}
            >
              {project.number}
            </span>
            <div className="flex flex-col gap-1 text-[#D7E2EA]">
              <span className="font-light uppercase tracking-widest text-xs sm:text-sm opacity-60">
                {project.category} · {project.period}
              </span>
              <h3
                className="font-medium uppercase leading-tight"
                style={{ fontSize: "clamp(1.1rem, 2.2vw, 2.1rem)" }}
              >
                {project.name}
              </h3>
            </div>
          </div>
          <ProjectLinkButton
            {...(project.href !== undefined ? { href: project.href } : {})}
            label={UI.viewProject}
          />
        </div>

        <div className="mt-6 grid gap-6 md:mt-8 md:grid-cols-[1.6fr_1fr] md:gap-10">
          <div className="flex flex-col gap-4 text-[#D7E2EA]">
            <p
              className="font-normal leading-relaxed"
              style={{ fontSize: "clamp(1rem, 1.5vw, 1.25rem)" }}
            >
              {project.summary}
            </p>
            <ul className="flex flex-col gap-2.5">
              {project.highlights.map((h) => (
                <li
                  key={h}
                  className="relative pl-5 font-light leading-relaxed opacity-75 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-[#B600A8]"
                  style={{ fontSize: "clamp(0.9rem, 1.2vw, 1.05rem)" }}
                >
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-6">
            {project.video && (
              <div className="relative w-full aspect-video overflow-hidden rounded-xl bg-black">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={project.poster}
                  className="absolute inset-0 block w-full h-full object-contain"
                >
                  <source src={project.video} type="video/mp4" />
                  Your browser does not support HTML video.
                </video>
              </div>
            )}
            {project.metric && (
              <div className="rounded-3xl border border-[#D7E2EA]/25 p-5 text-center">
                <div className="hero-heading text-4xl font-black leading-none sm:text-5xl">
                  {project.metric.value}
                </div>
                <div className="mt-2 text-xs font-light uppercase tracking-widest text-[#D7E2EA]/70">
                  {project.metric.label}
                </div>
              </div>
            )}
            <div className="flex flex-wrap gap-2">
              {project.stack.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-[#D7E2EA]/30 px-3 py-1 text-xs font-medium uppercase tracking-wider text-[#D7E2EA]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function ProjectsSection() {
  const { PROJECTS, UI } = useContent();
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-28 pb-24"
      style={{ backgroundColor: "#0C0C0C", overflowX: "clip" }}
    >
      <FadeIn
        as="h2"
        delay={0}
        y={40}
        className="hero-heading text-center font-black uppercase leading-none tracking-tight"
        style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
      >
        {UI.projectsTitle}
      </FadeIn>

      <div className="mt-10">
        {PROJECTS.map((project, i) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={i}
            total={PROJECTS.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}
