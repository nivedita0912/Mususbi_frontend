
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border-dark bg-dark-blue">

      {/* Main Footer */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-6 py-12 min-[561px]:grid-cols-2 min-[961px]:grid-cols-[1.6fr_1fr_1fr_1.3fr] min-[961px]:gap-12 min-[961px]:px-8 min-[961px]:py-16">

        {/* Brand Section */}
        <div className="min-[961px]:col-auto min-[561px]:col-span-2 min-[961px]:col-span-1">
          <Link
            href="#home"
            className="font-serif text-[25px] font-bold tracking-[0.2px] text-brand-white no-underline"
          >
            <span className="text-brand-green">M</span>
            usubi Consulting
          </Link>

          <p className="mt-[18px] text-base font-medium text-brand-white">
            Connecting People, Creating Opportunities
          </p>

          <p className="mt-[10px] max-w-[340px] text-[15px] leading-[1.6] text-text-muted">
            A business support company based in India, serving businesses
            worldwide.
          </p>

          {/* LinkedIn */}
          <a
            href="#"
            aria-label="Musubi Consulting on LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-[22px] inline-flex h-[38px] w-[38px] items-center justify-center rounded-full border border-border-dark text-text-muted transition-colors hover:border-brand-green hover:text-brand-green focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-brand-green focus-visible:outline-offset-[3px]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="block h-[18px] w-[18px]"
            >
              <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
            </svg>
          </a>
        </div>

        {/* Services */}
        <nav aria-label="Services" className="flex flex-col">
          <h3 className="mb-[18px] text-base font-semibold text-brand-white">
            Services
          </h3>

          <ul className="m-0 flex list-none  text-brand-white flex-col gap-3 p-0">
            <li >
              <Link href="#recruitment" className="footer-link">
                Recruitment Solutions
              </Link>
            </li>
            <li>
              <Link href="#customer-support" className="footer-link">
                Customer Support Services
              </Link>
            </li>
            <li>
              <Link href="#ecommerce" className="footer-link">
                E-commerce Operations
              </Link>
            </li>
            <li>
              <Link href="#language" className="footer-link">
                Language Services
              </Link>
            </li>
          </ul>
        </nav>

        {/* Company */}
        <nav aria-label="Company" className="flex flex-col">
          <h3 className="mb-[18px] text-base font-semibold text-brand-white">
            Company
          </h3>

          <ul className="m-0  text-brand-white flex list-none flex-col gap-3 p-0">
            <li><Link href="#home" className="footer-link">Home</Link></li>
            <li><Link href="#about" className="footer-link">About Us</Link></li>
            <li><Link href="#services" className="footer-link">Services</Link></li>
            <li><Link href="#industries" className="footer-link">Industries</Link></li>
            <li><Link href="#articles" className="footer-link">Articles</Link></li>
            <li><Link href="#contact" className="footer-link">Contact Us</Link></li>
          </ul>
        </nav>

        {/* Contact */}
        <div className="flex flex-col">
          <h3 className="mb-[18px] text-base font-semibold text-brand-white">
            Contact
          </h3>

          <ul className="m-0 flex list-none flex-col gap-[14px] p-0">
            <li>
              <a
                href="mailto:nehalnu@musubiconsulting.com"
                className="footer-link"
              >
                nehalnu@musubiconsulting.com
              </a>
            </li>

            <li>
              <a href="tel:+918800911731" className="footer-link">
                +91 8800911731
              </a>
            </li>
          </ul>

          <Link
            href="#contact"
            className="mt-6  text-brand-white  inline-block w-fit rounded-full 
            border border-brand-green px-[18px] py-[9px] text-[15px] text-brand-green
             no-underline transition-colors hover:bg-brand-green/10 focus-visible:outline-2
              focus-visible:outline-brand-green focus-visible:outline-offset-[3px]"
          >
            Contact us
          </Link>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-border-dark">
        <div className="mx-auto flex max-w-[1440px]  text-brand-white flex-wrap items-center justify-between gap-x-6 gap-y-3 px-6 py-6 text-sm text-text-muted min-[961px]:px-8">

          <p className="m-0">
            © 2026 Musubi Consulting. All rights reserved.
          </p>

          {/* Legal Links */}
          <div className="flex items-center gap-[14px]">
            <Link href="#privacy" className="legal-link">
              Privacy Policy
            </Link>

            <span
              aria-hidden="true"
              className="h-[14px] w-px bg-border-dark"
            />

            <Link href="#terms" className="legal-link">
              Terms and Conditions
            </Link>
          </div>

          {/* Trademark Disclaimer */}
          <p className="m-0 basis-full text-[13px]  text-brand-white leading-[1.5]">
            Amazon, eBay and Shopify are trademarks of their respective owners
            and are named only as examples.
          </p>
        </div>
      </div>
    </footer>
  );
}
