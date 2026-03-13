"use client";

import { useState } from "react";
import { SanityFaqItem } from "@/lib/types";

const FALLBACK: SanityFaqItem[] = [
  {
    _id: "1",
    question: "Do you work with brands outside of Phoenix?",
    answer:
      "Absolutely\u2009.\u2009.\u2009. and we do it all the time. ENC is based in Phoenix, but our clients are everywhere. We\u2019ve built brands for founders in California, New York, Colorado, and beyond. Our process is built for remote collaboration, so wherever you are, you get the same hands-on, strategy-first experience. Distance has never once diluted the work.",
  },
  {
    _id: "2",
    question: "How is ENC different from other branding agencies?",
    answer:
      "Most agencies hand you a logo and call it a brand. We don\u2019t. ENC is strategy-led, which means we figure out who your brand is before we ever open a design file. Every project is a real partnership: you bring the vision, we bring the framework, the creative, and the obsession to make it all click. The result is a brand that doesn\u2019t just look right\u2009.\u2009.\u2009. it feels right, and it works.",
  },
  {
    _id: "3",
    question: "What does working with ENC actually look like?",
    answer:
      "It starts with strategy. We dig into your brand\u2019s positioning, audience, messaging, and competitive space before anything is designed. From there, we build your visual identity, your website, your campaigns \u2014 in whatever combination makes sense for where you are. Projects are run through Basecamp, communication is clear, and you\u2019re involved at every stage. No black boxes. No surprises. Just a process that\u2019s been refined over 7+ years of building brands that actually launch, grow, and get noticed.",
  },
  {
    _id: "4",
    question: "How do I know if I\u2019m ready to work with ENC?",
    answer:
      "If you\u2019re building something new and want to get the brand right from the start, you\u2019re ready. If you\u2019ve been in business a while but your brand has outgrown what it used to be, you\u2019re ready. If you\u2019re tired of feeling embarrassed by your website or cringing at your own logo\u2009.\u2009.\u2009. definitely ready. The best place to start is our free strategy session. No pressure, no pitch, just an honest conversation about where your brand is and where it needs to go.",
  },
  {
    _id: "5",
    question: "Still have questions?",
    answer:
      "You know where to find us\u2009.\u2009.\u2009. and if you don\u2019t, fill out the form below!",
  },
];

interface Props {
  items?: SanityFaqItem[];
}

export default function FaqSection({ items = FALLBACK }: Props) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <section className="px-[52px] py-[120px] max-w-[920px] mx-auto">
      <span className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-orange mb-[14px]">
        FAQ
      </span>
      <h2
        className="font-serif font-normal mb-14"
        style={{ fontSize: "clamp(34px, 4.5vw, 60px)" }}
      >
        Got questions?<br />We&rsquo;ve got answers.
      </h2>

      {items.map((item) => {
        const isOpen = openId === item._id;
        return (
          <div key={item._id} className="border-b border-border">
            <button
              onClick={() => toggle(item._id)}
              className="w-full text-left flex items-center justify-between gap-7 py-7 bg-transparent border-none cursor-pointer font-serif text-[19px] font-normal text-enc-black"
            >
              <span>{item.question}</span>
              <span
                className={`flex-shrink-0 w-7 h-7 rounded-full border-[1.5px] flex items-center justify-center text-[18px] leading-none transition-colors ${
                  isOpen
                    ? "bg-orange border-orange text-white"
                    : "border-enc-black text-enc-black"
                }`}
              >
                {isOpen ? "−" : "+"}
              </span>
            </button>
            <div
              className="overflow-hidden transition-[max-height] duration-[420ms] ease-in-out"
              style={{ maxHeight: isOpen ? "600px" : "0" }}
            >
              <p className="text-[16px] leading-[1.8] text-[#555] max-w-[740px] pb-8 pr-12">
                {item.answer}
                {item._id === "5" && (
                  <>
                    {" "}
                    <a href="#contact" className="text-orange border-b border-orange">
                      Get in touch
                    </a>
                  </>
                )}
              </p>
            </div>
          </div>
        );
      })}
    </section>
  );
}
