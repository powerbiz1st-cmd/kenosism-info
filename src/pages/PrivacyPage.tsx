import { useEffect, useRef, useState } from "react";
import { Languages } from "lucide-react";
import { LegalLayout } from "@/components/site/legal-layout";
import { LANGS, POLICIES, pickLang, type LangCode, type Policy } from "./privacy-content";

/**
 * One URL for every language (Play Console takes a single privacy policy URL per app).
 * All languages are in the prerendered HTML; the one shown follows ?lang= or the browser's language.
 */
export default function PrivacyPage() {
  const [lang, setLang] = useState<LangCode>("ko");
  const active = POLICIES[lang];
  const scrollWhen = useRef<LangCode | null>(null);

  useEffect(() => {
    const picked = pickLang(location.search, navigator.languages ?? [navigator.language]);
    // The anchor (e.g. #soundcoach) moves to the chosen language, so scroll again once it has rendered.
    scrollWhen.current = picked !== "ko" && location.hash.length > 1 ? picked : null;
    setLang(picked);
  }, []);

  useEffect(() => {
    document.documentElement.lang = active.htmlLang;
    document.title = `${active.title} | KENOSISM`;
    if (scrollWhen.current === active.code) {
      scrollWhen.current = null;
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    }
  }, [active]);

  const choose = (code: LangCode) => {
    setLang(code);
    const url = new URL(location.href);
    if (code === "ko") url.searchParams.delete("lang");
    else url.searchParams.set("lang", code);
    history.replaceState(null, "", url);
  };

  return (
    <LegalLayout
      eyebrow="Privacy Policy"
      title={active.title}
      effective={active.effective}
      path="/privacy.html"
      lang={active.htmlLang}
      homeLabel={active.home}
      toolbar={
        <nav aria-label="Language" className="mt-8 flex flex-wrap items-center gap-2">
          <Languages className="mr-1 size-4 text-muted" strokeWidth={1.8} aria-hidden />
          {LANGS.map((code) => (
            <a
              key={code}
              href={code === "ko" ? "?" : `?lang=${code}`}
              lang={POLICIES[code].htmlLang}
              hrefLang={POLICIES[code].htmlLang}
              aria-current={code === lang ? "true" : undefined}
              onClick={(e) => {
                e.preventDefault();
                choose(code);
              }}
              className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                code === lang ? "border-ink bg-ink text-white" : "border-line text-ink-2 hover:border-ink/40"
              }`}
            >
              {POLICIES[code].label}
            </a>
          ))}
        </nav>
      }
    >
      {LANGS.map((code) => (
        <PolicyBody key={code} policy={POLICIES[code]} shown={code === lang} />
      ))}
    </LegalLayout>
  );
}

function PolicyBody({ policy, shown }: { policy: Policy; shown: boolean }) {
  return (
    <div lang={policy.htmlLang} hidden={!shown}>
      {policy.note && <p className="rounded-xl border border-line px-4 py-3 text-sm !text-muted">{policy.note}</p>}
      <p className="text-lg">{policy.intro}</p>
      {policy.sections.map((s) => (
        <section key={s.h}>
          {/* Only the shown language carries the #soundcoach anchor, so links land on the visible heading. */}
          <h2 id={s.soundcoach && shown ? "soundcoach" : undefined}>{s.h}</h2>
          {s.p && <p>{s.p}</p>}
          {s.ul && (
            <ul>
              {s.ul.map((li) => (
                <li key={li}>{li}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
