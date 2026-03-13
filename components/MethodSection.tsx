import { SanityMethodStep } from "@/lib/types";

const FALLBACK_STEPS: SanityMethodStep[] = [
  {
    _id: "1",
    number: "01",
    title: "Strategy",
    description:
      "Define the strategic core of your brand: who it's for, what it stands for, and how it shows up in the world. Messaging is established here, creating alignment across leadership, creative, and marketing.",
    linkLabel: "More about us",
    linkHref: "#",
  },
  {
    _id: "2",
    number: "02",
    title: "Identity",
    description:
      "Translate clarity into a visual system that aligns. Defines how your brand looks and feels — creating a recognizable, flexible identity that works across platforms and grows with the brand.",
    linkLabel: "See our work",
    linkHref: "#",
  },
  {
    _id: "3",
    number: "03",
    title: "Web",
    description:
      "Websites are business tools, where messaging, structure, and design work together to guide visitors, tell the story in the right order, and support conversion. Create a digital experience that communicates clearly and works hard for your brand.",
    linkLabel: "Explore all things web",
    linkHref: "#",
  },
  {
    _id: "4",
    number: "04",
    title: "Campaign",
    description:
      "Campaigns built with purpose. Get cohesive visuals that strengthen your brand and support real use cases.",
    linkLabel: "See recent campaigns",
    linkHref: "#",
  },
  {
    _id: "5",
    number: "05",
    title: "Social",
    description:
      "Rollout, consistency, and presence to help you show up with clarity and momentum beyond launch. A confident, aligned brand presence in the market.",
    linkLabel: "Learn more",
    linkHref: "#",
  },
];

interface Props {
  steps?: SanityMethodStep[];
}

export default function MethodSection({ steps = FALLBACK_STEPS }: Props) {
  return (
    <section id="method" className="bg-enc-black text-white px-[52px] py-[120px]">
      <span className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-orange mb-[14px]">
        Our Process
      </span>
      <h2
        className="font-heading font-normal text-white mb-[72px]"
        style={{ fontSize: "clamp(34px, 4.5vw, 60px)" }}
      >
        The ENC Method.
      </h2>

      <div>
        {steps.map((step, i) => (
          <div
            key={step._id}
            className={`grid gap-10 items-start py-[52px] ${
              i < steps.length - 1 ? "border-b border-white/10" : ""
            }`}
            style={{ gridTemplateColumns: "72px 260px 1fr" }}
          >
            <span className="text-[11px] tracking-[0.12em] text-orange pt-2">
              {step.number}
            </span>
            <h3
              className="font-heading font-normal text-white"
              style={{ fontSize: "clamp(30px, 3vw, 44px)" }}
            >
              {step.title}
            </h3>
            <div>
              <p className="text-[15px] leading-[1.75] text-white/60 mb-5">
                {step.description}
              </p>
              <a
                href={step.linkHref}
                className="text-[11px] font-semibold tracking-[0.1em] uppercase text-orange border-b border-orange pb-px transition-opacity hover:opacity-65"
              >
                {step.linkLabel}
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
