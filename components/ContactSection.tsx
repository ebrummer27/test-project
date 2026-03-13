import ContactForm from "./ContactForm";

export default function ContactSection() {
  return (
    <section id="contact" className="px-[52px] py-[120px] grid grid-cols-2 gap-[88px] items-start">
      <div>
        <span className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-orange mb-[14px]">
          Get in Touch
        </span>
        <h2
          className="font-heading font-normal mb-[22px]"
          style={{ fontSize: "clamp(34px, 4.5vw, 60px)" }}
        >
          Let&rsquo;s build something worth talking about.
        </h2>
        <p className="text-[17px] leading-[1.75] text-[#555] mb-8">
          Ready to raise the standard? Book a free strategy session and let&rsquo;s
          talk about where your brand is and where it needs to go.
        </p>
        <a
          href="mailto:info@encagency.com"
          className="inline-block text-[16px] text-orange border-b border-orange pb-px mb-9 transition-opacity hover:opacity-70"
        >
          info@encagency.com
        </a>
        <br />
        <a
          href="#"
          className="inline-block px-8 py-[14px] text-[11px] font-semibold tracking-[0.12em] uppercase bg-orange border-[1.5px] border-orange text-white transition-colors hover:bg-[#d94a26] hover:border-[#d94a26]"
        >
          Book Your Strategy Session
        </a>
      </div>

      <ContactForm />
    </section>
  );
}
