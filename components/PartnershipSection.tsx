export default function PartnershipSection() {
  return (
    <section className="px-[52px] py-[120px] max-w-[880px] mx-auto text-center">
      <span className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-orange mb-[14px] text-center">
        How We Work
      </span>
      <h2
        className="font-heading font-normal mb-9"
        style={{ fontSize: "clamp(36px, 5vw, 68px)" }}
      >
        The best work doesn&rsquo;t come from isolation, it comes from trust.
      </h2>
      <p className="text-[19px] leading-[1.7] text-[#555] mb-[14px]">
        We bring our full expertise, you bring your full vision, and together we make magic.
      </p>
      <p className="text-[19px] leading-[1.7] text-[#555] mb-12">
        This isn&rsquo;t a handoff, it&rsquo;s a hands-on, heart-in creative partnership.
      </p>
      <a
        href="#contact"
        className="inline-block px-8 py-[14px] text-[11px] font-semibold tracking-[0.12em] uppercase bg-orange border-[1.5px] border-orange text-white transition-colors hover:bg-[#d94a26] hover:border-[#d94a26]"
      >
        Book a Strategy Session
      </a>
    </section>
  );
}
