import { FadeIn } from "./FadeIn";
import { type TimelineEntry } from "@/lib/profile";
import { useContent } from "@/lib/i18n";

function Timeline({ heading, items }: { heading: string; items: TimelineEntry[] }) {
  const { UI } = useContent();

  return (
    <div>
      <FadeIn
        as="h3"
        y={20}
        className="mb-8 text-2xl font-black uppercase tracking-tight sm:text-3xl"
      >
        {heading}
      </FadeIn>
      <ol className="relative ml-2 border-l-2 border-[#0C0C0C]/15">
        {items.map((e, i) => (
          <FadeIn
            as="li"
            key={e.title}
            delay={i * 0.08}
            y={20}
            className="relative pb-10 pl-8 last:pb-0"
          >
            <span
              className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-white"
              style={{
                background: e.current ? "linear-gradient(123deg, #B600A8, #BE4C00)" : "#0C0C0C",
              }}
            />
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium uppercase tracking-widest opacity-50">
                {e.period}
                {e.place ? ` · ${e.place}` : ""}
              </span>
              {e.current && (
                <span className="rounded-full bg-[#0C0C0C] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-widest text-white">
                  {UI.current}
                </span>
              )}
            </div>
            <h4 className="mt-1 text-lg font-medium leading-snug sm:text-xl">{e.title}</h4>
            {e.detail && <p className="mt-1 font-light leading-relaxed opacity-65">{e.detail}</p>}
            {e.bullets && (
              <ul className="mt-2 flex flex-col gap-1.5">
                {e.bullets.map((b) => (
                  <li
                    key={b}
                    className="relative pl-4 font-light leading-relaxed opacity-65 before:absolute before:left-0 before:top-[0.65em] before:h-1 before:w-1 before:rounded-full before:bg-[#B600A8]"
                  >
                    {b}
                  </li>
                ))}
              </ul>
            )}
          </FadeIn>
        ))}
      </ol>
    </div>
  );
}

export function ExperienceSection() {
  const { EXPERIENCE, LEADERSHIP, EDUCATION, CERTIFICATIONS, LANGUAGES, UI } = useContent();

  return (
    <section
      id="experience"
      className="relative z-20 -mt-10 sm:-mt-12 md:-mt-14 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
      style={{ backgroundColor: "#FFFFFF", color: "#0C0C0C", overflowX: "clip" }}
    >
      <FadeIn
        as="h2"
        y={40}
        className="mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-24"
        style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
      >
        {UI.journeyTitle}
      </FadeIn>

      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2 md:gap-20">
        <div className="flex flex-col gap-14">
          <Timeline heading={UI.experience} items={EXPERIENCE} />
          <Timeline heading={UI.leadership} items={LEADERSHIP} />
        </div>
        <div className="flex flex-col gap-14">
          <Timeline heading={UI.education} items={EDUCATION} />
          <div>
            <FadeIn
              as="h3"
              y={20}
              className="mb-6 text-2xl font-black uppercase tracking-tight sm:text-3xl"
            >
              {UI.certifications}
            </FadeIn>
            <ul className="flex flex-col">
              {CERTIFICATIONS.map((c) => (
                <li
                  key={c.name}
                  className="flex items-baseline justify-between gap-4 py-3"
                  style={{ borderTop: "1px solid rgba(12, 12, 12, 0.15)" }}
                >
                  <div>
                    <span className="font-medium leading-snug">{c.name}</span>
                    <span className="block text-sm font-light opacity-60">{c.issuer}</span>
                  </div>
                  <span className="shrink-0 text-xs font-medium uppercase tracking-widest opacity-50">
                    {c.date}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <FadeIn
              as="h3"
              y={20}
              className="mb-6 text-2xl font-black uppercase tracking-tight sm:text-3xl"
            >
              {UI.languages}
            </FadeIn>
            <div className="flex flex-wrap gap-2">
              {LANGUAGES.map((l) => (
                <span
                  key={l.name}
                  className="rounded-full border border-[#0C0C0C]/25 px-4 py-1.5 text-sm font-medium uppercase tracking-wider"
                >
                  {l.name} · {l.level}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
