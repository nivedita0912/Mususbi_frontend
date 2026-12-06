"use client";

import { useState } from "react";

const industries = [
    {
        number: "01",
        title: "IT and Software",
        subtitle: "People, customer care and multilingual operations",
        description:
            "Technology businesses often grow faster than their support functions. We can help you hire, support your customers and handle documents and data in several languages.",
        services: [
            "Recruitment Solutions",
            "Customer Support Services",
            "Translation, transcription and annotation",
        ],
    },
    {
        number: "02",
        title: "E-commerce and Retail",
        subtitle: "Listings, order handling and customer replies",
        description:
            "Online sellers need accurate listings, smooth order handling and quick replies to customers.",
        services: [
            "E-commerce Operations",
            "Customer Support Services",
            "Translation and content writing for product information",
        ],
    },
    {
        number: "03",
        title: "Manufacturing and Automotive",
        subtitle: "International customers, suppliers and partners",
        description:
            "Manufacturers and automotive businesses often work with international customers, suppliers and parent companies.",
        services: [
            "Recruitment Solutions, including bilingual hiring",
            "Translation of technical and automotive documents",
            "Interpretation for meetings and visits",
        ],
    },
    {
        number: "04",
        title: "Healthcare and Life Sciences",
        subtitle: "Accurate documents and communication",
        description:
            "Healthcare and life sciences organisations handle documents and communication where accuracy matters.",
        services: [
            "Medical translation",
            "Transcription of recordings and interviews",
            "Customer support and administrative hiring",
        ],
    },
    {
        number: "05",
        title: "Legal and Professional Services",
        subtitle: "Client communication and multilingual documents",
        description:
            "Law firms, consultancies and other professional firms work with clients and documents across languages.",
        services: [
            "Legal translation",
            "Interpretation for meetings and negotiations",
            "Business writing and recruitment",
        ],
    },
    {
        number: "06",
        title: "Logistics and Travel",
        subtitle: "Clear communication with customers and partners",
        description:
            "Logistics and travel businesses depend on fast, clear communication with customers and partners.",
        services: [
            "Customer Support Services",
            "Order and return support",
            "Interpretation, translation and recruitment",
        ],
    },
    {
        number: "07",
        title: "Education",
        subtitle: "Students, parents and partners",
        description:
            "Education providers communicate with students, parents and partners in many languages.",
        services: [
            "Translation and content writing",
            "Customer support for enquiries",
            "Transcription of lectures and recordings",
        ],
    },
    {
        number: "08",
        title: "Startups and Growing Businesses",
        subtitle: "Flexible capacity as your business grows",
        description:
            "Growing companies need capacity quickly, without building every function in-house.",
        services: [
            "Recruitment Solutions, including offshore staffing",
            "Customer Support Services",
            "E-commerce Operations and Language Services",
        ],
    },
];

