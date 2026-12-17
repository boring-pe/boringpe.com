"use client";

import { useEffect, useState } from "react";

const PARTS = [
  { id: "terms", label: "Terms" },
  { id: "privacy", label: "Privacy" },
  { id: "dpdp", label: "DPDP Act" },
];

/** Stays under the site menu and marks the section in view. */
export function LegalNav() {
  const [current, setCurrent] = useState("terms");

  useEffect(() => {
    const nodes = PARTS.map((part) => document.getElementById(part.id)).filter((node): node is HTMLElement => node !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setCurrent(visible.target.id);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0.1, 0.4] },
    );
    for (const node of nodes) observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="On this page" className="sticky top-16 z-40 -mx-6 mt-8 border-y border-slate-800 bg-slate-950/95 px-6 backdrop-blur lg:top-20">
      <ul className="flex gap-1 overflow-x-auto py-2">
        {PARTS.map((part) => {
          const on = current === part.id;
          return (
            <li key={part.id} className="shrink-0">
              <a
                href={`#${part.id}`}
                aria-current={on ? "true" : undefined}
                className={`block rounded-md px-3 py-2 text-sm font-medium ${on ? "bg-slate-800 text-white" : "text-slate-400 hover:text-white"}`}
              >
                {part.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
