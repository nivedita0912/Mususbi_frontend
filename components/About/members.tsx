import { FC } from "react"


const Member : FC =  () => {

const teamList: { label: string; text: string }[] = [
    {
        label: "Client leadership",
        text: "Our founder leads Musubi Consulting and oversees how each engagement is set up and run.",
    },
    {
        label: "Recruitment specialists",
        text: "People who understand roles, sourcing and candidate screening, including bilingual hiring.",
    },
    {
        label: "Customer support and operations professionals",
        text: "People who work inside your tools and follow your processes for support, orders and e-commerce operations.",
    },
    {
        label: "Language experts",
        text: "Interpreters, translators, transcribers, annotators and writers who work in their own languages: Japanese, German, Spanish, Mandarin Chinese, Korean, French and Italian.",
    },
    {
        label: "Quality review",
        text: "Checks on work before delivery, so that what you receive meets the standard we agreed.",
    },
];

type Member = {
    role: string;
    description: string;
    name?: string; // add when you have it
    image?: string; // e.g. "/team/founder.jpg" (file in /public)
};

const members: Member[] = [
    {
        role: "Founder",
        description:
            "Leads Musubi Consulting and oversees how each engagement is set up and run.",
    },
    {
        role: "Japanese Expert",
        description:
            "Interpretation, translation, transcription and writing in Japanese.",
    },
    {
        role: "Spanish Expert",
        description:
            "Interpretation, translation, transcription and writing in Spanish.",
    },
    {
        role: "German Expert",
        description:
            "Interpretation, translation, transcription and writing in German.",
    },
];

    return(<>
     <div className="mx-auto max-w-[1440px] px-6 py-12 sm:px-8">
                    <h2 className="text-2xl font-semibold text-brand-white"><span className="text-brand-green">O</span>ur Team</h2>
                    <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-brand-white/70">
                        Musubi Consulting brings together the right people for each
                        requirement. Instead of offering a fixed package, we build a team
                        around what your business needs, brief them on your standards and
                        keep one named contact responsible for the outcome.
                    </p>

                    <p className="mt-8 font-medium text-brand-white">
                        Our team and network include:
                    </p>
                    <ul className="mt-4 max-w-3xl divide-y divide-brand-white/10 rounded-xl border border-brand-white/10 bg-[#0c1533]">
                        {teamList.map(({ label, text }) => (
                            <li key={label} className="flex gap-3 px-5 py-4">
                                <span
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-green"
                                    aria-hidden="true"
                                />
                                <p className="text-[15px] leading-relaxed text-brand-white/70">
                                    <strong className="font-semibold text-brand-white">
                                        {label}:
                                    </strong>{" "}
                                    {text}
                                </p>
                            </li>
                        ))}
                    </ul>

                    <p className="mt-6 max-w-3xl text-[16px] leading-relaxed text-brand-white/70">
                        Language specialists work in their native or professional
                        languages, and we match the right expert to the language, the
                        subject and the timeline of each assignment.
                    </p>
                </div>
    </>)
}

export default Member;