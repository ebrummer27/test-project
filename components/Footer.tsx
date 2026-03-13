"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

function usePhxClock() {
  const [time, setTime] = useState("");
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    function update() {
      const timeStr = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Phoenix",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }).format(new Date());

      const hour = parseInt(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "America/Phoenix",
          hour: "numeric",
          hour12: false,
        }).format(new Date()),
        10
      );

      setTime(timeStr);
      setGreeting(
        hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening"
      );
    }

    update();
    const id = setInterval(update, 15000);
    return () => clearInterval(id);
  }, []);

  return { time, greeting };
}

export default function Footer() {
  const { time, greeting } = usePhxClock();

  return (
    <footer className="bg-enc-black text-white px-[52px] pt-[88px] pb-12">
      {/* Top row */}
      <div
        className="grid gap-[52px] pb-16 border-b border-white/10"
        style={{ gridTemplateColumns: "1.4fr 1fr 1fr" }}
      >
        {/* Brand */}
        <div>
          <p className="font-heading text-[32px] font-extrabold tracking-[0.12em] uppercase mb-4">ENC</p>
          <p className="text-[14px] leading-[1.75] text-white/45 max-w-[300px]">
            The non-agency agency for brands ready to go deeper, look sharper, and grow smarter.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-orange mb-5">
            Quick Links
          </p>
          <ul className="flex flex-col gap-3 list-none">
            {[
              ["#", "FAQs"],
              ["#", "Careers"],
              ["#", "Branding Quiz"],
              ["#contact", "Contact"],
            ].map(([href, label]) => (
              <li key={label}>
                <Link
                  href={href}
                  className="text-[14px] text-white/55 transition-colors hover:text-white"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact + clock */}
        <div>
          <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-orange mb-5">
            Say Hello
          </p>
          <div className="flex flex-col gap-3 mb-7">
            <a
              href="mailto:info@encagency.com"
              className="text-[14px] text-white/55 transition-colors hover:text-white"
            >
              info@encagency.com
            </a>
            <a href="#" className="text-[14px] text-white/55 transition-colors hover:text-white">
              Instagram
            </a>
            <a href="#" className="text-[14px] text-white/55 transition-colors hover:text-white">
              LinkedIn
            </a>
          </div>

          {time && (
            <div>
              <p className="text-[11px] text-white/35">{greeting}</p>
              <p className="text-[26px] font-light tracking-[0.04em] leading-tight mt-1">{time}</p>
              <p className="text-[11px] tracking-[0.08em] uppercase text-white/35 mt-1">
                in PHX, AZ
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom row */}
      <div className="flex items-center justify-between pt-9">
        <span className="text-[12px] text-white/30">
          &copy; 2026 ENC, All Rights Reserved.
        </span>
        <div className="flex gap-7">
          {["Instagram", "LinkedIn"].map((s) => (
            <a
              key={s}
              href="#"
              className="text-[11px] font-semibold tracking-[0.12em] uppercase text-white/45 transition-colors hover:text-white"
            >
              {s}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
