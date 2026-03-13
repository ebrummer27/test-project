export default function Hero() {
  return (
    <section className="relative min-h-svh flex flex-col justify-end px-[52px] pb-[88px]">
      <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-orange mb-7">
        Born in Phoenix&nbsp;/&nbsp;Creating everywhere
      </span>
      <h1
        className="font-heading font-normal leading-[1.0] tracking-[-0.01em] max-w-[1000px] mb-9"
        style={{ fontSize: "clamp(52px, 7.5vw, 104px)" }}
      >
        Designing brands that own the room, break the mold, and drive connection.
      </h1>
      <p className="text-[18px] text-muted leading-[1.55] max-w-[420px]">
        Strategy, story, and stunning creative&thinsp;.&thinsp;.&thinsp;. together.
      </p>

      <p className="absolute bottom-[88px] right-[52px] text-right text-[14px] font-serif italic text-muted leading-[1.6]">
        We&rsquo;re not like other agencies&thinsp;.&thinsp;.&thinsp;.<br />
        on purpose.
      </p>
    </section>
  );
}
