import { KenosismLogo } from "@/components/brand/kenosism-logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <a href="/" className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-ink">
          <KenosismLogo className="size-6" />
          Kenosism
        </a>
        <span>© 2026 Kenosism. All rights reserved.</span>
        <nav className="flex gap-6">
          <a href="/privacy.html" className="transition-colors hover:text-ink">개인정보처리방침</a>
          <a href="/terms.html" className="transition-colors hover:text-ink">이용약관</a>
        </nav>
      </div>
    </footer>
  );
}
