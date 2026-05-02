import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Services — Precision Machining & Injection Moulding",
  description:
    "MS Falcon Tooling offers precision machining and injection moulding services — mould making, mould repair, jigs and fixtures, custom injection moulding, and over-moulding sub-assemblies.",
};

export default function ServicesPage() {
  return (
    <>
      {/* ─── Page hero ─── */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/facility/CNC 1.webp"
            alt="CNC machining centre at MS Falcon Tooling"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-msf-black/90 via-msf-black/70 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-msf-red font-semibold text-sm uppercase tracking-[0.2em] mb-3">
            What We Offer
          </p>
          <h1 className="font-display text-5xl sm:text-6xl text-msf-white leading-none tracking-wide mb-6">
            OUR SERVICES
          </h1>
          <p className="text-msf-light text-lg max-w-xl leading-relaxed">
            MS Falcon Tooling is your one-stop shop for precision tooling and
            injection moulding. With years of industry experience and a passion
            for precision, we offer a comprehensive range of services across
            multiple industries and applications.
          </p>
        </div>
      </section>

      {/* ─── Precision Machining ─── */}
      <section className="py-20 lg:py-28 bg-msf-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <ScrollReveal>
              <div>
                <p className="text-msf-red font-semibold text-sm uppercase tracking-[0.2em] mb-3">
                  Service 01
                </p>
                <h2 className="font-display text-4xl sm:text-5xl text-msf-white tracking-wide mb-2 red-rule">
                  PRECISION MACHINING
                </h2>
                <p className="text-msf-grey leading-relaxed mt-6 mb-8">
                  We provide precision machining services to produce high-quality
                  moulds capable of creating complex, tight-tolerance components
                  for your application. Accuracy and reliability are central to
                  our manufacturing process.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    "Mould making for automotive and consumer products",
                    "Mould repair and maintenance",
                    "Engineering changes",
                    "Jigs and fixtures",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-1 w-5 h-5 rounded-full bg-msf-red/10 flex items-center justify-center text-msf-red shrink-0 text-xs font-bold">✓</span>
                      <span className="text-msf-light">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/facility"
                  className="inline-flex items-center gap-2 text-msf-red font-semibold text-sm hover:gap-3 transition-all"
                >
                  See our tooling facility
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={2}>
              <div className="relative rounded-xl overflow-hidden" style={{ height: 440 }}>
                <Image
                  src="/images/facility/EDM 1.webp"
                  alt="EDM sinker machine for precision mould cavity work"
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-msf-black/80 to-transparent p-6">
                  <p className="text-white text-sm font-medium">
                    EDM (Electrical Discharge Machining) — Zone B
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── Injection Moulding ─── */}
      <section className="py-20 lg:py-28 bg-msf-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <ScrollReveal delay={1}>
              <div className="relative rounded-xl overflow-hidden order-last lg:order-first" style={{ height: 440 }}>
                <Image
                  src="/images/facility/Machine 3.webp"
                  alt="Nissei 400-ton injection moulding press"
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-msf-black/80 to-transparent p-6">
                  <p className="text-white text-sm font-medium">
                    NEX360III Nissei — 400 Ton Press, Zone D
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={2}>
              <div>
                <p className="text-msf-red font-semibold text-sm uppercase tracking-[0.2em] mb-3">
                  Service 02
                </p>
                <h2 className="font-display text-4xl sm:text-5xl text-msf-white tracking-wide mb-2 red-rule">
                  INJECTION MOULDING
                </h2>
                <p className="text-msf-grey leading-relaxed mt-6 mb-8">
                  We provide injection moulding services designed to meet each
                  client's specific production needs. We produce multi-cavity
                  moulds with high-volume capability, ensuring a consistent
                  commitment to high-quality, defect-free parts.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    "Custom injection moulding",
                    "Short-run injection moulding",
                    "Mould testing and validation",
                    "Over-moulding sub-assemblies",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-1 w-5 h-5 rounded-full bg-msf-red/10 flex items-center justify-center text-msf-red shrink-0 text-xs font-bold">✓</span>
                      <span className="text-msf-light">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/facility"
                  className="inline-flex items-center gap-2 text-msf-red font-semibold text-sm hover:gap-3 transition-all"
                >
                  See our moulding facility
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── Industries served ─── */}
      <section className="py-20 bg-msf-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="text-msf-red font-semibold text-sm uppercase tracking-[0.2em] mb-3">
                Who We Serve
              </p>
              <h2 className="font-display text-4xl text-msf-white tracking-wide red-rule-center">
                INDUSTRIES WE SERVE
              </h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {["Automotive", "Consumer Products", "Industrial", "Medical Devices", "Electronics"].map((industry, i) => (
              <ScrollReveal key={industry} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <div className="bg-msf-panel border border-msf-border rounded-lg px-4 py-6 text-center hover:border-msf-red transition-colors">
                  <p className="text-msf-light font-semibold text-sm">{industry}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-16 bg-msf-red">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-4xl text-white tracking-wide mb-4">
            HAVE A PROJECT IN MIND?
          </h2>
          <p className="text-white/80 mb-8 leading-relaxed">
            Share your drawings, specifications, or requirements and we will
            get back to you with a competitive quote.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-msf-red font-semibold rounded hover:bg-msf-light transition-colors"
          >
            Request a Quote
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
          </Link>
        </div>
      </section>
    </>
  );
}
