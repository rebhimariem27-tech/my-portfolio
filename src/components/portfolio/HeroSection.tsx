import { lazy, Suspense } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { FadeIn } from "./FadeIn";
import { useContent } from "@/lib/i18n";
const Avatar3D = lazy(() => import("./Avatar3D"));

export function HeroSection() {
  const { NAV_LINKS, HERO_TAGLINE } = useContent();

  return (
    <section
      className="relative flex h-screen flex-col"
      style={{ backgroundColor: "#0C0C0C", overflowX: "clip" }}
    >
      <FadeIn as="nav" delay={0} y={-20} className="relative z-20 px-6 md:px-10 pt-6 md:pt-8">
        <ul className="flex items-center justify-between">
          {NAV_LINKS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </FadeIn>

      <div className="overflow-hidden">
        <FadeIn
          as="h1"
          delay={0.15}
          y={40}
          className="hero-heading w-full whitespace-nowrap text-center font-black uppercase tracking-tight leading-none mt-6 sm:mt-4 md:-mt-5 text-[11vw] sm:text-[12vw] md:text-[13vw] lg:text-[13.5vw]"
        >
          Hi, i&apos;m mariem
        </FadeIn>
      </div>

      <div className="mt-auto flex items-end justify-between px-6 md:px-10 pb-7 sm:pb-8 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-50 sm:max-w-100 md:max-w-65"
            style={{ fontSize: "clamp(1.2rem, 5vw, 1.7rem)" }}
          >
            {HERO_TAGLINE}
          </p>
        </FadeIn>
      </div>

      <FadeIn
        delay={0.6}
        y={30}
        className="absolute left-1/2 z-10 h-[70vh] w-[90vw] -translate-x-1/2 bottom-0 sm:h-[85vh] md:h-[95vh] lg:h-screen"
      >
        <ClientOnly fallback={null}>
          <Suspense fallback={null}>
            <Avatar3D />
          </Suspense>
        </ClientOnly>
      </FadeIn>
    </section>
  );
}
