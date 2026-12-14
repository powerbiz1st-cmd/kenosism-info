import { ArrowDown, ArrowRight, Globe, Mail, ShieldCheck, Smartphone, MonitorSmartphone } from "lucide-react";
import { OrbitHero, type OrbitPanel } from "@/components/ui/orbit-cards-hero";
import { KenosismLogo, logoSvgString } from "@/components/brand/kenosism-logo";
import { SiteFooter } from "@/components/site/site-footer";
import { SoundCoachSection } from "@/components/site/soundcoach-section";
import { useReveal } from "@/hooks/use-reveal";

const MAIL = "kenosism.official@gmail.com";

// Ring of cards around the mark: [angle, arc, y, height, content]
const PANELS: OrbitPanel[] = [
  [-18.1, 33.5, -34.3, 84.2, { tone: "g", title: "Listen", caption: "고객의 목소리부터" }],
  [-4.9, 29.2, 102, 74.5, { tone: "p", title: "Android", caption: "직접 기획·개발" }],
  [47.3, 38.9, 43.6, 74.1, { tone: "o", title: "Web", caption: "누구나 쉽게 쓰는 도구" }],
  [-41.5, 29.6, 86.4, 89.7, { img: "/projects/soundcoach/icon.webp", alt: "SoundCoach" }], [44.3, 29, 157.6, 75.6, "accent"],
  [-103.8, 24, -30, 92, { tone: "b", title: "iOS", caption: "모바일 앱 운영" }], [112.6, 20.8, -22, 90, "drk"], [-105.2, 21, 90.9, 73, "accent"],
  [-127.3, 16, 72.5, 78, "glass"], [115.5, 25, 120, 70, { tone: "k", title: "Privacy", caption: "꼭 필요한 정보만" }], [150, 22, -30, 92, { tone: "t", title: "Fill", caption: "고객의 관점으로" }],
  [178, 26, 70, 84, "ink"], [-150, 24, -25, 100, { img: "/projects/soundcoach/icon.webp", alt: "SoundCoach" }], [-175, 18, 150, 50, "glass"],
];

const TILE_MARK = logoSvgString("#f4f2ec");

function Emblem() {
  return (
    <div className="relative size-full">
      <div className="animate-breathe absolute inset-[6%] rounded-full bg-[radial-gradient(closest-side,rgba(53,80,214,.16),rgba(53,80,214,0))]" />
      <div className="absolute inset-[16%] rounded-full bg-white/70 shadow-[0_40px_80px_-40px_rgba(40,35,25,.45),inset_0_0_0_1px_rgba(255,255,255,.9)] backdrop-blur-sm" />
      <KenosismLogo className="animate-slow-spin absolute inset-[22%] text-ink drop-shadow-[0_12px_18px_rgba(0,0,0,.18)]" />
    </div>
  );
}

const SERVICES = [
  { icon: Smartphone, title: "모바일 앱", text: "Android · iOS 앱을 직접 기획하고 개발·운영합니다." },
  { icon: Globe, title: "웹 서비스", text: "누구나 쉽게 쓸 수 있는 웹 기반 도구를 제공합니다." },
  { icon: ShieldCheck, title: "사용자 보호", text: "필요한 최소한의 정보만 다루며 개인정보를 안전하게 관리합니다." },
];

const PRINCIPLES = [
  { n: "01", title: "비움", text: "정답을 안다고 여기지 않고, 만드는 사람의 익숙한 생각부터 내려놓습니다." },
  { n: "02", title: "경청", text: "고객이 실제로 겪는 상황과 불편을 직접 보고 듣습니다." },
  { n: "03", title: "채움", text: "비운 자리를 고객에게 필요한 것으로 채우고, 써 보며 계속 다듬습니다." },
];

