import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "MS Falcon Tooling | Precision Machining & Injection Moulding",
  description:
    "MS Falcon Tooling specializes in custom-moulded plastic components with exceptional quality — from early-stage prototypes to full production runs. Scarborough, Ontario.",
};

const services = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    title: "Precision Machining",
    body: "We deliver precision machining services to produce high-quality moulds capable of creating complex, tight-tolerance components. Our commitment to accuracy and reliability is built into every stage of the manufacturing process.",
    bullets: [
      "Mould making for automotive and consumer products",
      "Mould repair and maintenance",
      "Engineering changes",
      "Jigs and fixtures",
    ],
    href: "/services",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    title: "Injection Moulding",
    body: "We provide injection moulding services tailored to each client's specific requirements. From multi-cavity moulds to high-volume production runs, we are committed to delivering defect-free, high-quality parts on time.",
    bullets: [
      "Custom injection moulding",
      "Short-run injection moulding",
      "Mould testing and validation",
      "Over-moulding sub-assemblies",
    ],
    href: "/services",
  },
];

const whyUs = [
  {
    title: "End-to-End Solutions",
    body: "From concept to execution and ongoing support, we manage the complete process — simplifying your workflow and ensuring long-term success.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    title: "Commitment to Quality",
    body: "Quality is central to everything we do. We apply rigorous quality control standards throughout every phase, delivering products that meet the highest benchmarks.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
  {
    title: "Competitive Pricing",
    body: "We understand budget constraints. Our pricing is competitive, offering exceptional value without compromising on quality or delivery timelines.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
];

export default function HomePage() {
  return (
    <>
      {/* ═══════════════════════════════ HERO ═══════════════════════════════ */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="/images/facility/Zone B.webp"
            alt="MS Falcon Tooling precision machining shop floor"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-msf-black/92 via-msf-black/75 to-msf-black/40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-2xl">
            <p className="text-msf-red font-semibold text-sm uppercase tracking-[0.2em] mb-4">
              Scarborough, Ontario · Est. Since Day One
            </p>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl text-msf-white leading-none tracking-wide mb-6">
              PRECISION<br />
              MACHINING &<br />
              INJECTION<br />
              <span className="text-msf-red">MOULDING</span>
            </h1>
            <p className="text-msf-light text-lg sm:text-xl leading-relaxed mb-10 max-w-xl">
              At MS Falcon Tooling, we specialize in crafting custom-moulded
              plastic components with exceptional quality and precision — from
              early-stage prototypes to full production runs. Competitive
              pricing, rapid turnaround, on-time delivery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-msf-red text-white font-semibold rounded hover:bg-msf-red-dark transition-colors"
              >
                Get a Quote
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center px-8 py-4 border border-msf-light/40 text-msf-light font-semibold rounded hover:border-msf-red hover:text-msf-red transition-colors"
              >
                Our Services
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-msf-grey animate-bounce">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </section>

      {/* ═══════════════════════════ WHAT WE DO ═════════════════════════════ */}
      <section className="py-20 lg:py-28 bg-msf-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-14">
              <p className="text-msf-red font-semibold text-sm uppercase tracking-[0.2em] mb-3">
                Our Capabilities
              </p>
              <h2 className="font-display text-4xl sm:text-5xl text-msf-white tracking-wide red-rule-center">
                WHAT WE DO
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((svc, i) => (
              <ScrollReveal key={svc.title} delay={(i + 1) as 1 | 2}>
                <div className="bg-msf-panel border border-msf-border rounded-xl p-8 h-full flex flex-col gap-5 hover:border-msf-red transition-colors duration-300">
                  <div className="w-14 h-14 rounded-lg bg-msf-red/10 flex items-center justify-center text-msf-red">
                    {svc.icon}
                  </div>
                  <h3 className="font-display text-2xl text-msf-white tracking-wide">
                    {svc.title}
                  </h3>
                  <p className="text-msf-grey leading-relaxed">{svc.body}</p>
                  <ul className="space-y-2">
                    {svc.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-msf-light text-sm">
                        <span className="text-msf-red mt-1 shrink-0">▸</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={svc.href}
                    className="mt-auto inline-flex items-center gap-1 text-msf-red text-sm font-semibold hover:gap-2 transition-all"
                  >
                    Learn more
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════ STATS BAND ══════════════════════════════════ */}
      <section className="py-12 bg-msf-red">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { stat: "11+",    label: "Injection Moulding Machines" },
              { stat: "4",      label: "EDM Machines"               },
              { stat: "2",      label: "CNC Machining Centres"      },
              { stat: "28+",    label: "Trusted Partners"           },
            ].map(({ stat, label }) => (
              <div key={label}>
                <div className="font-display text-5xl text-white">{stat}</div>
                <div className="text-white/80 text-sm mt-1 leading-tight">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════ WHY CHOOSE MS FALCON ════════════════════════ */}
      <section className="py-20 lg:py-28 bg-msf-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-14">
              <p className="text-msf-red font-semibold text-sm uppercase tracking-[0.2em] mb-3">
                Our Difference
              </p>
              <h2 className="font-display text-4xl sm:text-5xl text-msf-white tracking-wide red-rule-center">
                WHY CHOOSE MS FALCON
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyUs.map((item, i) => (
              <ScrollReveal key={item.title} delay={(i + 1) as 1 | 2 | 3}>
                <div className="text-center p-8 rounded-xl border border-msf-border hover:border-msf-red transition-colors group">
                  <div className="mx-auto mb-5 w-14 h-14 rounded-full bg-msf-red/10 flex items-center justify-center text-msf-red group-hover:bg-msf-red group-hover:text-white transition-colors">
                    {item.icon}
                  </div>
                  <h3 className="font-display text-xl text-msf-white mb-3 tracking-wide">
                    {item.title}
                  </h3>
                  <p className="text-msf-grey leading-relaxed text-sm">{item.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════ CTA ════════════════════════════════ */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/facility/Zone D.webp"
            alt="MS Falcon Tooling injection moulding area"
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-msf-black/82" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-display text-4xl sm:text-5xl text-msf-white tracking-wide mb-6">
              READY TO START YOUR PROJECT?
            </h2>
            <p className="text-msf-light text-lg leading-relaxed mb-8">
              Whether you have a detailed drawing or just an idea, our team is
              ready to help bring your component to life.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-4 bg-msf-red text-white font-semibold rounded hover:bg-msf-red-dark transition-colors text-lg"
            >
              Contact Us Today
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
