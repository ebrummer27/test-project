import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import { client } from "@/lib/sanity";
import { workProjectsQuery, workProjectBySlugQuery } from "@/lib/queries";
import { SanityWorkProjectDetail } from "@/lib/types";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export async function generateStaticParams() {
  const projects: { slug: string }[] = await client.fetch(
    `*[_type == "workProject" && defined(slug.current)]{ "slug": slug.current }`
  );
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project: SanityWorkProjectDetail | null = await client.fetch(
    workProjectBySlugQuery,
    { slug }
  );
  if (!project) return {};
  return {
    title: `${project.title} — ENC Agency`,
    description: project.tagline,
  };
}

const portableTextComponents = {
  block: {
    normal:     ({ children }: { children?: React.ReactNode }) => <p className="text-[17px] leading-[1.85] text-[#444] mb-5">{children}</p>,
    h2:         ({ children }: { children?: React.ReactNode }) => <h2 className="font-serif text-[28px] font-normal mt-10 mb-4">{children}</h2>,
    h3:         ({ children }: { children?: React.ReactNode }) => <h3 className="font-serif text-[22px] font-normal mt-8 mb-3">{children}</h3>,
    h4:         ({ children }: { children?: React.ReactNode }) => <h4 className="text-[15px] font-semibold tracking-[0.06em] uppercase mt-6 mb-2">{children}</h4>,
    blockquote: ({ children }: { children?: React.ReactNode }) => (
      <blockquote className="border-l-[3px] border-orange pl-6 py-1 my-7 font-serif italic text-[19px] text-[#555] leading-[1.7]">
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }: { children?: React.ReactNode }) => <strong className="font-semibold">{children}</strong>,
    em:     ({ children }: { children?: React.ReactNode }) => <em>{children}</em>,
    link:   ({ value, children }: { value?: { href: string }; children?: React.ReactNode }) => (
      <a href={value?.href} target="_blank" rel="noopener noreferrer" className="text-orange border-b border-orange/50 transition-colors hover:border-orange">
        {children}
      </a>
    ),
  },
  list: {
    bullet: ({ children }: { children?: React.ReactNode }) => <ul className="list-disc pl-6 mb-5 space-y-2 text-[17px] leading-[1.75] text-[#444]">{children}</ul>,
    number: ({ children }: { children?: React.ReactNode }) => <ol className="list-decimal pl-6 mb-5 space-y-2 text-[17px] leading-[1.75] text-[#444]">{children}</ol>,
  },
  listItem: {
    bullet: ({ children }: { children?: React.ReactNode }) => <li>{children}</li>,
    number: ({ children }: { children?: React.ReactNode }) => <li>{children}</li>,
  },
};

export default async function WorkProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project: SanityWorkProjectDetail | null = await client.fetch(
    workProjectBySlugQuery,
    { slug }
  );

  if (!project) notFound();

  const bgColor  = project.bgColor || "#f4f4f2";
  const isDark   = project.darkText;
  const textColor = isDark ? "text-white" : "text-enc-black";

  return (
    <>
      <Nav />
      <main>
        {/* Hero band */}
        <section
          className="relative flex flex-col justify-end px-[52px] pb-[88px] pt-[160px]"
          style={{ backgroundColor: bgColor, minHeight: "55vh" }}
        >
          <span
            className={`block text-[11px] font-semibold tracking-[0.18em] uppercase mb-5 ${
              isDark ? "text-white/55" : "text-orange"
            }`}
          >
            {project.category}
          </span>
          <h1
            className={`font-serif font-normal leading-[1.0] mb-6 max-w-[900px] ${textColor}`}
            style={{ fontSize: "clamp(42px, 6vw, 88px)" }}
          >
            {project.title}
          </h1>
          {project.tagline && (
            <p
              className={`text-[20px] leading-[1.5] max-w-[560px] ${
                isDark ? "text-white/70" : "text-[#555]"
              }`}
            >
              {project.tagline}
            </p>
          )}
        </section>

        {/* Content */}
        <section className="px-[52px] py-[100px]">
          <div className="grid gap-[80px]" style={{ gridTemplateColumns: "1fr 320px" }}>
            {/* Description */}
            <div>
              {project.description && project.description.length > 0 ? (
                <PortableText
                  value={project.description}
                  components={portableTextComponents}
                />
              ) : (
                <p className="text-[17px] text-muted italic">No description added yet.</p>
              )}
            </div>

            {/* Sidebar */}
            <aside className="border-l border-border pl-[52px]">
              {project.category && (
                <div className="mb-9">
                  <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-orange mb-2">
                    Industry
                  </p>
                  <p className="text-[15px] capitalize">{project.category.replace(/-/g, " ")}</p>
                </div>
              )}

              {project.services && project.services.length > 0 && (
                <div className="mb-9">
                  <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-orange mb-3">
                    Services
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.services.map((svc) => (
                      <span
                        key={svc}
                        className="text-[11px] font-semibold tracking-[0.08em] uppercase px-3 py-1.5 border border-border"
                      >
                        {svc.replace(/-/g, " ")}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </section>

        {/* Back link */}
        <div className="px-[52px] pb-[80px]">
          <Link
            href="/work"
            className="text-[11px] font-semibold tracking-[0.12em] uppercase text-orange border-b border-orange pb-px transition-opacity hover:opacity-65"
          >
            ← Back to Work
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
