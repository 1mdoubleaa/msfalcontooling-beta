import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-msf-dark border-t border-msf-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">

          {/* ── Brand column ── */}
          <div>
            <h3 className="font-display text-2xl text-msf-white mb-3 tracking-wide">
              MS FALCON TOOLING
            </h3>
            <p className="text-msf-grey text-sm leading-relaxed mb-5">
              Precision machining and injection moulding serving clients across
              Canada — from prototype to full production.
            </p>
            <a
              href="https://www.linkedin.com/company/ms-falcon-tooling"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="MS Falcon Tooling on LinkedIn"
              className="inline-flex items-center gap-2 text-msf-grey hover:text-msf-red transition-colors text-sm"
            >
              {/* LinkedIn icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
          </div>

          {/* ── Quick links ── */}
          <div>
            <h4 className="text-msf-white font-semibold text-sm uppercase tracking-widest mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {(
                [
                  ["Home",          "/"],
                  ["Services",      "/services"],
                  ["About Us",      "/about-us"],
                  ["Why Us",        "/why-us"],
                  ["Our Facility",  "/facility"],
                  ["Contact",       "/contact"],
                ] as [string, string][]
              ).map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-msf-grey hover:text-msf-red text-sm transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Contact info ── */}
          <div>
            <h4 className="text-msf-white font-semibold text-sm uppercase tracking-widest mb-5">
              Contact Us
            </h4>
            <ul className="space-y-4 text-sm text-msf-grey">
              <li className="flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 mt-0.5 text-msf-red shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                <address className="not-italic leading-relaxed">
                  491 Brimley Rd, Unit #22<br />
                  Scarborough, Ontario M1K 2C1
                </address>
              </li>
              <li className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-msf-red shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.99 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.9 1.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9a16 16 0 0 0 6.91 6.91l1.18-1.18a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                <a href="tel:+14162646472" className="hover:text-msf-red transition-colors">
                  +1-416-264-6472
                </a>
              </li>
              <li className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-msf-red shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                <a href="mailto:abid@msfalcon.ca" className="hover:text-msf-red transition-colors">
                  abid@msfalcon.ca
                </a>
              </li>
              <li className="flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 mt-0.5 text-msf-red shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="10" /><polyline points="12,6 12,12 16,14" /></svg>
                <span>Monday – Friday<br />8:30 AM – 5:00 PM EDT</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-msf-border flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-msf-grey">
          <p>© {new Date().getFullYear()} MS Falcon Tooling. All rights reserved.</p>
          <p>491 Brimley Rd, Unit #22 · Scarborough, ON M1K 2C1</p>
        </div>
      </div>
    </footer>
  );
}