function Eyebrow({ children, className = "" }: { children: string; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-muted before:h-px before:w-6 before:bg-current ${className}`}>
      {children}
    </span>
  );
}

export default function HomePage() {
  useReveal();
  return (
    <>
      <OrbitHero
        brand="KENOSISM"
        logo={<KenosismLogo />}
        center={<Emblem />}
        tileMarkSvg={TILE_MARK}
        nav={[
          { label: "소개", href: "#about" },
          { label: "서비스", href: "#services" },
          { label: "프로젝트", href: "#projects" },
          { label: "원칙", href: "#principles" },
          { label: "개인정보처리방침", href: "/privacy.html" },
        ]}
        navCta={{ label: "문의하기", href: "#contact" }}
        titleLine1="Empty our view,"
        titleLine2="fill it with yours."
        subtitle={"KENOSISM은 만드는 사람의 고집을 비우고, 고객의 관점으로 필요한 것을 채워\n모바일 앱과 웹 서비스를 만드는 소프트웨어 스튜디오입니다."}
        primaryCta={{ label: "문의하기", href: "#contact" }}
        secondaryCta={{ label: "회사 소개", href: "#about", icon: <ArrowDown strokeWidth={2.4} /> }}
        leftCard={{ title: "Empty first,\nthen fill.", text: "We set aside our answers\nand listen to yours." }}
        rightCard={{
          title: "Android, iOS\nand the Web.",
          text: "Planned, built and\nrun in-house.",
          icons: [<Smartphone key="m" />, <MonitorSmartphone key="d" />, <Globe key="w" />],
        }}
        badgeText="EMPTY TO FILL • KENOSISM —"
        leftNote={<><em>κένωσις</em><br />kenosis + ism</>}
        rightNote={"Empty first.\nFill with care."}
        panels={PANELS}
      />

      <main>
        {/* About */}
        <section id="about" className="border-t border-line py-20 sm:py-28 lg:py-36">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
            <div className="reveal">
              <div lang="el" className="font-greek text-[clamp(64px,9vw,128px)] leading-[0.95] tracking-tight">κένωσις</div>
              <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xl text-muted">
                <span className="font-semibold text-ink">kenosis</span><span>+</span><span className="font-semibold text-ink">ism</span>
                <span>=</span><span className="font-bold tracking-[0.06em] text-ink">KENOSISM</span>
              </div>
              <div className="mt-2 text-[15px] text-muted">비움을 뜻하는 그리스어에 '주의·방식'을 뜻하는 -ism을 더한 이름</div>
            </div>
            <div className="reveal">
              <Eyebrow>About</Eyebrow>
              <h2 className="mt-5 text-3xl font-bold leading-snug tracking-tight sm:text-4xl">비워야,<br />고객이 보입니다.</h2>
              <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted">'KENOSISM'은 '비움'을 뜻하는 그리스어 kenosis(κένωσις)에 -ism을 더해 만든 이름입니다. 만드는 사람의 익숙한 생각과 고집을 먼저 비우고, 그 자리를 고객의 관점으로 채워 정말 쓰고 싶은 제품을 만듭니다.</p>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="border-t border-line py-20 sm:py-28 lg:py-36">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <div className="reveal grid gap-4 lg:grid-cols-[280px_1fr] lg:gap-12">
              <Eyebrow>What we do</Eyebrow>
              <div>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">우리가 하는 일</h2>
                <p className="mt-4 max-w-xl text-[17px] text-muted">기획부터 개발, 운영까지 직접 책임지며 오래 쓸 수 있는 도구를 만듭니다.</p>
              </div>
            </div>
            <div className="mt-10 grid gap-3 md:mt-16 md:grid-cols-3 md:gap-4">
              {SERVICES.map(({ icon: Icon, title, text }, i) => (
                <article key={title} className="reveal group relative flex items-start gap-4 rounded-3xl border border-line bg-white p-5 transition md:block md:p-8 duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(18,19,22,.3)]">
                  <span className="absolute right-5 top-5 text-xs md:right-7 md:top-6 md:text-sm font-semibold tabular-nums text-muted/60">0{i + 1}</span>
                  <div className="grid size-11 shrink-0 place-items-center rounded-2xl md:size-12 bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                    <Icon className="size-5.5" strokeWidth={1.7} />
                  </div>
                  <div>
                    <h3 className="mt-0.5 text-lg font-semibold tracking-tight md:mt-14">{title}</h3>
                    <p className="mt-1 pr-4 text-[15px] leading-relaxed text-muted md:mt-2 md:pr-0">{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <SoundCoachSection />

        {/* Principles */}
        <section id="principles" className="border-t border-line py-20 sm:py-28 lg:py-36">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <div className="reveal grid gap-4 lg:grid-cols-[280px_1fr] lg:gap-12">
              <Eyebrow>Principles</Eyebrow>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">비우고, 듣고, 채웁니다.</h2>
            </div>
            <ul className="mt-10 border-t border-ink/15 md:mt-14">
              {PRINCIPLES.map((p) => (
                <li key={p.title} className="reveal grid gap-2 border-b border-ink/15 py-6 md:py-8 lg:grid-cols-[280px_1fr] lg:items-baseline lg:gap-12">
                  <h3 className="flex items-baseline gap-4 text-xl font-semibold tracking-tight">
                    <span className="text-sm font-semibold tabular-nums text-accent">{p.n}</span>{p.title}
                  </h3>
                  <p className="text-[15.5px] leading-relaxed text-muted md:text-[16.5px]">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-line py-20 sm:py-28 lg:py-36">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <div className="reveal relative grid gap-12 overflow-hidden rounded-[28px] bg-ink px-6 py-12 text-[#e9e8e3] sm:px-16 sm:py-18 lg:grid-cols-[1.1fr_1fr]">
              <KenosismLogo className="animate-slow-spin pointer-events-none absolute -bottom-40 -right-32 size-[460px] text-white/[0.05]" />
              <div className="relative">
                <Eyebrow className="text-white/50">Contact</Eyebrow>
                <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
                  함께 이야기<br />나눠요<span className="text-[#9fb0ff]">.</span>
                </h2>
                <p className="mt-5 max-w-sm text-[16.5px] text-white/55">서비스 이용, 제휴, 개인정보 관련 문의 모두 이메일로 받고 있습니다.</p>
                <a href={`mailto:${MAIL}`} className="group mt-9 inline-flex h-13 items-center gap-2.5 rounded-full bg-white px-6 font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-[#9fb0ff]">
                  <Mail className="size-4" /> 이메일 보내기 <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
              <dl className="relative self-end text-[15.5px] [&>div]:flex [&>div]:flex-col [&>div]:gap-1 [&>div]:border-b [&>div]:border-white/12 [&>div]:py-4 sm:[&>div]:flex-row sm:[&>div]:gap-0 sm:[&>div]:py-4.5 [&_dt]:text-[13px] [&_dt]:text-white/45 sm:[&_dt]:w-[88px] sm:[&_dt]:shrink-0 sm:[&_dt]:text-[15.5px]">
                <div><dt>상호</dt><dd className="text-white">KENOSISM (케노시즘)</dd></div>
                <div><dt>웹사이트</dt><dd className="text-white">https://kenosism.com</dd></div>
                <div><dt>이메일</dt>
                <dd><a href={`mailto:${MAIL}`} className="border-b border-white/35 text-white transition-colors hover:border-[#9fb0ff] hover:text-[#9fb0ff]">{MAIL}</a></dd></div>
              </dl>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
