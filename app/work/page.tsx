import Link from "next/link";
import { client } from "@/lib/sanity";
import { workProjectsQuery } from "@/lib/queries";
import { SanityWorkProject } from "@/lib/types";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Our Work — ENC Agency",
  description: "61 brands built with strategy, soul, and stunning creative.",
};

export default async function WorkPage() {
  const projects: SanityWorkProject[] = await client.fetch(workProjectsQuery);

  return (
    <>
      <Nav />
      <main>
        {/* Page header */}
        <section className="pt-[160px] pb-[72px] px-[52px] border-b border-border">
          <span className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-orange mb-[14px]">
            Our Work
          </span>
          <h1
            className="font-serif font-normal"
            style={{ fontSize: "clamp(40px, 5.5vw, 80px)" }}
          >
            Brands with soul.
          </h1>
          <p className="text-[17px] text-muted mt-5 leading-[1.6]">
            {projects.length} projects and counting.
          </p>
        </section>

        {/* Grid */}
        <section className="px-[52px] py-[72px]">
          <div className="grid grid-cols-3 gap-[3px]">
            {projects.map((project) => (
              <Link
                key={project._id}
                href={project.slug ? `/work/${project.slug}` : "#"}
                className="relative overflow-hidden group aspect-square"
                style={{ backgroundColor: project.bgColor || "#f4f4f2" }}
              >
                {/* Title watermark */}
                <div
                  className="absolute inset-0 flex items-center justify-center font-serif italic px-8 text-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  style={{
                    fontSize: "clamp(22px, 2.8vw, 42px)",
                    color: project.darkText
                      ? "rgba(255,255,255,0.18)"
                      : "rgba(0,0,0,0.18)",
                  }}
                >
                  {project.title}
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                  <div>
                    <span className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-white/60 mb-1.5">
                      {project.category}
                    </span>
                    <p className="font-serif text-[19px] font-normal text-white leading-snug">
                      {project.tagline || project.title}
                    </p>
                    <span className="inline-block mt-4 text-[10px] font-semibold tracking-[0.12em] uppercase text-orange border-b border-orange pb-px">
                      View Project →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
