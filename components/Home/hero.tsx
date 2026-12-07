import type { FC } from "react";
import { Badge } from "@/components/ui/badge";
import { Lock, UserRoundCheck, ReceiptText } from "lucide-react";

const Hero: FC = () => {
    const items = [
        { icon: Lock, label: "Confidential by default" },
        { icon: UserRoundCheck, label: "One point of contact" },
        { icon: ReceiptText, label: "Clear scope and process" },
    ];
    return (
        <section className="border-t border-brand-white/10 bg-dark-blue h-20xl">
            <div className="mx-auto max-w-[1440px] h-full px-6 pb-14 pt-10 sm:px-8 md:pb-20 md:pt-12">
                <p className="text-[13px] font-medium uppercase tracking-[0.12em] font-bold text-brand-green">
                    Connecting People, Creating Opportunities
                </p>

                <h1 className="mt-4 max-w-[600px] text-[32px] font-semibold leading-[1.15] text-brand-white sm:text-[40px]">
                    The people, support and operations your business can rely on
                </h1>

                <p className="mt-6 max-w-[520px] text-[15px] leading-relaxed text-brand-white/70">
                    Recruitment, customer support, e-commerce operations and language
                    services, delivered by one dependable team.
                </p>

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
            <div className="w-full border-y border-brand-white/10">
                <ul className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-brand-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
                    {items.map(({ icon: Icon, label }) => (
                        <li
                            key={label}
                            className="flex items-center gap-3 px-6 py-4 text-[15px] text-brand-white/80 sm:px-8"
                        >
                            <Icon className="h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                            {label}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default Hero;