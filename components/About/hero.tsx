import type { FC } from "react";

const Hero: FC = () => {
    return (
         <section className="bg-dark-blue">
                <div className="mx-auto justify-center items-center max-w-360 px-6 py-10 sm:px-8 md:py-15">
                    <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-brand-green">
                        Connecting People, Creating Opportunities
                    </p>
                    <h1 className="mt-4 text-[32px] font-semibold leading-[1.15] text-brand-white sm:text-[40px]">
                        About Musubi Consulting
                    </h1>
                    <div className="mt-6 max-w-3xl space-y-4 text-[16px] leading-relaxed text-brand-white/70">
                        <p>
                            Musubi Consulting is a business support company based in India,
                            serving businesses around the world. We provide recruitment,
                            customer support, e-commerce operations and language services to
                            organisations that need dependable people and processes behind
                            their daily work.
                        </p>
                        <p>
                            The word musubi is Japanese for connection. It describes what we
                            do: connecting businesses with capable people, customers with
                            clear and prompt answers, and teams with each other across
                            languages and borders. Our tagline says the same thing in four
                            words: Connecting People, Creating Opportunities.
                        </p>
                        <p>
                            We work as an extension of our clients&apos; teams. We learn how
                            your business runs, agree what is being handed over, and then
                            take responsibility for doing it well. You can use a single
                            service or combine several, and you always deal with one point of
                            contact.
                        </p>
                    </div>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <a
                            href="/contact"
                            className="inline-flex items-center rounded-full bg-brand-green px-[22px] py-3 text-[15px] font-medium text-dark-blue transition-colors hover:bg-brand-green/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
                        >
                            Talk to our team
                        </a>
                        <a
                            href="#services"
                            className="inline-flex items-center rounded-full border border-brand-white/15 px-[22px] py-3 text-[15px] font-medium text-brand-white transition-colors hover:border-brand-green hover:text-brand-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
                        >
                            View services
                        </a>
                    </div>
                </div>
            </section>
    );
};
export default Hero;