import Link from "next/link";
import { PortableText } from "@portabletext/react";
import { client } from "@/lib/sanity";
import { methodPhasesQuery } from "@/lib/queries";
import { MethodPhase } from "@/lib/types";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import AnimateIn from "@/components/AnimateIn";

export const metadata = {
  title: "The ENC Method — Brand Strategy & Design",
  description:
    "Five phases that take a brand from unclear to unstoppable. Strategy, Identity, Digital, Campaign, Social.",
};

// ─── Portable Text renderer ──────────────────────────────────────────────────

const ptComponents = {
  block: {
    normal: ({ children }: { children?: React.ReactNode }) => (
      <p className="text-[17px] leading-[1.85] text-[#555] mb-5 last:mb-0">{children}</p>
    ),
    h3: ({ children }: { children?: React.ReactNode }) => (
      <h3 className="font-serif text-[22px] font-normal mt-8 mb-3 text-enc-black">{children}</h3>
    ),
    blockquote: ({ children }: { children?: React.ReactNode }) => (
      <blockquote className="border-l-[3px] border-orange pl-6 my-6 font-serif italic text-[19px] text-[#444] leading-[1.65]">
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }: { children?: React.ReactNode }) => (
      <strong className="font-semibold text-enc-black">{children}</strong>
    ),
    em: ({ children }: { children?: React.ReactNode }) => <em>{children}</em>,
  },
  list: {
    bullet: ({ children }: { children?: React.ReactNode }) => (
      <ul className="my-5 space-y-2">{children}</ul>
    ),
  },
  listItem: {
    bullet: ({ children }: { children?: React.ReactNode }) => (
      <li className="flex gap-3 text-[16px] leading-[1.75] text-[#555]">
        <span className="mt-[9px] w-[5px] h-[5px] rounded-full bg-orange shrink-0" />
        <span>{children}</span>
      </li>
    ),
  },
};

// ─── Static content ───────────────────────────────────────────────────────────

