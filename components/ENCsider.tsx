import Link from "next/link";
import { SanityBlogPost } from "@/lib/types";

const BG_COLORS = [
  "#2b1e3d", "#1e302b", "#302b1e", "#1e2b30",
  "#301e2b", "#2b301e", "#1e1e30", "#301e1e",
];

const FALLBACK_POSTS: SanityBlogPost[] = [
  { _id: "1", title: "The ENC Spring Edit",            date: "March 9, 2026"    },
  { _id: "2", title: "Meet Ellyse",                    date: "February 26, 2026"},
  { _id: "3", title: "Currently: Outside",             date: "March 4, 2026"    },
  { _id: "4", title: "Love Deserves More Than One Day", date: "February 12, 2026"},
  { _id: "5", title: "Meet Jessica",                   date: "February 5, 2026" },
  { _id: "6", title: "Meet Marly",                     date: "January 29, 2026" },
  { _id: "7", title: "Meet Channing",                  date: "January 23, 2026" },
  { _id: "8", title: "Who are Those Girls?",           date: "December 18, 2025"},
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

interface Props {
  posts?: SanityBlogPost[];
}

export default function ENCsider({ posts = FALLBACK_POSTS }: Props) {
  return (
    <section id="encsider" className="bg-enc-black text-white px-[52px] py-[120px]">
      {/* Header */}
      <div className="flex items-end justify-between mb-[52px]">
        <div>
          <span className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-orange mb-[14px]">
            The Blog
          </span>
          <h2
            className="font-serif font-normal text-white"
            style={{ fontSize: "clamp(34px, 4.5vw, 60px)" }}
          >
            ENCsider.
          </h2>
        </div>
        <Link
          href="/blog"
          className="inline-block px-8 py-[14px] text-[11px] font-semibold tracking-[0.12em] uppercase border-[1.5px] border-white/50 text-white transition-colors hover:bg-white hover:text-enc-black hover:border-white"
        >
          View All Posts
        </Link>
      </div>

      {/* Grid */}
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
            <p className="font-serif text-[17px] font-normal text-white leading-snug transition-colors group-hover:text-orange">
              {post.title}
            </p>
          </Link>
        ))}
      </div>

      <div className="text-center mt-16">
        <Link
          href="/blog"
          className="inline-block px-8 py-[14px] text-[11px] font-semibold tracking-[0.12em] uppercase border-[1.5px] border-white/50 text-white transition-colors hover:bg-white hover:text-enc-black hover:border-white"
        >
          See All Posts &nbsp;→
        </Link>
      </div>
    </section>
  );
}
