import { FadeIn } from "./FadeIn";
import { useContent } from "@/lib/i18n";

export function ServicesSection() {
  const { SKILLS, UI } = useContent();

  return (
    <section
      id="skills"
      className="relative rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
      style={{ backgroundColor: "#FFFFFF", overflowX: "clip" }}
    >
      <FadeIn
        as="h2"
        delay={0}
        y={40}
        className="text-center font-black uppercase leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
        style={{ fontSize: "clamp(3rem, 12vw, 160px)", color: "#0C0C0C" }}
      >
        {UI.skillsTitle}
      </FadeIn>

      <div className="mx-auto max-w-5xl">
        {SKILLS.map((service, i) => (
          <FadeIn
            key={service.number}
            delay={i * 0.1}
            y={30}
            className="flex items-start gap-5 sm:gap-8 md:gap-12 py-8 sm:py-10 md:py-12"
            style={{
              borderTop: i === 0 ? "1px solid rgba(12, 12, 12, 0.15)" : undefined,
              borderBottom: "1px solid rgba(12, 12, 12, 0.15)",
            }}
          >
            <span
              className="font-black leading-none"
              style={{ fontSize: "clamp(3rem, 10vw, 140px)", color: "#0C0C0C" }}
            >
              {service.number}
            </span>
            <div className="flex flex-col gap-3 pt-1" style={{ color: "#0C0C0C" }}>
              <h3
                className="font-medium uppercase leading-tight"
                style={{ fontSize: "clamp(1rem, 2.2vw, 2.1rem)" }}
              >
                {service.name}
              </h3>
              <p
                className="font-light leading-relaxed max-w-2xl"
                style={{ fontSize: "clamp(0.85rem, 1.6vw, 1.25rem)", opacity: 0.6 }}
              >
                {service.description}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
