"use client";
import { useState } from "react";

type Status = "idle" | "sending" | "success" | "error";

/**
 * Contact / quote-request form.
 *
 * To activate: sign up at https://formspree.io → create a form → paste the
 * form ID below in place of YOUR_FORMSPREE_FORM_ID.
 * Formspree's free plan will forward submissions to the email you register.
 */
const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORMSPREE_FORM_ID";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const inputClass =
    "w-full bg-msf-panel border border-msf-border rounded-lg px-4 py-3 text-msf-light placeholder-msf-grey focus:outline-none focus:border-msf-red transition-colors text-sm";

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Formspree honeypot — invisible to humans, catches bots */}
      <input
        type="text"
        name="_gotcha"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-msf-light mb-1.5">
            Full Name <span className="text-msf-red">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            autoComplete="name"
            placeholder="Jane Smith"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-msf-light mb-1.5">
            Company Name <span className="text-msf-grey text-xs">(optional)</span>
          </label>
          <input
            type="text"
            id="company"
            name="company"
            autoComplete="organization"
            placeholder="Acme Manufacturing Inc."
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-msf-light mb-1.5">
            Email Address <span className="text-msf-red">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            autoComplete="email"
            placeholder="jane@example.com"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-msf-light mb-1.5">
            Phone Number <span className="text-msf-grey text-xs">(optional)</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            autoComplete="tel"
            placeholder="+1 (416) 555-0100"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-msf-light mb-1.5">
          Subject <span className="text-msf-red">*</span>
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          required
          placeholder="Injection moulding inquiry — automotive component"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-msf-light mb-1.5">
          Message <span className="text-msf-red">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder="Describe your project, quantities, materials, or any other details that would help us understand your requirements."
          className={`${inputClass} resize-y`}
        />
      </div>

      <div>
        <label htmlFor="attachment" className="block text-sm font-medium text-msf-light mb-1.5">
          Attach Drawings or Specifications{" "}
          <span className="text-msf-grey text-xs">(optional — PDF, DWG, STEP, etc.)</span>
        </label>
        <input
          type="file"
          id="attachment"
          name="attachment"
          accept=".pdf,.dwg,.dxf,.step,.stp,.iges,.igs,.stl,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg"
          className="w-full text-msf-grey text-sm file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-msf-red file:text-white file:cursor-pointer hover:file:bg-msf-red-dark file:text-sm transition-colors"
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full py-4 bg-msf-red text-white font-semibold rounded-lg hover:bg-msf-red-dark transition-colors disabled:opacity-60 text-sm tracking-wide"
      >
        {status === "sending" ? "Sending…" : "Send Message"}
      </button>

      {status === "success" && (
        <p role="status" className="text-green-400 text-sm text-center bg-green-400/10 rounded-lg py-3 px-4">
          Your message has been sent. We will be in touch shortly.
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="text-red-400 text-sm text-center bg-red-400/10 rounded-lg py-3 px-4">
          Something went wrong. Please try again or email us directly at{" "}
          <a href="mailto:abid@msfalcon.ca" className="underline hover:text-msf-red">
            abid@msfalcon.ca
          </a>
          .
        </p>
      )}
    </form>
  );
}
