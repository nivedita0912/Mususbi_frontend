import type { Metadata } from "next";
import TeamSlider from "@/components/About/slider";
import Hero from "@/components/About/hero";
import Mission from "@/components/About/mission";
import CoreVaules from "@/components/About/coreValues";
import Member from "@/components/About/members";

export const metadata: Metadata = {
    title: "About | Musubi Consulting",
    description:
        "Musubi Consulting is a business support company based in India, serving businesses around the world.",
};



export default function AboutPage() {

    return (
        <>
            {/* About */}
            <Hero />

            {/* Mission and vision */}
            <Mission />

            {/* Core values */}
            <section className="border-t border-brand-white/10 bg-dark-blue">
                <div className="mx-auto max-w-[1440px] px-6 py-12 sm:px-8">
                    <h2 className="text-2xl font-semibold mb-10 text-brand-green">
                        Our Core Values
                    </h2>
                    {/* <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(({ title, text, icon: Icon }) => (
              <article key={title} className={cardClass}>
                <Icon className="h-5 w-5 text-brand-green" aria-hidden="true" />
                <h3 className="mt-3 text-[17px] font-semibold text-brand-white">
                  {title}
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-brand-white/60">
                  {text}
                </p>
              </article>
            ))}
          </div> */}
                    <CoreVaules />

                </div>
            </section>

            {/* Our team */}
            <section className="border-t border-brand-white/10 bg-dark-blue">
               <Member/>
            </section>

            {/* Meet the team */}
            <section className="border-t border-brand-white/10 bg-dark-blue">
                <div className="mx-auto max-w-[1440px] px-6 py-12 sm:px-8 md:pb-20">
                    <TeamSlider />
                </div>
            </section>
        </>
    );
}