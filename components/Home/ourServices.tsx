import type { FC } from "react";
import { Users, Headset, ShoppingCart, Languages } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Service = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

const services: Service[] = [
  {
    title: "Recruitment Solutions",
    description: "Offshore, permanent, contract and RPO, including bilingual hiring.",
    href: "#contact",
    icon: Users,
  },
  {
    title: "Customer Support Services",
    description: "Email, chat, order and returns support, and customer operations.",
    href: "#contact",
    icon: Headset,
  },
  {
    title: "E-commerce Operations",
    description: "Listings, orders, inventory, marketplaces and reporting.",
    href: "#contact",
    icon: ShoppingCart,
  },
  {
    title: "Language Services",
    description: "Interpretation, translation, business and content writing.",
    href: "#contact",
    icon: Languages,
  },
];

const Services: FC = () => {
  return (
    <section id="services" className="bg-dark-blue m-10">
      <div className="mx-auto max-w-[1440px] px-6 py-10 sm:px-8">
        <h2 className="text-lg font-semibold text-brand-white">Our services</h2>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {services.map(({ title, description, href, icon: Icon }) => (
            <article
              key={title}
              className="rounded-xl border border-brand-white/10 bg-[#0c1533] px-[18px] py-5"
            >
              <Icon className="h-5 w-5 text-brand-green" aria-hidden="true" />
              <h3 className="mt-3 text-[17px] font-semibold text-brand-white">
                {title}
              </h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-brand-white/60">
                {description}
              </p>
              <a
                href={href}
                className="mt-4 inline-block text-[15px] text-brand-green transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green"
              >
                Enquire now →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;