export default function AboutIntro() {
  return (
    <section
      id="about"
      className="grid grid-cols-2 gap-20 items-center px-[52px] py-[120px]"
    >
      <div>
        <span className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-orange mb-[14px]">
          About ENC
        </span>
        <h2
          className="font-heading font-normal leading-[1.05]"
          style={{ fontSize: "clamp(38px, 4.5vw, 62px)" }}
        >
          We&rsquo;re not like<br />
          other agencies&thinsp;.&thinsp;.&thinsp;.<br />
          <em className="font-serif italic text-orange">on purpose.</em>
        </h2>
      </div>

      <div>
        <p className="text-[17px] leading-[1.8] text-[#444] mb-[22px]">
          ENC wasn&rsquo;t built to play by the rules. We&rsquo;re here to raise the
          standard, to make people pause, lean in, and know brands are built on
          substance, not spin.
        </p>
        <p className="text-[17px] leading-[1.8] text-[#444] mb-[22px]">
          Born in Phoenix. Creating everywhere. Strategy-led, story-driven,
          obsessively crafted for brands that actually want to mean something.
        </p>
        <a
          href="#"
          className="inline-block px-8 py-[14px] text-[11px] font-semibold tracking-[0.12em] uppercase border-[1.5px] border-enc-black transition-colors hover:bg-enc-black hover:text-white"
        >
          More About Us
        </a>
      </div>
    </section>
  );
}
