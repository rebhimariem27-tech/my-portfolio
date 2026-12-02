import { FadeIn } from "./FadeIn";
import { ContactButton } from "./Buttons";
import { useContent } from "@/lib/i18n";

export function ContactSection() {
  const { PROFILE, UI } = useContent();
  const links = [
    { label: "LinkedIn", href: PROFILE.linkedin },
    { label: "GitHub", href: PROFILE.github },
  ].filter((l) => l.href);

  return (
    <section
      id="contact"
      className="relative z-30 -mt-10 sm:-mt-12 md:-mt-14 flex flex-col items-center gap-10 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-28 pb-12"
      style={{ backgroundColor: "#0C0C0C", overflowX: "clip" }}
    >
      <FadeIn
        as="h2"
        y={40}
        className="hero-heading text-center font-black uppercase leading-none tracking-tight"
        style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
      >
        {UI.talkTitle}
      </FadeIn>

      <FadeIn delay={0.1} y={20} className="max-w-xl text-center">
        <p
          className="font-light leading-relaxed text-[#D7E2EA]"
          style={{ fontSize: "clamp(1rem, 2vw, 1.3rem)" }}
        >
          {UI.talkText}
        </p>
      </FadeIn>

      <FadeIn delay={0.2} y={20} className="flex flex-wrap items-center justify-center gap-4">
        <ContactButton href={`mailto:${PROFILE.email}`} label={UI.emailMe} />
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[#D7E2EA]/50 px-6 py-3 text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70"
          >
            {l.label}
          </a>
        ))}
      </FadeIn>

      <FadeIn
        delay={0.3}
        y={10}
        className="flex flex-col items-center gap-1 text-center text-sm font-light text-[#D7E2EA]/60"
      >
        <span>{PROFILE.email}</span>
        <span>
          {PROFILE.phone} · {PROFILE.location}
        </span>
      </FadeIn>

      <p className="mt-10 text-xs font-light uppercase tracking-widest text-[#D7E2EA]/40">
        © {new Date().getFullYear()} {PROFILE.name}
      </p>
    </section>
  );
}
