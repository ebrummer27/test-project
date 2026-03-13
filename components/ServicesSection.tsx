import { SanityService } from "@/lib/types";

const FALLBACK_SERVICES: SanityService[] = [
  { _id: "1", order: 1, name: "Brand Messaging" },
  { _id: "2", order: 2, name: "Branding" },
  { _id: "3", order: 3, name: "Web Design" },
  { _id: "4", order: 4, name: "Campaigns" },
  { _id: "5", order: 5, name: "Social Media Marketing" },
  { _id: "6", order: 6, name: "Print & Packaging" },
  { _id: "7", order: 7, name: "Marketing Collateral" },
  { _id: "8", order: 8, name: "Naming" },
  { _id: "9", order: 9, name: "Retail Design" },
];

interface Props {
  services?: SanityService[];
}

export default function ServicesSection({ services = FALLBACK_SERVICES }: Props) {
  return (
    <section id="services" className="px-[52px] py-[120px]">
      <div className="flex justify-between items-end mb-14">
        <div>
          <span className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-orange mb-[14px]">
            What We Do
          </span>
          <h2
            className="font-heading font-normal"
            style={{ fontSize: "clamp(34px, 4.5vw, 60px)" }}
          >
            Full-service branding.
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-[2px]">
        {services.map((svc) => (
          <div
            key={svc._id}
            className="bg-white border border-border p-10 transition-colors hover:bg-cream"
          >
            <span className="block text-[10px] text-orange tracking-[0.12em] mb-3">
              {String(svc.order).padStart(2, "0")}
            </span>
            <h3 className="font-heading text-[20px] font-normal">{svc.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
