import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import { client } from "@/lib/sanity";
import { blogPostBySlugQuery } from "@/lib/queries";
import { SanityBlogPostDetail } from "@/lib/types";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export async function generateStaticParams() {
  const posts: { slug: string }[] = await client.fetch(
    `*[_type == "blogPost" && defined(slug.current)]{ "slug": slug.current }`
  );
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post: SanityBlogPostDetail | null = await client.fetch(blogPostBySlugQuery, { slug });
  if (!post) return {};
  return {
    title: `${post.title} — ENCsider`,
    description: post.category ? `${post.category} — ENC Agency Blog` : "ENC Agency Blog",
  };
}

function formatDate(dateStr: string) {
  try {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

const portableTextComponents = {
  block: {
    normal:     ({ children }: { children?: React.ReactNode }) => <p className="text-[17px] leading-[1.85] text-[#444] mb-6">{children}</p>,
    h2:         ({ children }: { children?: React.ReactNode }) => <h2 className="font-serif text-[30px] font-normal mt-12 mb-5 text-enc-black">{children}</h2>,
    h3:         ({ children }: { children?: React.ReactNode }) => <h3 className="font-serif text-[23px] font-normal mt-10 mb-4 text-enc-black">{children}</h3>,
    h4:         ({ children }: { children?: React.ReactNode }) => <h4 className="text-[13px] font-bold tracking-[0.1em] uppercase mt-8 mb-3 text-enc-black">{children}</h4>,
    blockquote: ({ children }: { children?: React.ReactNode }) => (
      <blockquote className="border-l-[3px] border-orange pl-7 py-1 my-9 font-serif italic text-[20px] text-[#555] leading-[1.7]">
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }: { children?: React.ReactNode }) => <strong className="font-semibold text-enc-black">{children}</strong>,
    em:     ({ children }: { children?: React.ReactNode }) => <em>{children}</em>,
    link:   ({ value, children }: { value?: { href: string }; children?: React.ReactNode }) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-orange border-b border-orange/50 transition-colors hover:border-orange"
      >
        {children}
      </a>
    ),
  },
  list: {
    bullet: ({ children }: { children?: React.ReactNode }) => (
      <ul className="list-disc pl-6 mb-6 space-y-2 text-[17px] leading-[1.75] text-[#444]">{children}</ul>
    ),
    number: ({ children }: { children?: React.ReactNode }) => (
      <ol className="list-decimal pl-6 mb-6 space-y-2 text-[17px] leading-[1.75] text-[#444]">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }: { children?: React.ReactNode }) => <li>{children}</li>,
    number: ({ children }: { children?: React.ReactNode }) => <li>{children}</li>,
  },
};

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post: SanityBlogPostDetail | null = await client.fetch(blogPostBySlugQuery, { slug });

  if (!post) notFound();

  return (
    <>
      <Nav />
      <main>
        {/* Article header */}
        <section className="px-[52px] pt-[160px] pb-[72px] border-b border-border">
          <div className="max-w-[760px]">
            {post.category && (
              <span className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-orange mb-5">
                {post.category}
              </span>
            )}
            <h1
              className="font-serif font-normal leading-[1.1] mb-7"
              style={{ fontSize: "clamp(32px, 4.5vw, 60px)" }}
            >
              {post.title}
            </h1>
            <p className="text-[13px] font-semibold tracking-[0.08em] uppercase text-muted">
              {formatDate(post.date)}
            </p>
          </div>
        </section>

        {/* Article body */}
        <section className="px-[52px] py-[88px]">
          <div className="max-w-[720px]">
            {post.body && post.body.length > 0 ? (
              <PortableText value={post.body} components={portableTextComponents} />
            ) : (
              <p className="text-[17px] text-muted italic">No content yet.</p>
            )}
          </div>
        </section>

        {/* Back link */}
        <div className="px-[52px] pb-[88px]">
          <Link
            href="/blog"
            className="text-[11px] font-semibold tracking-[0.12em] uppercase text-orange border-b border-orange pb-px transition-opacity hover:opacity-65"
          >
            ← Back to ENCsider
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
