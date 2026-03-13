import { SanityTestimonial } from "@/lib/types";

const FALLBACK: SanityTestimonial[] = [
  {
    _id: "1",
    quote:
      "The success of Amara began when you all came in to our team. Everyone comments on the branding, on the website, on the logo. So thank you really!!",
    authorName: "Maria",
    authorRole: "Owner + Founder",
    company: "Amara",
  },
  {
    _id: "2",
    quote:
      "ENC isn't just a marketing company, they're brand whisperers. From the start, they took the time to truly get to know us and then transformed all of that into magic we get to show off every day. We are beyond grateful to have ENC as part of our story.",
    authorName: "Carmen",
    authorRole: "Owner + Co-Founder",
    company: "Need to Know",
  },
  {
    _id: "3",
    quote:
      "Our brand kick off had me excited ALL day! I'm just so grateful for your creative expertise and understanding of the brand. I'm so obsessed with both logo directions — how am I supposed to choose!?",
    authorName: "Morgan",
    authorRole: "Owner + Founder",
    company: "Dylann Wolfe",
  },
  {
    _id: "4",
    quote:
      "You ladies have completely outdone yourselves. This new life of the brand is perfect & better than I could ever imagined. So frigging insane. Thank you!",
    authorName: "Judi",
    authorRole: "Owner + Founder",
    company: "Jubilee Interiors",
  },
];

interface Props {
  testimonials?: SanityTestimonial[];
}

export default function Testimonials({ testimonials = FALLBACK }: Props) {
  return (
    <section className="bg-cream px-[52px] py-[120px]">
      <span className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-orange mb-[14px]">
        Client Love
      </span>
      <h2
        className="font-heading font-normal mb-14"
        style={{ fontSize: "clamp(34px, 4.5vw, 60px)" }}
      >
        What they&rsquo;re saying.
      </h2>

      <div className="grid grid-cols-2 gap-[2px]">
        {testimonials.map((t) => (
          <div key={t._id} className="bg-white p-[52px] pb-[48px]">
            <p className="font-serif italic text-[17px] leading-[1.75] text-[#333] mb-8">
              <span
                className="text-orange not-italic"
                style={{ fontSize: 64, lineHeight: 0, verticalAlign: "-26px", marginRight: 4 }}
              >
                &ldquo;
              </span>
              {t.quote}
            </p>
            <p className="text-[12px] font-bold tracking-[0.08em] uppercase">
              {t.authorName}, {t.authorRole}
            </p>
            <p className="text-[12px] text-muted mt-1">{t.company}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
