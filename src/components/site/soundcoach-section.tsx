import { Activity, ArrowRight, Gauge, Languages, MicOff, Music2, SlidersHorizontal, VolumeX, WifiOff } from "lucide-react";

const IMG = "/projects/soundcoach";

// Store images come from the SoundCoach repo: `node tools/store-images.js` → out/store/ko/01–06.png (1080×1920),
// resized to 720 px webp here.
const HERO_SHOTS = [
  { n: "01", alt: "사운드체크: 단계별로 따라 하면 좋은 소리 완성" },
  { n: "02", alt: "모니터링: 소리 크기·하울링을 대신 지켜봐요" },
  { n: "03", alt: "튜너: 기준음을 맞추고 바로 조율" },
];
const MORE_SHOTS = [
  { n: "04", alt: "하울링: 공연 전에 하울링 날 자리를 미리 찾아요" },
  { n: "05", alt: "세팅 저장: 오늘 세팅 그대로, 다음 공연은 빠르게 확인" },
  { n: "06", alt: "음향을 몰라도: 폰 하나면 충분해요. 소리를 내지 않고 녹음하지 않아요" },
];

const FEATURES = [
  { icon: SlidersHorizontal, title: "사운드체크", when: "공연 전", text: "하울링 미리 잡기부터 마이크·악기 볼륨, 합주 확인까지 6단계로 하나씩 안내합니다. 마친 세팅은 저장되어 다음 공연은 '지난 세팅으로 확인하기'로 빠르게 끝납니다." },
  { icon: Activity, title: "모니터링", when: "공연 중", text: "크기·주파수·음정을 한 화면에서 지켜보다가, 너무 크거나 하울링이 나면 어느 마이크의 무엇을 줄일지 진동으로 알려줍니다. 화면을 꺼도 계속 듣습니다." },
  { icon: Music2, title: "튜너", when: "연습할 때", text: "피아노 '라'로 기준음을 잡고 모든 악기를 크로매틱으로 튜닝합니다." },
];

const PROMISES = [
  { icon: VolumeX, text: "소리를 내지 않아요" },
  { icon: MicOff, text: "녹음하지 않아요" },
  { icon: WifiOff, text: "인터넷을 쓰지 않아요" },
  { icon: Gauge, text: "믹서를 조작하지 않아요" },
];

// Same list as the app's language setting (locales_config.xml).
const APP_LANGS = [
  { label: "한국어", lang: "ko" },
  { label: "English", lang: "en" },
  { label: "Español", lang: "es" },
  { label: "Português (Brasil)", lang: "pt-BR" },
  { label: "Bahasa Indonesia", lang: "id" },
  { label: "日本語", lang: "ja" },
];

function Shot({ n, alt, className = "" }: { n: string; alt: string; className?: string }) {
  return (
    <img
      src={`${IMG}/store-${n}.webp`}
      alt={alt}
      loading="lazy"
      width={720}
      height={1280}
      className={`block h-auto rounded-[18px] shadow-[0_40px_80px_-30px_rgba(0,0,0,.9)] ring-1 ring-white/10 md:rounded-[22px] ${className}`}
    />
  );
}

