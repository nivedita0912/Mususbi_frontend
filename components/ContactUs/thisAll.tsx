"use client"; // Remove this line if you're not using the Next.js App Router.
import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { countryNames } from "./countries";

/* -------------------------------------------------------------------------- */
/*  Types & static data                                                       */
/* -------------------------------------------------------------------------- */

export interface ContactFormData {
    service: string;
    languages: string[];
    company: string;
    name: string;
    email: string;
    country: string;
    message: string;
    consent: boolean;
}

interface ContactUsProps {
    /** Called with the validated form data. Connect this to your CRM / form endpoint. */
    onSubmit?: (data: ContactFormData) => void | Promise<void>;
}

const SERVICES = [
    { value: "recruitment-solutions", label: "Recruitment Solutions" },
    { value: "customer-support", label: "Customer Support Services" },
    { value: "ecommerce-operations", label: "E-commerce Operations" },
    { value: "language-services", label: "Language Services" },
    { value: "not-sure", label: "Not sure yet" },
] as const;

const LANGUAGES = [
    "Japanese",
    "German",
    "Spanish",
    "Mandarin Chinese",
    "Korean",
    "French",
    "Italian",
    "Other",
] as const;

const STEPS = [
    {
        title: "We review your enquiry",
        body: "We read your message and work out which service, or combination, fits.",
    },
    {
        title: "We get in touch",
        body: "We reply by email, and arrange a short call if useful, to understand your requirement.",
    },
    {
        title: "You receive a proposal",
        body: "We send a clear written proposal covering scope, team and ways of working.",
    },
] as const;

/** Services that need the "Languages needed" checklist. */
const SERVICES_WITH_LANGUAGES: string[] = ["language-services", "recruitment-solutions"];

/* -------------------------------------------------------------------------- */
/*  Shared class strings                                                      */
/* -------------------------------------------------------------------------- */

const wrap = "mx-auto w-[min(1160px,calc(100%_-_40px))] max-[560px]:w-[min(calc(100%_-_28px),1160px)]";

const label = "mb-2 block text-sm font-[650] text-white";

const control =
    "w-full rounded-[10px] border border-[#2A385E] bg-[#091229] px-3.5 py-[13px] text-[15px] leading-[1.45] text-white " +
    "outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[#8290AE] " +
    "focus:border-brand focus:shadow-[0_0_0_3px_rgba(4,194,107,.13)]";

const kicker = "mb-3 text-xs font-extrabold uppercase tracking-[.16em] text-brand";

const card =
    "rounded-[20px] border border-line bg-card p-[clamp(24px,4vw,40px)] transition-[border-color] duration-200 " +
    "hover:border-brand max-[560px]:rounded-2xl";

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

