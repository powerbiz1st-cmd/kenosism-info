import type { ReactNode } from "react";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

type Props = { eyebrow: string; title: string; effective: string; path: string; children: ReactNode };

export function LegalLayout({ eyebrow, title, effective, path, children }: Props) {
  return (
    <>
      <SiteHeader current={path} />
      <main>
        <div className="border-b border-line">
          <div className="mx-auto max-w-3xl px-6 pb-14 pt-20 sm:px-8 sm:pt-24">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">{eyebrow}</span>
            <h1 className="mt-5 font-semibold tracking-tight text-4xl sm:text-5xl">{title}</h1>
            <p className="mt-5 inline-flex rounded-full border border-line px-3.5 py-1.5 text-sm text-muted">{effective}</p>
          </div>
        </div>
        <article
          className="mx-auto max-w-3xl px-6 pb-28 pt-12 sm:px-8
            [&_a]:border-b [&_a]:border-accent/30 [&_a]:text-accent hover:[&_a]:border-accent
            [&_h2]:mt-12 [&_h2]:scroll-mt-24 [&_h2]:border-t [&_h2]:border-line [&_h2]:pt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight
            [&_li]:relative [&_li]:pl-5 [&_li]:before:absolute [&_li]:before:left-1 [&_li]:before:top-[0.72em] [&_li]:before:size-1.5 [&_li]:before:rounded-full [&_li]:before:border-[1.5px] [&_li]:before:border-accent
            [&_p,&_li]:mt-3 [&_p,&_li]:leading-relaxed [&_p,&_li]:text-ink-2"
        >
          {children}
          <a href="/" className="!mt-16 !inline-flex !border-0 font-semibold !text-ink hover:!text-accent">← 홈으로</a>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
