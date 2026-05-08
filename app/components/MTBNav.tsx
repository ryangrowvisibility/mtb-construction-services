"use client";
import { useState } from "react";

export default function MTBNav() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "Reviews", href: "#reviews" },
    { label: "About", href: "#about" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{ background: "var(--newsprint)", borderBottom: "2px solid var(--ink)" }}
    >
      <nav className="mx-auto max-w-7xl px-6">
        <div className="flex h-14 items-center justify-between">
          <a
            href="#"
            className="text-sm font-bold uppercase tracking-[0.15em]"
            style={{ color: "var(--ink)", fontFamily: "var(--font-familjen)" }}
          >
            MTB Construction
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-xs font-medium uppercase tracking-widest transition-colors duration-200"
                style={{ color: "var(--ink-muted)" }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = "var(--red)")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = "var(--ink-muted)")
                }
              >
                {l.label}
              </a>
            ))}
          </div>

          <a
            href="tel:6477018578"
            className="hidden md:block px-5 py-2 text-xs font-bold uppercase tracking-widest text-white transition-all duration-200"
            style={{ background: "var(--red)" }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.background = "var(--red-light)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.background = "var(--red)")
            }
          >
            647-701-8578
          </a>

          <button
            className="md:hidden p-2 flex flex-col gap-1"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="block h-0.5 w-5 transition-all duration-200"
                style={{ background: "var(--ink)" }}
              />
            ))}
          </button>
        </div>

        {open && (
          <div
            className="pb-4 md:hidden"
            style={{ borderTop: "1px solid var(--border-mid)" }}
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="block py-3 text-sm uppercase tracking-widest border-b"
                style={{
                  color: "var(--ink)",
                  borderColor: "var(--border-mid)",
                  fontFamily: "var(--font-familjen)",
                }}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <a
              href="tel:6477018578"
              className="mt-4 block w-full py-3 text-center text-sm font-bold uppercase tracking-widest text-white"
              style={{ background: "var(--red)" }}
            >
              647-701-8578
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
