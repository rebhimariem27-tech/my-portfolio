import { useEffect, useRef, useState } from "react";
import { MARQUEE_ROWS } from "@/lib/profile";

function Row({ items, offset, direction }: { items: string[]; offset: number; direction: 1 | -1 }) {
  const tripled = [...items, ...items, ...items];
  return (
    <div
      className="flex gap-3 sm:gap-4"
      style={{
        transform: `translateX(${direction * (offset - 200)}px)`,
        willChange: "transform",
      }}
    >
      {tripled.map((label, i) => (
        <span
          key={i}
          className="shrink-0 whitespace-nowrap rounded-full border border-[#D7E2EA]/25 px-6 py-3 text-lg font-medium uppercase tracking-wider text-[#D7E2EA] sm:px-8 sm:py-4 sm:text-2xl md:text-3xl"
        >
          {label}
        </span>
      ))}
    </div>
  );
}

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const sectionTop = el.getBoundingClientRect().top + window.scrollY;
      setOffset((window.scrollY - sectionTop + window.innerHeight) * 0.3);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Technologies"
      className="pt-24 sm:pt-32 md:pt-40 pb-10"
      style={{ backgroundColor: "#0C0C0C", overflowX: "clip" }}
    >
      <div className="flex flex-col gap-3 sm:gap-4">
        <Row items={MARQUEE_ROWS[0]} offset={offset} direction={1} />
        <Row items={MARQUEE_ROWS[1]} offset={offset} direction={-1} />
      </div>
    </section>
  );
}