const A_LA_CARTE = [
  "Brand stationery",
  "Menus and in-room materials",
  "Packaging and labels",
  "Launch kits and press kits",
  "Event materials and signage",
  "Welcome guides and client-facing materials",
  "Apparel and soft goods",
  "Wayfinding and environmental graphics",
  "Merch and branded objects",
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function MethodPage() {
  const phases: MethodPhase[] = await client.fetch(methodPhasesQuery);

  return (
    <>
      <Nav />
      <main>
        {/* ── Hero ──────────────────────────────────────────────────────── */}
        <section className="px-[52px] pt-[160px] pb-[100px]">
          <AnimateIn>
            <span className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-orange mb-7">
              The ENC Method
            </span>
          </AnimateIn>
          <AnimateIn delay={80}>
            <h1
              className="font-serif font-normal leading-[1.05] max-w-[820px]"
              style={{ fontSize: "clamp(40px, 5.8vw, 84px)" }}
            >
              The difference is in the output,{" "}
              <em>not the process.</em>
            </h1>
          </AnimateIn>
          <AnimateIn delay={160}>
            <p className="text-[18px] text-muted leading-[1.6] max-w-[520px] mt-8">
              Five phases that take a brand from unclear to unstoppable.
            </p>
          </AnimateIn>
        </section>

        {/* ── Phase number strip ────────────────────────────────────────── */}
        <div className="px-[52px] border-t border-border">
          <div className="flex gap-0">
            {phases.map((phase, i) => (
              <div
                key={phase._id}
                className={`flex-1 py-5 ${i > 0 ? "border-l border-border" : ""}`}
              >
                <span className="block text-[10px] font-semibold tracking-[0.18em] uppercase text-orange/60 px-5 mb-1">
                  {phase.number}
                </span>
                <span className="block text-[13px] font-medium tracking-[0.04em] px-5 text-muted">
                  {phase.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Phases ────────────────────────────────────────────────────── */}
        {phases.map((phase, i) => (
          <section
            key={phase._id}
            className="border-t border-border px-[52px] py-[88px]"
          >
            <AnimateIn>
              <div
                className="grid"
                style={{ gridTemplateColumns: "100px 1fr", gap: "0 52px" }}
              >
                {/* Number column */}
                <div className="pt-4">
                  <span className="text-[13px] font-semibold tracking-[0.22em] uppercase text-orange">
                    {phase.number}
                  </span>
                </div>

                {/* Content column */}
                <div>
                  <h2
                    className="font-serif font-normal leading-[1.0] mb-8"
                    style={{ fontSize: "clamp(38px, 5vw, 68px)" }}
                  >
                    {phase.title}
                  </h2>

                  {phase.headline && (
                    <p
                      className="font-serif italic text-[#333] leading-[1.45] mb-9 max-w-[660px]"
                      style={{ fontSize: "clamp(19px, 2.2vw, 26px)" }}
                    >
                      {phase.headline}
                    </p>
                  )}

                  {phase.body && phase.body.length > 0 && (
                    <div className="max-w-[680px]">
                      <PortableText value={phase.body} components={ptComponents} />
                    </div>
                  )}
                </div>
              </div>
            </AnimateIn>
          </section>
        ))}

        {/* ── Deliverables ──────────────────────────────────────────────── */}
        <section className="bg-enc-black text-white px-[52px] py-[120px]">
          <AnimateIn>
            <span className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-orange mb-[14px]">
              Deliverables
            </span>
            <h2
              className="font-serif font-normal text-white mb-[72px]"
              style={{ fontSize: "clamp(34px, 4.5vw, 60px)" }}
            >
              Here&rsquo;s what you get.
            </h2>
          </AnimateIn>

          {/* Phase columns */}
          <div
            className="grid gap-[2px] mb-14"
            style={{ gridTemplateColumns: `repeat(${phases.length}, 1fr)` }}
          >
            {phases.map((phase, i) => (
              <AnimateIn key={phase._id} delay={i * 60}>
                <div className="bg-white/5 p-8 h-full">
                  <span className="block text-[10px] font-semibold tracking-[0.18em] uppercase text-orange mb-1">
                    {phase.number}
                  </span>
                  <h3 className="font-serif text-[20px] font-normal text-white mb-6">
                    {phase.title}
                  </h3>
                  {phase.deliverables && phase.deliverables.length > 0 && (
                    <ul className="space-y-2">
                      {phase.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-white/60"
                        >
                          <span className="mt-[8px] w-[4px] h-[4px] rounded-full bg-orange/60 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </AnimateIn>
            ))}
          </div>

          {/* A la carte */}
          <AnimateIn>
            <div className="border-t border-white/10 pt-12">
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-orange mb-5">
                A la carte collateral
              </p>
              <div className="flex flex-wrap gap-x-8 gap-y-3">
                {A_LA_CARTE.map((item) => (
                  <span
                    key={item}
                    className="text-[14px] text-white/50"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </AnimateIn>
        </section>

        {/* ── CTA ───────────────────────────────────────────────────────── */}
        <section className="px-[52px] py-[120px] border-t border-border">
          <AnimateIn>
            <div className="max-w-[720px]">
              <span className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-orange mb-[14px]">
                Work with us
              </span>
              <h2
                className="font-serif font-normal mb-7"
                style={{ fontSize: "clamp(34px, 4.5vw, 60px)" }}
              >
                Ready to start?
              </h2>
              <p className="text-[18px] text-muted leading-[1.6] mb-10 max-w-[480px]">
                The non-agency agency for brands ready to go deeper, look sharper, and grow smarter.
              </p>
              <Link
                href="#contact"
                className="inline-block px-10 py-[16px] text-[11px] font-semibold tracking-[0.12em] uppercase bg-enc-black text-white transition-colors hover:bg-orange"
              >
                Get in touch
              </Link>
            </div>
          </AnimateIn>
        </section>
      </main>
      <Footer />
    </>
  );
}
