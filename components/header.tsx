
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const servicesRef = useRef<HTMLDivElement>(null);

  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        servicesRef.current &&
        !servicesRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMenus = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  const navLink =
    "inline-flex items-center gap-[5px] py-[6px] text-[15px] text-[#cdd5e6] no-underline transition-colors hover:text-white focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-[#12c25e] focus-visible:outline-offset-[3px]";

  return (
    <header className="sticky top-0 z-20 border-b border-[#131a30] bg-[#070c1f]">
      <div className="mx-auto flex h-[66px] max-w-[1440px] items-center justify-between px-5 min-[901px]:px-8">

        {/* Logo */}


        <Link
          href="/"
          onClick={closeMenus}
          className="font-serif text-[25px] font-bold tracking-[0.2px] text-white no-underline"
        >
          <span className="text-[#12c25e]">M</span>usubi Consulting
        </Link>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="cursor-pointer border-0 bg-transparent p-2 text-white min-[901px]:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="block h-6 w-6"
          >
            {menuOpen ? (
              <path d="m6 6 12 12M18 6 6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>

        {/* Navigation */}
        <nav
          aria-label="Main"
          className={`
            absolute left-0 right-0 top-full
            flex-col items-stretch gap-0
            border-b border-[#131a30]
            bg-[#070c1f] px-5 pb-5 pt-2
            ${menuOpen ? "flex" : "hidden"}

            min-[901px]:static
            min-[901px]:flex min-[901px]:flex-row
            min-[901px]:items-center min-[901px]:gap-5
            min-[901px]:border-0 min-[901px]:bg-transparent
            min-[901px]:p-0
          `}
        >
          <Link href="/" onClick={closeMenus} className={navLink}>
            Home
          </Link>

          <Link href="/about" onClick={closeMenus} className={navLink}>
            About
          </Link>

          {/* Services Dropdown */}
          <div ref={servicesRef} className="relative">
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`${navLink} w-full cursor-pointer justify-between border-0 bg-transparent font-[inherit]`}
            >
              Services

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`h-3 w-3 transition-transform duration-200 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            <div
              className={`
                ${servicesOpen ? "flex" : "hidden"}
                flex-col rounded-[10px] py-1 pl-3

                min-[901px]:absolute
                min-[901px]:left-[-16px]
                min-[901px]:top-[calc(100%+14px)]
                min-[901px]:z-50
                min-[901px]:min-w-[220px]
                min-[901px]:border
                min-[901px]:border-[#131a30]
                min-[901px]:bg-[#0d1430]
                min-[901px]:p-2
                min-[901px]:shadow-[0_12px_30px_rgba(0,0,0,0.45)]
              `}
            > 
              {[
                { label: "Recruitment Solutions", href: "/solutions/recruitment-solutions" },
                { label: "Customer Support", href: "/solutions/customer-support" },
                { label: "E-Comerce Operations", href: "/solutions/e-comm-operataion" },
                { label: "Language Services", href: "/solutions/language-service" }
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={closeMenus}
                  className="w-full rounded-md px-3 py-[10px] text-sm text-[#cdd5e6] no-underline transition-colors hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/industries"
            onClick={closeMenus}
            className={navLink}
          >
            Industries
          </Link>

          <Link
            href="/articles"
            onClick={closeMenus}
            className={navLink}
          >
            Articles
          </Link>

          {/* Contact Button */}
          <Link
            href="/contact"
            onClick={closeMenus}
            className="mt-3 flex items-center justify-center rounded-full border border-[#12c25e] px-4 py-[9px] text-[15px] text-[#12c25e] no-underline transition-colors hover:bg-[rgba(18,194,94,0.12)] min-[901px]:ml-[6px] min-[901px]:mt-0"
          >
            Contact Us
          </Link>
        </nav>
      </div>
    </header>
  );
}
