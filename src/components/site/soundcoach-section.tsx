import { Activity, Gauge, Music2, VolumeX, SlidersHorizontal, WifiOff } from "lucide-react";

const IMG = "/projects/soundcoach";

const FEATURES = [
  { icon: SlidersHorizontal, title: "사운드체크", when: "공연 전", text: "하울링 잡기부터 마이크·악기 볼륨, 합주 확인까지 6단계로 하나씩 안내합니다." },
  { icon: Activity, title: "모니터링", when: "공연 중", text: "화면을 꺼도 계속 듣고, 너무 크거나 하울링이 나면 줄일 곳 하나만 진동으로 알려줍니다." },
  { icon: Music2, title: "튜너", when: "언제든", text: "피아노 '라'로 기준음을 잡고 모든 악기를 크로매틱으로 튜닝합니다." },
];

const PROMISES = [
  { icon: VolumeX, text: "소리를 내지 않아요" },
  { icon: Gauge, text: "믹서를 조작하지 않아요" },
  { icon: WifiOff, text: "인터넷을 쓰지 않아요" },
];

function Phone({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`rounded-[30px] bg-[#1b1c1f] p-[5px] shadow-[0_40px_80px_-30px_rgba(0,0,0,.9),inset_0_0_0_1px_rgba(255,255,255,.08)] ${className}`}>
      <img src={src} alt={alt} loading="lazy" width={640} height={1316} className="block h-auto w-full rounded-[25px]" />
    </div>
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
                <p className="mt-1 text-sm text-white/55">Android 앱 · 현장 테스트 중</p>
              </div>
            </div>

            <h3 className="mt-8 text-[34px] font-bold leading-tight tracking-tight sm:text-5xl md:mt-10">
              폰 하나로 하는<br />
              <span className="text-[#3ddc97]">사운드체크.</span>
            </h3>
            <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-white/70 md:mt-6 md:text-[17px]">
              음향 담당자가 따로 없는 작은 공연·행사·모임을 위해 만들었습니다. 폰 마이크로 소리를 듣고
              <strong className="font-semibold text-white"> "어느 노브를 얼마나 돌릴지"</strong>를 한 화면에 한 문장으로 알려줍니다.
            </p>
          </div>

          <div className="reveal relative -mx-2 flex items-end justify-center pb-6 sm:mx-auto sm:w-full sm:max-w-[520px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center lg:pb-0">
            <Phone src={`${IMG}/soundcheck.webp`} alt="SoundCoach 사운드체크 화면: 하울링 잡기 안내" className="relative z-0 w-[32%] -rotate-[5deg] translate-x-[14%] translate-y-[8%] opacity-90" />
            <Phone src={`${IMG}/monitor.webp`} alt="SoundCoach 모니터링 화면: 메인 볼륨을 살짝 내리라는 안내와 하울링 주파수" className="relative z-10 w-[40%]" />
            <Phone src={`${IMG}/tuner.webp`} alt="SoundCoach 튜너 화면: A4 음이 맞았다는 표시" className="relative z-0 w-[32%] rotate-[5deg] -translate-x-[14%] translate-y-[8%] opacity-90" />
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
      </div>
    </section>
  );
}
