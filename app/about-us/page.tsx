import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import PartnerSlideshow from "@/components/PartnerSlideshow";

export const metadata: Metadata = {
  title: "About Us — MS Falcon Tooling",
  description:
    "Learn about MS Falcon Tooling — a Scarborough-based precision machining and injection moulding company with decades of combined experience serving clients across Canada.",
};

const certifications = [
  {
    file: "BV Cert.webp",
    name: "Bureau Veritas Certification",
    description:
      "Quality management certification issued by Bureau Veritas — one of the world's leading testing, inspection, and certification organisations.",
  },
  {
    file: "CAMSC Cert.webp",
    name: "CAMSC Certification",
    description:
      "Certified supplier through the Canadian Aboriginal and Minority Supplier Council (CAMSC), demonstrating our commitment to diversity and inclusion.",
  },
  {
    file: "Cert of Acheivement.webp",
    name: "Certificate of Achievement",
    description:
      "Recognising excellence in manufacturing performance and quality outcomes.",
  },
  {
    file: "Cert of Training.webp",
    name: "Certificate of Training",
    description:
      "Confirming completion of specialised training programmes in precision manufacturing and tooling practices.",
  },
  {
    file: "Omnex Cert.webp",
    name: "Omnex Quality Management Training",
    description:
      "Completion of Omnex quality system training — applied to our continuous improvement processes across tooling and moulding operations.",
  },
  {
    file: "Qualficaiton Cert.webp",
    name: "Qualification Certificate",
    description:
      "Formal qualification confirming our capability to meet industry-standard specifications and production requirements.",
  },
  {
    file: "SickKids VS Donor 2017.webp",
    name: "SickKids Hospital Donor — 2017",
    description:
      "MS Falcon Tooling proudly supported the Hospital for Sick Children (SickKids) in 2017, contributing to world-class paediatric care.",
  },
  {
    file: "SickKids VS Donor 2022.webp",
    name: "SickKids Hospital Donor — 2022",
    description:
      "Continuing our charitable commitment, MS Falcon Tooling supported SickKids Hospital in 2022.",
  },
  {
    file: "SickKids VS Donor 2026.webp",
    name: "SickKids Hospital Donor — 2026",
    description:
      "Our most recent donation to SickKids Hospital, reaffirming our long-standing commitment to the community.",
  },
];

const values = [
  {
    title: "Precision",
    body: "In every part we make.",
    icon: "🎯",
  },
  {
    title: "Transparency",
    body: "In every project we take on.",
    icon: "🤝",
  },
  {
    title: "Reliability",
    body: "In every deadline we commit to.",
    icon: "⏱",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ─── Page hero ─── */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/facility/Entrance.webp"
            alt="Entrance to MS Falcon Tooling facility"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-msf-black/92 via-msf-black/70 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-msf-red font-semibold text-sm uppercase tracking-[0.2em] mb-3">
            Who We Are
          </p>
          <h1 className="font-display text-5xl sm:text-6xl text-msf-white leading-none tracking-wide">
            ABOUT MS FALCON TOOLING
          </h1>
        </div>
      </section>

      {/* ─── Company story ─── */}
      <section className="py-20 lg:py-28 bg-msf-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <ScrollReveal>
              <div>
                <p className="text-msf-red font-semibold text-sm uppercase tracking-[0.2em] mb-3">
                  Our Story
                </p>
                <h2 className="font-display text-4xl sm:text-5xl text-msf-white tracking-wide mb-2 red-rule">
                  BUILT ON PRECISION
                </h2>
                <div className="space-y-5 text-msf-grey leading-relaxed mt-6">
                  <p>
                    MS Falcon Tooling is a Scarborough-based precision machining
                    and injection moulding company serving clients across Canada.
                    We specialize in the design and fabrication of custom plastic
                    components, from initial prototype through to full-scale
                    production.
                  </p>
                  <p>
                    Our facility houses state-of-the-art tooling and moulding
                    equipment operated by skilled technicians with decades of
                    combined experience. Whether you need a single prototype or
                    a large production run, we apply the same standard of
                    precision and care to every job.
                  </p>
                  <p>
                    We work closely with clients in the automotive, consumer
                    products, and industrial sectors, providing end-to-end
                    solutions that reduce complexity and eliminate delays.
                  </p>
                </div>
                <div className="mt-8">
                  <Link
                    href="/facility"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-msf-red text-white font-semibold rounded hover:bg-msf-red-dark transition-colors text-sm"
                  >
                    Tour Our Facility
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={2}>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative rounded-lg overflow-hidden" style={{ height: 220 }}>
                  <Image
                    src="/images/facility/Zone B.webp"
                    alt="Tooling area"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative rounded-lg overflow-hidden mt-8" style={{ height: 220 }}>
                  <Image
                    src="/images/facility/Zone D.webp"
                    alt="Injection moulding area"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative rounded-lg overflow-hidden col-span-2" style={{ height: 180 }}>
                  <Image
                    src="/images/facility/Production.webp"
                    alt="Production schedule board"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── Our values ─── */}
      <section className="py-20 bg-msf-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="text-msf-red font-semibold text-sm uppercase tracking-[0.2em] mb-3">
                What Drives Us
              </p>
              <h2 className="font-display text-4xl text-msf-white tracking-wide red-rule-center">
                OUR VALUES
              </h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={(i + 1) as 1 | 2 | 3}>
                <div className="bg-msf-panel border border-msf-border rounded-xl p-8 text-center hover:border-msf-red transition-colors">
                  <div className="text-4xl mb-4">{v.icon}</div>
                  <h3 className="font-display text-2xl text-msf-white mb-2 tracking-wide">
                    {v.title}
                  </h3>
                  <p className="text-msf-grey">{v.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Certifications ─── */}
      <section className="py-20 lg:py-28 bg-msf-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-14">
              <p className="text-msf-red font-semibold text-sm uppercase tracking-[0.2em] mb-3">
                Our Credentials
              </p>
              <h2 className="font-display text-4xl sm:text-5xl text-msf-white tracking-wide red-rule-center">
                CERTIFICATIONS & RECOGNITION
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, i) => (
              <ScrollReveal key={cert.name} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="bg-msf-panel border border-msf-border rounded-xl overflow-hidden hover:border-msf-red transition-colors flex flex-col">
                  <div className="bg-white p-6 flex items-center justify-center" style={{ height: 200 }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/images/certifications/${cert.file}`}
                      alt={cert.name}
                      style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5 flex flex-col gap-2 flex-1">
                    <h3 className="text-msf-white font-semibold text-sm leading-snug">
                      {cert.name}
                    </h3>
                    <p className="text-msf-grey text-xs leading-relaxed">
                      {cert.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Partners ─── */}
      <section className="py-20 bg-msf-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="text-msf-red font-semibold text-sm uppercase tracking-[0.2em] mb-3">
                Trusted By
              </p>
              <h2 className="font-display text-4xl text-msf-white tracking-wide red-rule-center">
                OUR PARTNERS
              </h2>
              <p className="text-msf-grey mt-6 max-w-2xl mx-auto leading-relaxed">
                We are proud to have collaborated with a wide range of industry
                leaders across automotive, consumer products, medical, and
                industrial sectors.
              </p>
            </div>
          </ScrollReveal>
        </div>

        <PartnerSlideshow />
      </section>
    </>
  );
}
