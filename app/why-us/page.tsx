import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Why Choose MS Falcon Tooling",
  description:
    "Discover why manufacturers choose MS Falcon Tooling for precision machining and injection moulding — end-to-end solutions, rigorous quality control, competitive pricing, and an experienced team.",
};

const reasons = [
  {
    number: "01",
    title: "End-to-End Solutions",
    body: "From the initial concept to final delivery and ongoing maintenance, we manage the entire process. You work with a single, accountable partner — no handoffs, no miscommunication, no gaps in responsibility.",
    image: "/images/facility/Zone B.webp",
    imageAlt: "Tooling area showing end-to-end precision manufacturing",
  },
  {
    number: "02",
    title: "Commitment to Quality",
    body: "Quality control is not a final checkpoint at MS Falcon — it is built into every step of our process. We adhere to rigorous standards throughout design, machining, moulding, and inspection to ensure every part meets specification.",
    image: "/images/facility/Surface plate gauges.webp",
    imageAlt: "Granite surface plate and height gauges for precision measurement",
  },
  {
    number: "03",
    title: "Competitive Pricing",
    body: "We understand that budget matters. Our pricing is transparent and competitive, and we work with clients to find the most cost-effective approach without sacrificing quality or delivery performance.",
    image: "/images/facility/Production.webp",
    imageAlt: "Production schedule board",
  },
  {
    number: "04",
    title: "Experienced Team",
    body: "Our technicians bring decades of hands-on experience in tooling and injection moulding. We combine that expertise with modern equipment to handle complex, high-precision projects with confidence.",
    image: "/images/facility/CNC 2.webp",
    imageAlt: "Takumi CNC machining centre",
  },
];

export default function WhyUsPage() {
  return (
    <>
      {/* ─── Page hero ─── */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/facility/Zone E.webp"
            alt="MS Falcon Tooling injection moulding machines"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-msf-black/92 via-msf-black/70 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-msf-red font-semibold text-sm uppercase tracking-[0.2em] mb-3">
            Our Difference
          </p>
          <h1 className="font-display text-5xl sm:text-6xl text-msf-white leading-none tracking-wide mb-6">
            WHY CHOOSE<br />MS FALCON TOOLING
          </h1>
          <p className="text-msf-light text-lg max-w-xl leading-relaxed">
            When accuracy, reliability, and budget matter, manufacturers across
            Canada turn to us as their trusted tooling and moulding partner.
          </p>
        </div>
      </section>

      {/* ─── Reasons grid ─── */}
      <section className="py-20 lg:py-28 bg-msf-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {reasons.map((reason, i) => {
            const isEven = i % 2 === 1;
            return (
              <div
                key={reason.number}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center`}
              >
                {/* Text side */}
                <ScrollReveal
                  className={isEven ? "order-1 lg:order-2" : "order-1"}
                >
                  <div>
                    <span className="font-display text-6xl text-msf-border leading-none">
                      {reason.number}
                    </span>
                    <h2 className="font-display text-3xl sm:text-4xl text-msf-white tracking-wide mt-2 mb-2 red-rule">
                      {reason.title.toUpperCase()}
                    </h2>
                    <p className="text-msf-grey leading-relaxed mt-5 text-lg">
                      {reason.body}
                    </p>
                  </div>
                </ScrollReveal>

                {/* Image side */}
                <ScrollReveal
                  delay={2}
                  className={isEven ? "order-2 lg:order-1" : "order-2"}
                >
                  <div className="relative rounded-xl overflow-hidden" style={{ height: 360 }}>
                    <Image
                      src={reason.image}
                      alt={reason.imageAlt}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-msf-black/30 to-transparent" />
                  </div>
                </ScrollReveal>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── Trust indicators ─── */}
      <section className="py-16 bg-msf-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              {[
                { stat: "28+",  label: "Trusted Partners"             },
                { stat: "15+",  label: "Injection Moulding Machines"  },
                { stat: "100%", label: "Canadian-Based Operations"    },
                { stat: "9",    label: "Certifications & Awards"      },
              ].map(({ stat, label }) => (
                <div
                  key={label}
                  className="bg-msf-panel border border-msf-border rounded-xl p-6 hover:border-msf-red transition-colors"
                >
                  <div className="font-display text-4xl text-msf-red mb-2">{stat}</div>
                  <div className="text-msf-grey text-sm leading-tight">{label}</div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-16 bg-msf-red">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-display text-4xl text-white tracking-wide mb-4">
              LET&apos;S BUILD SOMETHING TOGETHER
            </h2>
            <p className="text-white/80 mb-8 leading-relaxed">
              Contact us to discuss your project requirements and receive a
              competitive quote.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-msf-red font-semibold rounded hover:bg-msf-light transition-colors"
            >
              Get a Quote
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
