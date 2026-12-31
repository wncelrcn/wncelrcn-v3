"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Keyboard, Menu, X } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { navLinks, typingPath } from "@/lib/site-routes";

export function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 h-(--header) bg-page after:absolute after:inset-x-0 after:top-full after:h-px after:bg-(--guide)">
      <Container className="h-full">
        <nav className="flex h-full items-center justify-between shadow-[1px_0_0_var(--guide)]">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="flex h-full items-center text-2xl font-semibold tracking-[-0.02em] transition-opacity hover:opacity-70"
          >
            Wince Larcen
          </Link>

          <div className="flex h-full items-center">
            <ul className="mr-3 hidden h-full text-lg md:flex lg:mr-5">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className="flex h-full items-center px-3 decoration-1 underline-offset-4 hover:underline aria-[current=page]:font-medium aria-[current=page]:underline lg:px-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href={typingPath}
              aria-label="Typing game"
              title="Typing game"
              aria-current={pathname === typingPath ? "page" : undefined}
              className="hidden h-full w-cell shrink-0 items-center justify-center shadow-[inset_1px_0_0_var(--guide)] hover:bg-ink hover:text-page aria-[current=page]:bg-ink aria-[current=page]:text-page desk:flex"
            >
              <Keyboard aria-hidden="true" className="size-6" strokeWidth={1.5} />
            </Link>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex h-full w-[calc(var(--cell)*2)] items-center justify-center border-l border-(--guide) md:hidden"
            >
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </nav>
      </Container>

      {open && (
        <div className="absolute inset-x-0 top-full mt-px animate-menu-in border-b border-(--guide) bg-page motion-reduce:animate-none md:hidden">
          <Container>
            <ul className="divide-y divide-(--guide)">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className="flex h-14 items-center text-lg aria-[current=page]:font-medium aria-[current=page]:underline aria-[current=page]:underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </div>
      )}
    </header>
  );
}