export default function ContactUs({ onSubmit }: ContactUsProps) {
    const [service, setService] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const successRef = useRef<HTMLParagraphElement>(null);

    const showLanguages = SERVICES_WITH_LANGUAGES.includes(service);

    // Pre-select a service from ?service=… (e.g. links from the services pages).
    useEffect(() => {
        const requested = new URLSearchParams(window.location.search).get("service");
        if (requested && SERVICES.some((s) => s.value === requested)) {
            setService(requested);
        }
    }, []);

    // Scroll the confirmation into view once it appears.
    useEffect(() => {
        if (submitted) {
            successRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
    }, [submitted]);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        if (!form.reportValidity()) return;

        const fd = new FormData(form);
        const data: ContactFormData = {
            service,
            // Language checkboxes are unmounted when hidden, so stale picks never leak through.
            languages: fd.getAll("languages") as string[],
            company: String(fd.get("company") ?? ""),
            name: String(fd.get("name") ?? ""),
            email: String(fd.get("email") ?? ""),
            country: String(fd.get("country") ?? ""),
            message: String(fd.get("message") ?? ""),
            consent: fd.get("consent") === "on",
        };

        await onSubmit?.(data);
        setSubmitted(true);
    }

    return (
        <div className="min-h-screen bg-page font-['Inter',ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',sans-serif] text-[17px] leading-[1.7] text-body">
            {/* ------------------------------ Hero ------------------------------ */}
            <header
                aria-label="Contact Musubi Consulting"
                className="relative isolate grid min-h-[clamp(360px,48vw,610px)] place-items-center overflow-hidden bg-[#101a31] max-[560px]:min-h-[330px]"
            >
                <Image
                    src="/ContactUs.jpg"
                    alt=""
                    fill
                    priority
                    sizes="100vw"
                    className="-z-20 scale-[1.015] object-cover object-[center_45%]"
                />
                {/* Background image (place musubi-hero.jpg in your /public folder) */}
                <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-20 scale-[1.015] bg-[url('/musubi-hero.jpg')] bg-cover bg-[position:center_45%]"
                />
                {/* Dark overlay */}
                <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(7,13,31,.68),rgba(7,13,31,.43)),linear-gradient(0deg,rgba(7,13,31,.48),transparent_65%)]"
                />

                <div className={`${wrap} py-[70px] text-center`}>
                    <p className="mb-3.5 inline-block text-xs font-extrabold uppercase tracking-[.22em] text-[#dce5f6]">
                        Musubi Consulting
                    </p>
                    <h1 className="text-[length:clamp(48px,9vw,112px)] font-[850] leading-[.98] tracking-[.035em] text-white [text-shadow:0_3px_28px_rgba(0,0,0,.24)]">
                        CONTACT US
                    </h1>
                    <div aria-hidden="true" className="mx-auto mt-7 h-0.5 w-[min(520px,70%)] bg-brand" />
                </div>
            </header>

            {/* ------------------------------ Main ------------------------------ */}
            <main className="pb-[90px] pt-[78px] max-[560px]:pb-16 max-[560px]:pt-[54px]">
                <div className={wrap}>
                    <section className="mx-auto mb-12 max-w-[780px] text-center">
                        <p className={kicker} >Start a Conversation</p>
                        <h2 className="mb-4 text-[length:clamp(30px,4vw,44px)] font-bold leading-[1.15] tracking-[-.025em] text-white">
                            Let’s talk about what your business needs.
                        </h2>
                        <p className="text-summary">
                            Whether you know exactly what you need or only know that something is not working, a short
                            conversation is the best place to start. Tell us about your business and the support you are
                            looking for.
                        </p>
                    </section>

                    <div className="grid grid-cols-[minmax(0,1.35fr)_minmax(280px,.8fr)] items-start gap-6 max-[820px]:grid-cols-1">
                        {/* ----------------------------- Form ----------------------------- */}
                        <section id="enquiry-form" className={card}>
                            <h3 className="mb-2 text-[25px] font-bold leading-tight text-white">Send us your enquiry</h3>
                            <p className="mb-7 text-[15px] text-summary">
                                Fill in the form and we will get back to you.{" "}
                                <span className="text-[13px] text-muted">Fields marked with an asterisk are required.</span>
                            </p>

                            <form id="contactForm" onSubmit={handleSubmit}>
                                <div className="grid grid-cols-2 gap-5 max-[560px]:grid-cols-1 max-[560px]:gap-[17px]">
                                    {/* Service */}
                                    <div className="col-span-full min-w-0 max-[560px]:col-auto">
                                        <label htmlFor="service" className={label}>
                                            Service <span className="text-brand">*</span>
                                        </label>
                                        <select
                                            id="service"
                                            name="service"
                                            required
                                            value={service}
                                            onChange={(e) => setService(e.target.value)}
                                            className={`${control} [color-scheme:dark]`}
                                        >
                                            <option value="">Select a service</option>
                                            {SERVICES.map((s) => (
                                                <option key={s.value} value={s.value}>
                                                    {s.label}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Languages (conditional) */}
                                    {showLanguages && (
                                        <fieldset className="col-span-full m-0 min-w-0 border-0 p-0 max-[560px]:col-auto">
                                            <legend className={label}>Languages needed</legend>
                                            <div className="grid grid-cols-2 gap-x-3.5 gap-y-2.5">
                                                {LANGUAGES.map((lang) => (
                                                    <label
                                                        key={lang}
                                                        className="m-0 flex items-center gap-[9px] text-sm font-[450] text-summary"
                                                    >
                                                        <input
                                                            type="checkbox"
                                                            name="languages"
                                                            value={lang}
                                                            className="m-0 h-[17px] w-[17px] shrink-0 accent-brand"
                                                        />
                                                        {lang}
                                                    </label>
                                                ))}
                                            </div>
                                        </fieldset>
                                    )}

                                    {/* Company */}
                                    <div className="min-w-0">
                                        <label htmlFor="company" className={label}>
                                            Company name <span className="text-brand">*</span>
                                        </label>
                                        <input
                                            id="company"
                                            name="company"
                                            type="text"
                                            placeholder="Your company name"
                                            autoComplete="organization"
                                            required
                                            className={control}
                                        />
                                    </div>

                                    {/* Name */}
                                    <div className="min-w-0">
                                        <label htmlFor="name" className={label}>
                                            Name <span className="text-brand">*</span>
                                        </label>
                                        <input
                                            id="name"
                                            name="name"
                                            type="text"
                                            placeholder="Your full name"
                                            autoComplete="name"
                                            required
                                            className={control}
                                        />
                                    </div>

                                    {/* Email */}
                                    <div className="min-w-0">
                                        <label htmlFor="email" className={label}>
                                            Business email <span className="text-brand">*</span>
                                        </label>
                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            placeholder="you@company.com"
                                            autoComplete="email"
                                            required
                                            className={control}
                                        />
                                    </div>

                                    {/* Country */}
                                    <div className="min-w-0">
                                        <label htmlFor="country" className={label}>
                                            Country <span className="text-brand">*</span>
                                        </label>
                                        <select
                                            id="country"
                                            name="country"
                                            required
                                            defaultValue=""
                                            className={`${control} [color-scheme:dark]`}
                                        >
                                            <option value="">Select your country</option>
                                            {countryNames.map((country) => (
                                                <option key={country} value={country}>
                                                    {country}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Message */}
                                    <div className="col-span-full min-w-0 max-[560px]:col-auto">
                                        <label htmlFor="message" className={label}>
                                            Message <span className="text-brand">*</span>
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            placeholder="Tell us what you need, including timelines and any specific requirements."
                                            required
                                            className={`${control} min-h-[145px] resize-y`}
                                        />
                                    </div>

                                    {/* Consent */}
                                    <div className="col-span-full min-w-0 max-[560px]:col-auto">
                                        <label className="flex items-start gap-2.5 text-sm font-normal text-summary">
                                            <input
                                                type="checkbox"
                                                name="consent"
                                                required
                                                className="m-0 h-[17px] w-[17px] shrink-0 accent-brand"
                                            />
                                            <span>
                                                I agree to Musubi Consulting contacting me about my enquiry, as described in the{" "}
                                                <a href="/privacy-policy" className="text-brand underline underline-offset-[3px]">
                                                    Privacy Policy
                                                </a>
                                                .
                                            </span>
                                        </label>
                                    </div>
                                </div>

                                <div className="mt-6 flex flex-wrap items-center gap-4">
                                    <button
                                        type="submit"
                                        className="min-h-[52px] cursor-pointer rounded-[10px] bg-brand px-6 py-3.5 text-[15px] font-extrabold text-ink transition duration-200 hover:-translate-y-px hover:brightness-110"
                                    >
                                        Send enquiry
                                    </button>
                                </div>

                                {/* Live region stays mounted so screen readers announce the message when it appears */}
                                <div role="status" aria-live="polite">
                                    {submitted && (
                                        <p
                                            ref={successRef}
                                            className="mt-[22px] rounded-xl border border-brand bg-brand/[.08] px-[18px] py-4 text-white"
                                        >
                                            Thank you for your enquiry. We have received your message and will reply within two
                                            business days.
                                        </p>
                                    )}
                                </div>
                            </form>
                        </section>

                        {/* ----------------------------- Aside ----------------------------- */}
                        <aside>
                            <section className={`${card} sticky top-6 max-[820px]:static`}>
                                <p className={kicker}>The next steps</p>
                                <h3 className="mb-2 text-[25px] font-bold leading-tight text-white">
                                    What Happens After You Contact Us
                                </h3>

                                <ol className="mt-[26px] list-none p-0">
                                    {STEPS.map((step, i) => {
                                        const isLast = i === STEPS.length - 1;
                                        return (
                                            <li key={step.title} className={`relative pl-[54px] ${isLast ? "pb-0" : "pb-[25px]"}`}>
                                                <span
                                                    aria-hidden="true"
                                                    className="absolute left-0 top-px grid h-[38px] w-[38px] place-items-center rounded-[11px] border border-brand/60 text-xs font-extrabold text-brand"
                                                >
                                                    {String(i + 1).padStart(2, "0")}
                                                </span>
                                                {!isLast && (
                                                    <span
                                                        aria-hidden="true"
                                                        className="absolute bottom-[5px] left-[18px] top-[43px] w-px bg-[#2A385E]"
                                                    />
                                                )}
                                                <strong className="mb-[3px] block text-[15px] text-white">{step.title}</strong>
                                                <span className="block text-sm leading-[1.65] text-summary">{step.body}</span>
                                            </li>
                                        );
                                    })}
                                </ol>
                            </section>

                            <div className="mt-6 rounded-r-[14px] border-l-[3px] border-brand bg-card/[.72] p-6 text-[15px] text-summary">
                                <strong className="text-white">Your first conversation carries no obligation.</strong> Tell
                                us what you need and we will give you an honest view of how Musubi can help.
                            </div>
                        </aside>
                    </div>
                </div>
            </main>

            {/* ----------------------------- Footer ----------------------------- */}
            <footer className="border-t border-line py-[26px] text-[13px] text-muted">
                <div className={wrap}>© Musubi Consulting</div>
            </footer>
        </div>
    );
}