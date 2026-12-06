import { InputIcon } from "@radix-ui/react-icons";
import { FileTextIcon, GlobeIcon, CalendarIcon, BellIcon } from "lucide-react";
import { FC } from "react";
import { BentoGrid, BentoCard } from "../ui/bento-grid";

const CoreVaules: FC = () => {
    const features = [
        {
            Icon: FileTextIcon,
            name: "Client Leadership",
            description:
                "Our founder leads Musubi Consulting and oversees how each engagement is set up and run.",
            href: "/",
            cta: "Learn more",
            background: (
                <img alt="" className="absolute -top-20 -right-20 opacity-60" />
            ),
            className: "lg:row-start-1 lg:row-end-4 lg:col-start-2 lg:col-end-3",
        },
        {
            Icon: InputIcon,
            name: "Recruitment Specialists",
            description:
                "Experts who understand roles, sourcing and candidate screening, including bilingual hiring.",
            href: "/",
            cta: "Learn more",
            background: (
                <img alt="" className="absolute -top-20 -right-20 opacity-60" />
            ),
            className: "lg:col-start-1 lg:col-end-2 lg:row-start-1 lg:row-end-3",
        },
        {
            Icon: GlobeIcon,
            name: "Language Experts",
            description:
                "Interpreters, translators, transcribers, annotators and writers working in Japanese, German, Spanish, Mandarin Chinese, Korean, French and Italian.",
            href: "/",
            cta: "Learn more",
            background: (
                <img alt="" className="absolute -top-20 -right-20 opacity-60" />
            ),
            className: "lg:col-start-1 lg:col-end-2 lg:row-start-3 lg:row-end-4",
        },
        {
            Icon: CalendarIcon,
            name: "Quality Review",
            description:
                "Every deliverable is reviewed before delivery to ensure it meets the standards we agreed upon.",
            href: "/",
            cta: "Learn more",
            background: (
                <img alt="" className="absolute -top-20 -right-20 opacity-60" />
            ),
            className: "lg:col-start-3 lg:col-end-3 lg:row-start-1 lg:row-end-2",
        },
        {
            Icon: BellIcon,
            name: "Customer Support & Operations",
            description:
                "Professionals working inside your tools and following your processes for customer support, orders and e-commerce operations.",
            href: "/",
            cta: "Learn more",
            background: (
                <img alt="" className="absolute -top-20 -right-20 opacity-60" />
            ),
            className: "lg:col-start-3 lg:col-end-3 lg:row-start-2 lg:row-end-4",
        },
    ]

    return (
     <>
      <BentoGrid className="lg:grid-rows-3">
                        {features.map((feature) => (
                            <BentoCard key={feature.name} {...feature} />
                        ))}
                    </BentoGrid>
     </>
    )
}

export default CoreVaules;