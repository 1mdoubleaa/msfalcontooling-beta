"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/",           label: "Home"         },
  { href: "/services",   label: "Services"     },
  { href: "/about-us",   label: "About Us"     },
  { href: "/why-us",     label: "Why Us"       },
  { href: "/facility",   label: "Our Facility" },
  { href: "/contact",    label: "Contact"      },
];

export default function Navbar() {
  const [isOpen,   setIsOpen]   = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setIsOpen(false); }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-msf-black/95 backdrop-blur-md shadow-[0_2px_16px_rgba(0,0,0,0.5)]"
          : "bg-msf-black"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* ── Logo – always top-left ── */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="relative w-10 h-10 lg:w-12 lg:h-12 rounded overflow-hidden ring-1 ring-msf-border group-hover:ring-msf-red transition-all">
              <Image
                src="/images/MSF Tooling.jpg"
                alt="MS Falcon Tooling logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <span className="font-display text-lg lg:text-2xl text-msf-white leading-none tracking-wide">
              MS FALCON TOOLING
            </span>
          </Link>

          {/* ── Desktop navigation ── */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`px-3 py-2 text-sm font-medium tracking-wide transition-colors duration-200 ${
                  pathname === href
                    ? "text-msf-red"
                    : "text-msf-light hover:text-msf-red"
                }`}
              >
                {label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="ml-4 px-5 py-2 bg-msf-red text-white text-sm font-semibold rounded hover:bg-msf-red-dark transition-colors duration-200"
            >
              Get a Quote
            </Link>
          </nav>

          {/* ── Mobile hamburger ── */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            className="lg:hidden p-2 text-msf-light"
          >
            <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-current my-1.5 transition-opacity duration-300 ${isOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>

      {/* ── Mobile drawer ── */}
      <div
        className={`lg:hidden bg-msf-dark border-t border-msf-border overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="px-4 py-4 flex flex-col gap-1">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`px-4 py-3 text-sm font-medium tracking-wide rounded transition-colors ${
                pathname === href
                  ? "text-msf-red bg-msf-panel"
                  : "text-msf-light hover:text-msf-red hover:bg-msf-panel"
              }`}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-2 px-4 py-3 bg-msf-red text-white text-sm font-semibold rounded text-center hover:bg-msf-red-dark transition-colors"
          >
            Get a Quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
