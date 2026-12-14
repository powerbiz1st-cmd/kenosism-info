import { useEffect, useState } from "react";
import { KenosismLogo } from "@/components/brand/kenosism-logo";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "소개", href: "/#about" },
  { label: "서비스", href: "/#services" },
  { label: "개인정보처리방침", href: "/privacy.html" },
];

export function SiteHeader({ current }: { current?: string }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={cn("sticky top-0 z-20 border-b bg-paper/80 backdrop-blur-lg transition-colors", scrolled ? "border-line" : "border-transparent")}>
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6 sm:px-8">
        <a href="/" className="flex items-center gap-3 text-[15px] font-bold tracking-[0.08em]">
          <KenosismLogo className="size-7" />
          KENOSISM
        </a>
        <nav className="flex items-center gap-1 text-sm font-medium">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              aria-current={current === n.href ? "page" : undefined}
              className="hidden rounded-full px-3.5 py-2 text-muted transition-colors hover:bg-ink/5 hover:text-ink aria-[current=page]:bg-ink/5 aria-[current=page]:text-ink sm:block"
            >
              {n.label}
            </a>
          ))}
          <a href="/#contact" className="ml-1.5 rounded-full bg-ink px-4 py-2 text-paper transition-colors hover:bg-accent">문의</a>
        </nav>
      </div>
    </header>
  );
}
