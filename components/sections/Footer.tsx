import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Snap } from "@/components/layout/Snap";
import { Ruler } from "@/components/layout/MatGuides";
import { BackToTop } from "@/components/sections/footer/BackToTop";
import { Signature } from "@/components/sections/footer/Signature";
import { contactEmail, socials } from "@/lib/contact";

export function Footer() {
  return (
    <footer className="shadow-[inset_0_1px_0_var(--guide)]">
      <Snap>
        <Container className="grid gap-y-cell py-cell md:min-h-[calc(var(--cell)*5)] md:grid-cols-[1fr_minmax(calc(var(--cell)*3),max-content)]">
          <div>
            <h2 className="text-title font-medium">Thanks for stopping by!</h2>
            <p className="mt-tick text-lead text-muted-ink">For work, collabs, and everything else:</p>
            <a
              href={`mailto:${contactEmail}`}
              className="inline-block border-b-2 border-current text-[clamp(20px,calc(var(--cell)*0.5143),36px)] leading-[1.3] font-medium tracking-[-0.01em] transition-colors hover:text-muted-ink dark:hover:text-spark"
            >
              {contactEmail}
            </a>
          </div>

          <ul className="grid grid-cols-2 content-start md:grid-cols-1">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-11 w-fit items-center gap-2.5 text-lead font-medium underline-offset-4 md:h-10"
                >
                  <Image
                    src={social.icon}
                    alt=""
                    width={24}
                    height={24}
                    className="size-5 object-contain dark:invert"
                  />
                  <span className="group-hover:underline">{social.label}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 opacity-60 transition-[translate,opacity] duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 motion-reduce:transition-none"
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </Snap>

      <Signature />

      <Container className="flex h-[round(up,44px,var(--cell))] items-center justify-between gap-tick text-lead text-muted-ink">
        <p>© 2026 Wince Larcen Rivano</p>
        <BackToTop />
      </Container>
      <Ruler side="bottom" />
    </footer>
  );
}
