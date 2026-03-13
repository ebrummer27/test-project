const items = [
  "Brand Strategy",
  "Identity Design",
  "Web Design",
  "Campaigns",
  "Social Media",
  "Print & Packaging",
  "Naming",
  "Retail Design",
];

export default function Marquee() {
  // Duplicate for seamless loop
  const allItems = [...items, ...items];

  return (
    <div className="bg-enc-black py-4 overflow-hidden" aria-hidden="true">
      <div className="inline-flex whitespace-nowrap animate-marquee">
        {allItems.map((item, i) => (
          <span key={i} className="inline-flex items-center">
            <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-white px-9">
              {item}
            </span>
            <span className="text-orange text-[11px]">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
