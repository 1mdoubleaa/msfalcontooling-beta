import type { Metadata } from "next";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us — MS Falcon Tooling",
  description:
    "Contact MS Falcon Tooling for precision machining and injection moulding inquiries. Located at 491 Brimley Rd, Unit #22, Scarborough, Ontario. Phone: +1-416-264-6472.",
};

const contacts = [
  {
    name: "Abid Mohammed",
    title: "President & General Manager",
    email: "abid@msfalcon.ca",
    phone: "+1-647-887-4715",
  },
  {
    name: "Nasir Ulhaq",
    title: "Operations Manager",
    email: "nasir@msfalcon.ca",
    phone: "+1-416-908-9507",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* ─── Page hero ─── */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/facility/Entrance.webp"
            alt="Entrance to MS Falcon Tooling"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-msf-black/92 via-msf-black/70 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-msf-red font-semibold text-sm uppercase tracking-[0.2em] mb-3">
            Get in Touch
          </p>
          <h1 className="font-display text-5xl sm:text-6xl text-msf-white leading-none tracking-wide mb-6">
            CONTACT<br />MS FALCON TOOLING
          </h1>
          <p className="text-msf-light text-lg max-w-xl leading-relaxed">
            We welcome inquiries from clients in any industry. Whether you have
            a project in mind or just want to learn more about our capabilities,
            reach out — we would be happy to discuss your requirements.
          </p>
        </div>
      </section>

      {/* ─── Main content: info + form ─── */}
      <section className="py-20 lg:py-28 bg-msf-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

            {/* Left — contact details */}
            <div className="space-y-10">
              <ScrollReveal>
                <div>
                  <h2 className="font-display text-3xl text-msf-white tracking-wide mb-6 red-rule">
                    COMPANY INFORMATION
                  </h2>
                  <ul className="space-y-5 text-sm mt-6">
                    <li className="flex items-start gap-4">
                      <span className="w-10 h-10 rounded-lg bg-msf-red/10 flex items-center justify-center text-msf-red shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                      </span>
                      <div>
                        <p className="text-msf-grey text-xs uppercase tracking-wider mb-0.5">Address</p>
                        <address className="text-msf-light not-italic leading-relaxed">
                          491 Brimley Rd, Unit #22<br />
                          Scarborough, Ontario M1K 2C1
                        </address>
                      </div>
                    </li>
                    <li className="flex items-start gap-4">
                      <span className="w-10 h-10 rounded-lg bg-msf-red/10 flex items-center justify-center text-msf-red shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.99 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.9 1.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9a16 16 0 0 0 6.91 6.91l1.18-1.18a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                      </span>
                      <div>
                        <p className="text-msf-grey text-xs uppercase tracking-wider mb-0.5">Main Office</p>
                        <a href="tel:+14162646472" className="text-msf-light hover:text-msf-red transition-colors">
                          +1-416-264-6472
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-4">
                      <span className="w-10 h-10 rounded-lg bg-msf-red/10 flex items-center justify-center text-msf-red shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="10" /><polyline points="12,6 12,12 16,14" /></svg>
                      </span>
                      <div>
                        <p className="text-msf-grey text-xs uppercase tracking-wider mb-0.5">Business Hours</p>
                        <p className="text-msf-light">Monday – Friday<br />8:30 AM – 5:00 PM EDT</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </ScrollReveal>

              {/* Team contacts */}
              <ScrollReveal delay={2}>
                <div>
                  <h2 className="font-display text-3xl text-msf-white tracking-wide mb-6 red-rule">
                    DIRECT CONTACTS
                  </h2>
                  <div className="space-y-4 mt-6">
                    {contacts.map((c) => (
                      <div
                        key={c.email}
                        className="bg-msf-panel border border-msf-border rounded-xl p-5"
                      >
                        <p className="text-msf-white font-semibold">{c.name}</p>
                        <p className="text-msf-grey text-xs uppercase tracking-wide mt-0.5 mb-3">
                          {c.title}
                        </p>
                        <div className="space-y-1.5 text-sm">
                          <a
                            href={`mailto:${c.email}`}
                            className="flex items-center gap-2 text-msf-light hover:text-msf-red transition-colors"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-msf-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                            {c.email}
                          </a>
                          <a
                            href={`tel:${c.phone.replace(/[^+\d]/g, "")}`}
                            className="flex items-center gap-2 text-msf-light hover:text-msf-red transition-colors"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-msf-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.99 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.9 1.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9a16 16 0 0 0 6.91 6.91l1.18-1.18a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                            {c.phone}
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Map / entrance photo */}
              <ScrollReveal delay={3}>
                <div className="relative rounded-xl overflow-hidden" style={{ height: 260 }}>
                  <Image
                    src="/images/facility/Entrance.webp"
                    alt="MS Falcon Tooling — 491 Brimley Rd, Unit #22, Scarborough"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-msf-black/80 to-transparent p-4">
                    <p className="text-white text-sm font-medium">
                      491 Brimley Rd, Unit #22 · Scarborough, ON M1K 2C1
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right — quote form */}
            <ScrollReveal delay={1}>
              <div>
                <h2 className="font-display text-3xl text-msf-white tracking-wide mb-2 red-rule">
                  REQUEST A QUOTE
                </h2>
                <p className="text-msf-grey text-sm leading-relaxed mt-5 mb-8">
                  Fill in the form below and we will respond within one business
                  day. You can also attach drawings or specifications for faster
                  turnaround.
                </p>
                <ContactForm />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