export default function IndustriesPage() {
    const [activeIndustry, setActiveIndustry] = useState<string | null>(null);
   
    

    return (
        <div className="min-h-screen bg-[#070D1F] font-sans leading-[1.65] text-[#F7F9FC]">
            <main>
                <section className="relative overflow-hidden border-b border-[rgba(177,194,225,0.15)] py-[62px] md:py-[82px] md:pb-[74px]">
                    <div className="pointer-events-none absolute -right-[170px] -top-[300px] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(4,194,107,0.16),transparent_68%)]" />
                    <div className="relative mx-auto w-[calc(100%-36px)] max-w-[1140px] md:w-[calc(100%-48px)]">
                        <p className="mb-[15px] text-[11px] font-extrabold uppercase tracking-[2px] text-[#04C26B]">
                            Industries we support
                        </p>
                        <h1 className="max-w-[800px] text-[42px] font-semibold leading-[1.08] tracking-[-2.4px] sm:text-5xl md:text-[68px]">
                            One dependable team.
                            <br />
                            <span className="text-[#04C26B]">Across every sector.</span>
                        </h1>
                        <p className="mt-[22px] max-w-[650px] text-[15px] text-[#B7C1D5] md:text-[17px]">
                            Recruitment, customer support, e-commerce operations and language services for the
                            people and processes behind your business.
                        </p>
                        <div className="mt-7 flex flex-wrap gap-3">
                            <a
                                href="#contact"
                                className="inline-flex items-center justify-center rounded-full bg-[#04C26B] px-5 py-[11px] text-sm font-bold text-[#06170E] transition-colors hover:bg-[#03ad5f]"
                            >
                                Talk to our team&nbsp; ↗
                            </a>
                            <a
                                href="#industries"
                                className="inline-flex items-center justify-center rounded-full border border-[#33405F] px-5 py-[11px] text-sm font-bold transition-colors hover:border-[#04C26B] hover:text-[#04C26B]"
                            >
                                Explore industries
                            </a>
                        </div>
                    </div>
                </section>

                <section className="mx-auto grid w-[calc(100%-36px)] max-w-[1140px] grid-cols-1 items-start gap-[18px] py-[58px] md:w-[calc(100%-48px)] md:grid-cols-[0.85fr_1.15fr] md:gap-[70px] md:py-[76px] md:pb-[66px]">
                    <div>
                        <p className="mb-[15px] text-[11px] font-extrabold uppercase tracking-[2px] text-[#04C26B]">
                            Our approach
                        </p>
                        <h2 className="text-[30px] font-semibold leading-[1.18] tracking-[-1.3px] md:text-[43px]">
                            A Functional Approach to Every Sector
                        </h2>
                    </div>
                    <p className="text-[15px] leading-[1.9] text-[#B7C1D5] md:text-base">
                        Our services are built around business functions, not industry specialisms. Recruiting
                        people, answering customers, running an online store and communicating across languages
                        are tasks that businesses in every sector need. Where an industry needs specialised
                        knowledge, we say so openly and work with your team or with suitably qualified
                        professionals.
                    </p>
                </section>

                <section
                    id="industries"
                    className="mx-auto w-[calc(100%-36px)] max-w-[1140px] pb-[62px] md:w-[calc(100%-48px)] md:pb-[88px]"
                >
                    <div className="mb-[26px] flex justify-between gap-3 md:flex-row md:items-end md:gap-6">
                        <div>
                            <p className="mb-[15px] text-[11px] font-extrabold uppercase tracking-[2px] text-[#04C26B]">
                                Who we support
                            </p>
                            <h2 className="text-[30px] font-semibold leading-[1.18] tracking-[-1.3px] md:text-[43px]">
                                Industries and the services we provide
                            </h2>
                        </div>
                       
                    </div>

                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
                        {industries.map((industry) => {
                            const isOpen = activeIndustry === industry.number;

                            return (
                                <article
                                    key={industry.number}
                                    className={`overflow-hidden rounded-2xl border bg-[linear-gradient(140deg,#0D1630,#0b142a)] transition-colors duration-200 ${isOpen
                                            ? "border-[rgba(4,194,107,0.45)]"
                                            : "border-[rgba(177,194,225,0.15)] hover:border-[rgba(4,194,107,0.45)]"
                                        }`}
                                >
                                    <button
                                        type="button"
                                        aria-expanded={isOpen}
                                        aria-controls={`industry-detail-${industry.number}`}
                                        onClick={() => setActiveIndustry(isOpen ? null : industry.number)}
                                        className="flex min-h-[98px] w-full cursor-pointer items-center gap-4 px-[19px] py-[19px] text-left md:min-h-[106px] md:px-[23px] md:py-[22px]"
                                    >
                                        <span className="grid h-[42px] w-[42px] flex-none place-items-center rounded-xl border border-[rgba(4,194,107,0.35)] bg-[rgba(4,194,107,0.09)] text-xs font-extrabold text-[#04C26B]">
                                            {industry.number}
                                        </span>
                                        <span className="min-w-0 flex-1">
                                            <span className="mb-1 block text-lg font-semibold leading-[1.35]">
                                                {industry.title}
                                            </span>
                                            <span className="block text-[13px] text-[#8794AF]">{industry.subtitle}</span>
                                        </span>
                                        <span
                                            aria-hidden="true"
                                            className={`grid h-[30px] w-[30px] flex-none place-items-center rounded-full border border-[rgba(177,194,225,0.15)] text-xl text-[#04C26B] transition-transform duration-200 ${isOpen ? "rotate-45" : ""
                                                }`}
                                        >
                                            +
                                        </span>
                                    </button>

                                    {isOpen && (
                                        <div
                                            id={`industry-detail-${industry.number}`}
                                            className="border-t border-[rgba(177,194,225,0.15)] px-5 pb-[22px] pt-[18px] md:pb-[23px] md:pl-[81px] md:pr-6"
                                        >
                                            <p className="mb-[14px] text-sm leading-[1.8] text-[#B7C1D5]">
                                                {industry.description}
                                            </p>
                                            <ul className="grid list-none gap-[9px] p-0">
                                                {industry.services.map((service) => (
                                                    <li
                                                        key={service}
                                                        className="relative pl-[17px] text-sm text-[#E2E8F2] before:absolute before:left-0 before:top-[10px] before:h-[6px] before:w-[6px] before:rounded-full before:bg-[#04C26B] before:content-['']"
                                                    >
                                                        {service}
                                                    </li>
                                                ))}
                                            </ul>
                                            <a
                                                href="#contact"
                                                className="mt-4 inline-block text-[13px] font-bold text-[#04C26B] hover:underline"
                                            >
                                                Discuss your requirements →
                                            </a>
                                        </div>
                                    )}
                                </article>
                            );
                        })}
                    </div>
                </section>

                <section id="contact" className="mx-auto w-[calc(100%-36px)] max-w-[1140px] pb-[60px] md:w-[calc(100%-48px)] md:pb-[82px]">
                    <div className="flex flex-col justify-between gap-7 rounded-[19px] border border-[rgba(4,194,107,0.32)] bg-[linear-gradient(110deg,#0d1b31,#0d2928)] px-6 py-[29px] md:flex-row md:items-center md:gap-7 md:px-[45px] md:py-[42px]">
                        <div>
                            <p className="mb-[15px] text-[11px] font-extrabold uppercase tracking-[2px] text-[#04C26B]">
                                Let&apos;s work together
                            </p>
                            <h2 className="text-[29px] font-semibold leading-[1.2] tracking-[-1px] md:text-[40px]">
                                Don&apos;t See Your Industry?
                            </h2>
                            <p className="mt-3 max-w-[600px] text-[#B7C1D5]">
                                Tell us what you need. Our services are flexible, and we will tell you honestly
                                whether we are the right fit.
                            </p>
                        </div>
                        <a
                            href="mailto:hello@musubiconsulting.com"
                            className="inline-flex flex-none items-center justify-center rounded-full bg-[#04C26B] px-5 py-[11px] text-sm font-bold text-[#06170E] transition-colors hover:bg-[#03ad5f]"
                        >
                            Contact Us&nbsp; ↗
                        </a>
                    </div>
                </section>
            </main>

          
        </div>
    );
}
