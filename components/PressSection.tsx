const PUBLICATIONS = ["Forbes", "Inc.", "Byrdie", "Glamour", "Allure"];

export default function PressSection() {
  return (
    <section className="border-t border-border px-[52px] py-[72px]">
      <p className="text-center text-[11px] font-medium tracking-[0.18em] uppercase text-muted mb-[52px]">
        Our clients have been featured in
      </p>
      <div className="flex items-center justify-center gap-[72px] flex-wrap">
        {PUBLICATIONS.map((pub) => (
          <span
            key={pub}
            className="font-serif italic text-[22px] text-[#c8c8c8] tracking-[0.03em] cursor-default transition-colors hover:text-enc-black"
          >
            {pub}
          </span>
        ))}
      </div>
    </section>
  );
}
