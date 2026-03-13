import Link from "next/link";
import { SanityWorkProject } from "@/lib/types";

const FALLBACK_PROJECTS: SanityWorkProject[] = [
  { _id: "1", title: "Amara",         category: "Food & Beverage", tagline: "sip. share. stay awhile.",                      bgColor: "#ede6d9", darkText: false },
  { _id: "2", title: "Estelle",       category: "Food & Beverage", tagline: "Estelle doesn't do arrivals. Only entrances.",  bgColor: "#191926", darkText: true  },
  { _id: "3", title: "Dylann Wolfe",  category: "Fashion",         tagline: "Born of the sea. Bound to Protect It.",         bgColor: "#c3d4e5", darkText: false },
  { _id: "4", title: "Sophia's",      category: "Food & Beverage", tagline: "The Daily Done Different",                      bgColor: "#f2ead8", darkText: false },
  { _id: "5", title: "Two of a Kind", category: "Beauty",          tagline: "Kind Brow Club",                                bgColor: "#e5d4de", darkText: false },
  { _id: "6", title: "Known Goods",   category: "Interior Design", tagline: "From the Floor Up: This Isn't Just a Rug Line", bgColor: "#d6e7d9", darkText: false },
  { _id: "7", title: "Action Wine",   category: "Food & Beverage", tagline: "No Guts, No Glory",                             bgColor: "#181818", darkText: true  },
  { _id: "8", title: "Melt",          category: "Beauty",          tagline: "Welcome to the Magic",                          bgColor: "#f5e9d4", darkText: false },
];

interface Props {
  projects?: SanityWorkProject[];
}

export default function WorkGrid({ projects = FALLBACK_PROJECTS }: Props) {
  return (
    <section id="work" className="px-[52px] pb-[100px] pt-20">
      {/* Header */}
      <div className="flex justify-between items-end mb-11">
        <div>
          <span className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-orange mb-[14px]">
            Featured Work
          </span>
          <h2
            className="font-heading font-normal"
            style={{ fontSize: "clamp(34px, 4.5vw, 60px)" }}
          >
            Brands with soul.
          </h2>
        </div>
        <Link
          href="/work"
          className="inline-block px-8 py-[14px] text-[11px] font-semibold tracking-[0.12em] uppercase border-[1.5px] border-enc-black transition-colors hover:bg-enc-black hover:text-white"
        >
          View All Work
        </Link>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-[3px]">
        {projects.map((project, i) => (
          <Link
            key={project._id}
            href={project.slug ? `/work/${project.slug}` : "#"}
            className={`relative overflow-hidden cursor-pointer group ${
              i === 0 ? "col-span-2" : ""
            }`}
            style={{
              backgroundColor: project.bgColor || "#f4f4f2",
              aspectRatio: i === 0 ? "21/8" : "4/3",
            }}
          >
            {/* Placeholder text */}
            <div
              className="absolute inset-0 flex items-center justify-center font-serif italic transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              style={{
                fontSize: "clamp(28px, 4vw, 60px)",
                color: project.darkText
                  ? "rgba(255,255,255,0.18)"
                  : "rgba(0,0,0,0.18)",
              }}
            >
              {project.title}
            </div>

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-9">
              <div>
                <span className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-white/65 mb-1.5">
                  {project.category}
                </span>
                <p className="font-serif text-[22px] font-normal text-white leading-snug">
                  {project.tagline}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
