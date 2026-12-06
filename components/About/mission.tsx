import { Target, Telescope } from "lucide-react";
import { FC } from "react";

const Mission: FC = () => {
   
const cardClass =
    "rounded-xl border border-brand-white/10 bg-[#0c1533] p-6";

    return (
     <>
      <section className="border-t border-brand-white/10 bg-dark-blue">
                <div className="mx-auto grid max-w-[1440px] gap-4 px-6 py-12 sm:px-8 md:grid-cols-2">
                    <div className={cardClass}>
                        <Target className="h-6 w-6 text-brand-green" aria-hidden="true" />
                        <h2 className="mt-4 text-xl font-semibold text-brand-white">
                            Our mission
                        </h2>
                        <p className="mt-2 text-[15px] leading-relaxed text-brand-white/70">
                            To provide well-managed recruitment, support, operations and
                            language services that give our clients dependable capacity and
                            let them focus on their core business.
                        </p>
                    </div>
                    <div className={cardClass}>
                        <Telescope className="h-6 w-6 text-brand-green" aria-hidden="true" />
                        <h2 className="mt-4 text-xl font-semibold text-brand-white">
                            Our vision
                        </h2>
                        <p className="mt-2 text-[15px] leading-relaxed text-brand-white/70">
                            To be a trusted business support partner for companies that work
                            across borders and languages.
                        </p>
                    </div>
                </div>
            </section>
     </>
    );
}

export default Mission;