export function SoundCoachSection() {
  return (
    <section id="projects" className="relative overflow-hidden bg-[#0a0a0c] py-20 text-white sm:py-28 lg:py-36">
      {/* soft light wave behind, echoing the app's home */}
      <div className="pointer-events-none absolute -left-1/4 top-[-10%] h-[70%] w-[150%] rounded-[50%] border-t-[10px] border-white/[0.06] blur-[6px]" />
      <div className="pointer-events-none absolute right-[-10%] top-[20%] size-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(61,220,151,.14),transparent)]" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <span className="reveal inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white/50 before:h-px before:w-6 before:bg-current">
          Project
        </span>

        <div className="mt-8 grid gap-12 md:mt-10 lg:grid-cols-[1.05fr_1fr] lg:gap-x-10 lg:gap-y-0">
          <div className="reveal">
            <div className="flex items-center gap-4">
              <img src={`${IMG}/icon.webp`} alt="SoundCoach 로고" width={64} height={64} className="size-14 rounded-[16px] ring-1 ring-white/10 md:size-16 md:rounded-[18px]" />
              <div>
                <h2 className="text-[22px] font-bold tracking-[0.18em] md:text-[26px]">SOUNDCOACH</h2>
                <p className="mt-1 text-sm text-white/55">Android 앱 · 6개 언어 · 출시 준비 중</p>
              </div>
            </div>

            <h3 className="mt-8 text-[34px] font-bold leading-tight tracking-tight sm:text-5xl md:mt-10">
              폰 하나로 하는<br />
              <span className="text-[#3ddc97]">사운드체크.</span>
            </h3>
            <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-white/70 md:mt-6 md:text-[17px]">
              교회·학교·동아리 행사, 작은 공연장처럼 갑자기 음향을 맡게 된 분을 위해 만들었습니다. 폰 마이크로 소리를 듣고
              <strong className="font-semibold text-white"> "어느 노브를 얼마나 돌릴지"</strong>를 한 화면에 한 문장으로 알려줍니다.
            </p>
          </div>

          <div className="reveal relative -mx-2 flex items-end justify-center pb-6 sm:mx-auto sm:w-full sm:max-w-[560px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center lg:pb-0">
            <Shot {...HERO_SHOTS[0]} className="relative z-0 w-[33%] -rotate-[5deg] translate-x-[14%] translate-y-[8%] opacity-90" />
            <Shot {...HERO_SHOTS[1]} className="relative z-10 w-[40%]" />
            <Shot {...HERO_SHOTS[2]} className="relative z-0 w-[33%] rotate-[5deg] -translate-x-[14%] translate-y-[8%] opacity-90" />
          </div>

          <div className="reveal lg:col-start-1">
            <ul className="space-y-3 lg:mt-10">
              {FEATURES.map(({ icon: Icon, title, when, text }) => (
                <li key={title} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 md:p-5">
                  <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#3ddc97]/15 text-[#3ddc97]">
                    <Icon className="size-5" strokeWidth={1.8} />
                  </div>
                  <div>
                    <div className="flex items-baseline gap-2">
                      <h4 className="text-[17px] font-semibold">{title}</h4>
                      <span className="text-xs text-white/45">{when}</span>
                    </div>
                    <p className="mt-1 text-[15px] leading-relaxed text-white/65">{text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-2">
              {PROMISES.map(({ icon: Icon, text }) => (
                <span key={text} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-2 text-sm text-white/80">
                  <Icon className="size-4 text-[#3ddc97]" strokeWidth={1.8} /> {text}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* More store images: swipe on phones, a row of three on larger screens */}
        <div className="reveal -mx-6 mt-16 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] sm:mx-auto sm:grid sm:max-w-3xl sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 md:mt-24">
          {MORE_SHOTS.map((s) => (
            <Shot key={s.n} {...s} className="w-[68%] shrink-0 snap-center sm:w-full" />
          ))}
        </div>

        <div className="reveal mt-10 flex flex-col gap-5 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-white/60">
            <span className="inline-flex items-center gap-2 font-medium text-white/80">
              <Languages className="size-4 text-[#3ddc97]" strokeWidth={1.8} /> 지원 언어
            </span>
            {APP_LANGS.map(({ label, lang }) => (
              <span key={lang} lang={lang}>
                {label}
              </span>
            ))}
          </div>
          <a href="/privacy.html#soundcoach" className="inline-flex shrink-0 items-center gap-1.5 text-sm text-white/60 transition-colors hover:text-white">
            SoundCoach 개인정보 안내 <ArrowRight className="size-4" strokeWidth={1.8} />
          </a>
        </div>
      </div>
    </section>
  );
}
