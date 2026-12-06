"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, User } from "lucide-react";

type Member = {
  role: string;
  description: string;
  name?: string; // add when you have it
  image?: string; // e.g. "/team/founder.jpg" (file in /public)
};

// Order: Founder, Japanese Expert, Spanish Expert, German Expert
const team: Member[] = [
  {
    role: "Founder",
    description:
      "Leads Musubi Consulting and oversees every engagement. Seven years of experience in customer support, and speaks Japanese.",
  },
  {
    role: "Japanese Expert",
    description:
      "A Japanese language specialist supporting interpretation, translation, transcription, annotation and business writing between Japanese and English.",
  },
  {
    role: "Spanish Expert",
    description:
      "A Spanish language specialist supporting interpretation, translation, transcription, annotation and business writing between Spanish and English.",
  },
  {
    role: "German Expert",
    description:
      "A German language specialist supporting interpretation, translation, transcription, annotation and business writing between German and English.",
  },
];

// Distance between the left edges of two neighbouring cards (card width + gap)
function stepOf(el: HTMLElement) {
  if (el.children.length < 2) return el.clientWidth;
  return (
    (el.children[1] as HTMLElement).offsetLeft -
    (el.children[0] as HTMLElement).offsetLeft
  );
}

export default function TeamSlider() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const step = stepOf(el) || 1;
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(end);
    setActive(
      end
        ? team.length - 1
        : Math.min(team.length - 1, Math.round(el.scrollLeft / step)),
    );
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (el) el.scrollBy({ left: dir * stepOf(el), behavior: "smooth" });
  };

  const goTo = (index: number) => {
    const el = trackRef.current;
    if (el) el.scrollTo({ left: index * stepOf(el), behavior: "smooth" });
  };

  const arrowClass =
    "flex h-10 w-10 items-center justify-center rounded-full border border-brand-white/15 text-brand-white transition-colors hover:border-brand-green hover:text-brand-green disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-brand-white/15 disabled:hover:text-brand-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green";

  return (
    <div aria-roledescription="carousel" aria-label="Meet the Team">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold text-brand-green">
          Meet the Team
        </h2>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={atStart}
            aria-label="Previous team member"
            className={arrowClass}
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={atEnd}
            aria-label="Next team member"
            className={arrowClass}
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <ul
        ref={trackRef}
        onScroll={update}
        className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {team.map(({ role, name, image, description }) => (
          <li
            key={role}
            tabIndex={0}
            className="group relative aspect-[3/4] shrink-0 basis-[85%] cursor-pointer snap-start overflow-hidden rounded-xl border border-brand-white/10 bg-[#0c1533] outline-none transition-colors duration-500 hover:border-brand-green/40 focus-visible:border-brand-green sm:basis-[calc(50%-8px)] lg:basis-[calc(33.333%-10.67px)]"
          >
            {/* Photo / placeholder (zooms on hover) */}
            <div className="absolute inset-0 flex items-center justify-center bg-[#101b40] transition-transform duration-500 group-hover:scale-110 group-focus:scale-110">
              {image ? (
                <Image
                  src={image}
                  alt={name ?? role}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 85vw"
                  className="object-cover"
                />
              ) : (
                <span className="flex h-24 w-24 items-center justify-center rounded-full border border-brand-green/40 text-brand-green">
                  <User className="h-11 w-11" aria-hidden="true" />
                </span>
              )}
            </div>

            {/* Bottom fade so the text is always readable */}
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(7,13,31,0.95),rgba(7,13,31,0.55)_45%,transparent_75%)]" />

            {/* Extra tint on hover */}
            <div className="pointer-events-none absolute inset-0 bg-dark-blue/0 transition-colors duration-500 group-hover:bg-dark-blue/40 group-focus:bg-dark-blue/40" />

            {/* Text: description opens on hover (always shown below lg) */}
            <div className="absolute inset-x-0 bottom-0 p-5">
              {name && (
                <h3 className="text-xl font-bold text-brand-white">{name}</h3>
              )}
              {name ? (
                <p className="mt-0.5 text-sm text-brand-green">{role}</p>
              ) : (
                <h3 className="text-xl font-bold text-brand-white">{role}</h3>
              )}
              <p className="mt-2 max-h-32 overflow-hidden text-[15px] leading-relaxed text-brand-white/80 opacity-100 transition-all duration-500 lg:mt-0 lg:max-h-0 lg:opacity-0 lg:group-hover:mt-2 lg:group-hover:max-h-32 lg:group-hover:opacity-100 lg:group-focus:mt-2 lg:group-focus:max-h-32 lg:group-focus:opacity-100">
                {description}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <div
        className="mt-5 flex justify-center gap-2"
        role="tablist"
        aria-label="Choose team member"
      >
        {team.map(({ role }, i) => (
          <button
            key={role}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={`Go to ${role}`}
            onClick={() => goTo(i)}
            className={`h-2 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green ${
              i === active
                ? "w-6 bg-brand-green"
                : "w-2 bg-brand-white/25 hover:bg-brand-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}