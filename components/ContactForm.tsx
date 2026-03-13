"use client";

import { useState, FormEvent } from "react";

const SERVICES = [
  "Brand Messaging",
  "Branding",
  "Web Design",
  "Campaigns",
  "Social Media Marketing",
  "Print & Packaging",
  "Full Package",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    // TODO: wire up to your form handler / Sanity mutation / email service
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="font-serif text-[24px] text-enc-black text-center">
          Got it — we&rsquo;ll be in touch soon.
        </p>
      </div>
    );
  }

  const inputClass =
    "w-full px-4 py-[14px] border-[1.5px] border-border text-[15px] bg-white outline-none transition-colors focus:border-enc-black appearance-none font-sans";

  return (
    <form onSubmit={handleSubmit} className="grid gap-[22px]">
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-[10px] font-bold tracking-[0.14em] uppercase">
          Your Name
        </label>
        <input id="name" type="text" placeholder="First & Last Name" className={inputClass} />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-[10px] font-bold tracking-[0.14em] uppercase">
          Email Address
        </label>
        <input id="email" type="email" placeholder="hello@yourbrand.com" className={inputClass} />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="brand" className="text-[10px] font-bold tracking-[0.14em] uppercase">
          Brand / Business Name
        </label>
        <input id="brand" type="text" placeholder="Your brand name" className={inputClass} />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="service" className="text-[10px] font-bold tracking-[0.14em] uppercase">
          Service of Interest
        </label>
        <div className="relative">
          <select
            id="service"
            defaultValue=""
            className={`${inputClass} pr-10 cursor-pointer`}
          >
            <option value="" disabled>Select a service...</option>
            {SERVICES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <svg
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
            width="12" height="8" viewBox="0 0 12 8" fill="none"
          >
            <path d="M1 1l5 5 5-5" stroke="#111" strokeWidth="1.5" />
          </svg>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-[10px] font-bold tracking-[0.14em] uppercase">
          Tell Us About Your Brand
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="What are you building and where do you need support?"
          className={`${inputClass} resize-y min-h-[120px]`}
        />
      </div>

      <button
        type="submit"
        className="w-full px-8 py-4 text-[11px] font-semibold tracking-[0.12em] uppercase bg-orange border-[1.5px] border-orange text-white transition-colors hover:bg-[#d94a26] hover:border-[#d94a26] cursor-pointer"
      >
        Send It &nbsp;→
      </button>
    </form>
  );
}
