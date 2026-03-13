"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const links = [
  { href: "/work",    label: "Work"     },
  { href: "#about",   label: "About"    },
  { href: "/method",  label: "Method"   },
  { href: "#services",label: "Services" },
  { href: "/blog",    label: "ENCsider" },
  { href: "#",        label: "Press"    },
  { href: "#contact", label: "Contact"  },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between transition-all duration-300 px-[52px] ${
        scrolled
          ? "bg-cream py-[18px] shadow-[0_1px_0_rgba(0,0,0,0.07)]"
          : "py-7"
      }`}
    >
      <Link href="/" className="font-heading text-[22px] font-extrabold tracking-[0.12em] uppercase">
        ENC
      </Link>
      <ul className="flex gap-9 list-none">
        {links.map(({ href, label }) => (
          <li key={label}>
            <Link
              href={href}
              className="text-[12px] font-medium tracking-[0.08em] uppercase transition-colors hover:text-orange"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
