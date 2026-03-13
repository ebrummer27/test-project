import Link from "next/link";
import { client } from "@/lib/sanity";
import { allBlogPostsQuery } from "@/lib/queries";
import { SanityBlogPost } from "@/lib/types";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata = {
  title: "ENCsider — ENC Agency Blog",
  description: "Brand strategy, design insights, and agency life from the ENC team.",
};

const BG_COLORS = [
  "#2b1e3d", "#1e302b", "#302b1e", "#1e2b30",
  "#301e2b", "#2b301e", "#1e1e30", "#301e1e",
];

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

export default async function BlogPage() {
  const posts: SanityBlogPost[] = await client.fetch(allBlogPostsQuery);

  return (
    <>
      <Nav />
      <main className="bg-enc-black min-h-screen">
        {/* Page header */}
        <section className="px-[52px] pt-[160px] pb-[72px] border-b border-white/10">
          <span className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-orange mb-[14px]">
            The Blog
          </span>
          <div className="flex items-end justify-between">
            <h1
              className="font-serif font-normal text-white"
              style={{ fontSize: "clamp(40px, 5.5vw, 80px)" }}
            >
              ENCsider.
            </h1>
            <p className="text-[14px] text-white/40 pb-2">{posts.length} posts</p>
          </div>
        </section>

        {/* Grid */}
        <section className="px-[52px] py-[72px]">
          <div className="grid grid-cols-4 gap-7">
            {posts.map((post, i) => (
              <Link
                key={post._id}
                href={post.slug ? `/blog/${post.slug}` : "#"}
                className="cursor-pointer group"
              >
                <div
                  className="aspect-[3/2] mb-[18px]"
                  style={{ backgroundColor: BG_COLORS[i % BG_COLORS.length] }}
                />
                <p className="text-[10px] font-semibold tracking-[0.14em] uppercase text-white/38 mb-2">
                  {formatDate(post.date)}
                </p>
                {post.category && (
                  <p className="text-[10px] font-semibold tracking-[0.1em] uppercase text-orange mb-1.5">
                    {post.category}
                  </p>
                )}
                <p className="font-serif text-[17px] font-normal text-white leading-snug transition-colors group-hover:text-orange">
                  {post.title}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
