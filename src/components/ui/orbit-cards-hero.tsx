"use client";

// Based on the "Orbit Cards Hero" component from 21st.dev, adapted for Kenosism:
// - content is passed in through props (nav, cards, ring panels, corner notes)
// - the centre figure is any React node (here: the Kenosism mark) instead of a fixed photo
// - Pretendard (loaded in index.html) is the only typeface; no inlined fonts
// - below 768px a stacked layout replaces the scaled 1440px stage, so text stays readable

import { useEffect, useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";

const CSS = `
:where(.oh *){box-sizing:border-box;margin:0;padding:0}
.oh{position:relative;width:100%;height:calc(981px * var(--oh-s,1));overflow:hidden;background:#fbfaf7}
.oh .oh-stage{position:absolute;left:0;top:0;width:1440px;height:981px;zoom:var(--oh-s,1);font-family:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,system-ui,sans-serif;color:#111;-webkit-font-smoothing:antialiased;line-height:normal;letter-spacing:normal;text-align:left;font-weight:400;word-break:keep-all}
.oh a{color:inherit;text-decoration:none}
.oh .abs{position:absolute}

/* nav */
.oh .logo{left:84px;top:27px;display:flex;align-items:center;gap:12px;font-size:19px;font-weight:700;letter-spacing:.08em;line-height:34px}
.oh .logo svg{width:34px;height:34px}
.oh .menu{left:50%;top:26px;transform:translateX(-50%);height:38px;border-radius:19px;background:#fbfaf7;box-shadow:inset 0 0 0 1px #ebe9e4,0 1px 2px rgba(0,0,0,.03);display:flex;align-items:center;gap:2px;padding:0 4px}
.oh .menu a{height:30px;padding:0 18px;border-radius:15px;display:grid;place-items:center;font-size:13.4px;font-weight:500;color:#1b1b1b;letter-spacing:-.01em;transition:background .25s,box-shadow .25s}
.oh .menu a:hover{background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.06),0 4px 10px -4px rgba(0,0,0,.08)}
.oh .app{right:84px;top:26px;height:38px;padding:0 18px;border-radius:19px;background:#151515;color:#fff;display:flex;align-items:center;justify-content:center;gap:7px;font-size:13.5px;font-weight:500;letter-spacing:-.01em}
.oh .app svg,.oh .btn svg{width:12px;height:12px;transition:transform .3s cubic-bezier(.3,1.4,.5,1)}
.oh .app:hover svg{transform:translate(2px,-2px)}

/* headline */
.oh .h1{left:0;right:0;top:122px;text-align:center;color:#121212;word-break:keep-all}
.oh .h1 .l1,.oh .h1 .l2{display:block;font-size:90px;line-height:96px;letter-spacing:-.05em}
.oh .h1 .l1{font-weight:700}
.oh .h1 .l2{font-weight:300;color:#2b2d33}
.oh .sub{left:0;right:0;top:338px;text-align:center;font-size:16.5px;line-height:25px;color:#5f5e59;letter-spacing:-.01em}
.oh .btn{top:398px;height:48px;padding:0 24px;border-radius:24px;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15.5px;font-weight:500;letter-spacing:-.015em;cursor:pointer;transition:transform .3s cubic-bezier(.3,1.4,.5,1)}
.oh .btn:hover{transform:translateY(-2px)}
.oh .ctas{left:0;right:0;top:398px;display:flex;justify-content:center;gap:14px}
.oh .ctas .btn{position:static}
.oh .go{background:#141414;color:#fff;box-shadow:0 10px 24px -12px rgba(0,0,0,.5)}
.oh .go:hover svg{transform:translateX(3px)}
.oh .watch{background:#fdfcfa;box-shadow:inset 0 0 0 1px #ecebe7,0 6px 18px -12px rgba(0,0,0,.18)}
.oh .watch i{width:21px;height:21px;border-radius:50%;background:#141414;color:#fff;display:grid;place-items:center}
.oh .watch i svg{width:10px;height:10px}

/* centre: the figure in its orbit of cards */
.oh .scene{left:0;top:0;width:1440px;height:981px;perspective:1980px;perspective-origin:907px 747px;pointer-events:none}
.oh .world{position:absolute;inset:0;transform-style:preserve-3d}
.oh .figure{position:absolute;left:549px;top:470px;width:360px;height:360px;transform:translateZ(0)}
.oh .ringwrap{position:absolute;left:729px;top:689px;width:0;height:0;transform-style:preserve-3d}
.oh .orb{position:absolute;left:0;top:0;transform-style:preserve-3d;transform:rotateX(15.7deg) rotateZ(-2.8deg)}
.oh .spin,.oh .pnl{position:absolute;left:0;top:0;transform-style:preserve-3d}
.oh .path{position:absolute;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(30,30,30,.15);clip-path:inset(0 0 50% 0)}
.oh .st{position:absolute;overflow:hidden;transition:opacity .5s}
.oh .pn{position:absolute;left:0;top:0;border-radius:14px;overflow:hidden}
.oh .pn.glass{background:linear-gradient(100deg,#efefed,#f8f8f7 42%,#e3e3e1);box-shadow:inset 0 0 0 1px #fff,inset 0 -14px 24px rgba(0,0,0,.04)}
.oh .pn.ink{background:radial-gradient(120% 140% at 20% 10%,#3a3a3a,#111 70%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
.oh .pn.accent{background:linear-gradient(135deg,#c9d3ff,#6f86f0 55%,#3550d6)}
.oh .pn.drk{background:linear-gradient(90deg,#2c2c2c,#8d8d8d 65%,#d9d9d7)}
.oh .pn .ct{position:absolute;inset:0;transition:opacity .35s}
.oh .pn.img{background:#0b0b0d;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
.oh .pn.img img{position:absolute;left:50%;top:50%;height:118%;width:auto;transform:translate(-50%,-50%);pointer-events:none}
.oh .bk .pn.img img{opacity:0}
.oh .pn.ink .mk{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;opacity:.9}
.oh .bk .pn .ct,.oh .bk .pn .mk{opacity:0}
.oh .bk .pn,.oh .bk .pn.ink,.oh .bk .pn.img,.oh .bk .pn.accent,.oh .bk .pn.drk{background:#ebebe9!important;box-shadow:none}
.oh .pn i{position:absolute;left:20px;top:50%;width:27px;height:27px;margin-top:-13.5px;border-radius:8px;display:grid;place-items:center;box-shadow:inset 0 1px 0 rgba(255,255,255,.55)}
.oh .pn i svg{width:13px;height:13px}
.oh .pn b{position:absolute;left:58px;font-size:19.5px;font-weight:500;letter-spacing:-.025em;color:#191919;line-height:20px}
.oh .pn small{position:absolute;left:58px;font-size:10.8px;color:#55544f;letter-spacing:-.005em;white-space:nowrap}
.oh .ic-g{background:linear-gradient(150deg,#e2fc94,#acdf40)}.oh .ic-p{background:linear-gradient(150deg,#d2c3ff,#9c84f4)}.oh .ic-o{background:linear-gradient(150deg,#ffc996,#ff964a)}.oh .ic-b{background:linear-gradient(150deg,#b9d4ff,#5e8ff0)}.oh .ic-k{background:linear-gradient(150deg,#ffc0d2,#ef6f98)}.oh .ic-t{background:linear-gradient(150deg,#a8f0de,#38c4a2)}
.oh .lines{left:0;top:0;width:1440px;height:981px;pointer-events:none;overflow:visible}
.oh .lines path{fill:none;stroke:#cfcdc8;stroke-width:1.1}
.oh .lines .pulse{stroke:#8f8d88;stroke-width:1.4;stroke-linecap:round;stroke-dasharray:26 600;animation:oh-pulse 5.5s cubic-bezier(.45,0,.3,1) 2.6s infinite both}
.oh .lines .pulse.r{animation-delay:4.4s}

/* floating cards */
.oh .card{position:absolute;border-radius:24px;background:#fdfdfc;box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 0 0 1px rgba(0,0,0,.035),0 22px 40px -22px rgba(40,35,25,.28)}
.oh .cardL{left:110px;top:264px;width:201px;height:197px;transform:rotate(-4deg)}
.oh .cardR{left:1137px;top:366px;width:187px;height:185px;transform:rotate(5deg);border-radius:22px}
.oh .cardL .wave{position:absolute;left:30px;top:31px;width:33px;height:33px;border-radius:50%;background:#f0efec;display:flex;align-items:center;justify-content:center;gap:2.4px}
.oh .wave b{width:2px;border-radius:2px;background:#151515;animation:oh-eq 1.2s ease-in-out infinite}
.oh .wave b:nth-child(1){height:5px;animation-delay:-.2s}.oh .wave b:nth-child(2){height:11px;animation-delay:-.5s}.oh .wave b:nth-child(3){height:16px;animation-delay:-.1s}.oh .wave b:nth-child(4){height:11px;animation-delay:-.7s}.oh .wave b:nth-child(5){height:5px;animation-delay:-.35s}
.oh .card h4{position:absolute;font-size:17px;line-height:22px;font-weight:700;letter-spacing:-.03em;color:#0e0e0e}
.oh .card p{position:absolute;font-size:13px;line-height:18px;color:#55544f;letter-spacing:-.01em}
.oh .cardL h4{left:31px;top:83px}.oh .cardL p{left:31px;top:132px}
.oh .cardR h4{left:27px;top:81px}.oh .cardR p{left:25px;top:129px}
.oh .stack{position:absolute;left:30px;top:26px;display:flex}
.oh .stack i{width:32px;height:32px;border-radius:50%;background:#151515;color:#fff;display:grid;place-items:center;box-shadow:0 0 0 2.5px #fdfdfc;margin-right:-8px}
.oh .stack i svg{width:15px;height:15px}
.oh .stack i:nth-child(2){background:#3550d6}.oh .stack i:nth-child(3){background:#fff;color:#151515;box-shadow:0 4px 12px -4px rgba(0,0,0,.18),0 0 0 2.5px #fdfdfc}

/* badge */
.oh .badge{left:1265px;top:165px;width:90px;height:90px}
.oh .badge .orb{width:90px;height:90px;animation:oh-spin 22s linear infinite}
.oh .badge text{font-family:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,system-ui,sans-serif;font-size:8.6px;font-weight:600;letter-spacing:.2em;fill:#232323}
.oh .badge .star{position:absolute;left:30.5px;top:30.5px;width:29px;height:29px}

/* corners */
.oh .tl-line{left:84px;top:771px;width:29px;height:2px;background:#d9d7d2;border-radius:1px}
.oh .noteL{left:84px;top:787px;font-size:15.5px;line-height:22px;color:#5f5e59;letter-spacing:-.01em}
.oh .noteL em{font-family:"Times New Roman",Times,"Noto Serif",Georgia,serif;font-style:normal;font-weight:400;font-size:23px;color:#151515}
.oh .br-star{left:1271px;top:771px;width:22px;height:24px}
.oh .br-line{left:1224px;top:814px;width:28px;height:2px;background:#d9d7d2;border-radius:1px}
.oh .noteR{left:1270px;top:808px;font-size:16.2px;line-height:21px;color:#5f5e59;letter-spacing:-.01em}

/* motion */
@keyframes oh-rise{from{opacity:0;translate:0 18px;filter:blur(12px)}to{opacity:1;translate:none;filter:none}}
@keyframes oh-drop{from{opacity:0;translate:0 -12px}to{opacity:1;translate:0 0}}
@keyframes oh-head{from{opacity:0;transform:translateY(70px) scale(.9);filter:blur(14px)}to{opacity:1;transform:none;filter:none}}
@keyframes oh-popL{from{opacity:0;transform:rotate(-16deg) translate(-30px,20px) scale(.86);filter:blur(8px)}to{opacity:1;transform:rotate(-4deg);filter:none}}
@keyframes oh-popR{from{opacity:0;transform:rotate(18deg) translate(30px,20px) scale(.86);filter:blur(8px)}to{opacity:1;transform:rotate(5deg);filter:none}}
@keyframes oh-floatA{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -9px;rotate:-1.2deg}}
@keyframes oh-floatB{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -8px;rotate:1.4deg}}
@keyframes oh-draw{from{stroke-dashoffset:var(--len)}to{stroke-dashoffset:0}}
@keyframes oh-pulse{0%{stroke-dashoffset:26;opacity:0}8%{opacity:1}55%{opacity:1}70%,100%{stroke-dashoffset:-330;opacity:0}}
@keyframes oh-spin{to{transform:rotate(360deg)}}
@keyframes oh-twinkle{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(.78) rotate(45deg)}}
@keyframes oh-eq{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.45)}}
@keyframes oh-pop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
@keyframes oh-ringin{from{transform:translateY(60px) scale(.72)}to{transform:none}}
@keyframes oh-facein{from{opacity:0}to{opacity:1}}

.oh .in-nav{animation:oh-drop .8s cubic-bezier(.2,.8,.2,1) .1s both}
.oh .h1 .l1{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .25s both}
.oh .h1 .l2{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .42s both}
.oh .sub{animation:oh-rise .9s cubic-bezier(.2,.8,.2,1) .62s both}
.oh .ctas{animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .8s both}
.oh .figure{animation:oh-head 1.5s cubic-bezier(.2,.8,.2,1) .45s both}
.oh .ringwrap{animation:oh-ringin 1.8s cubic-bezier(.2,.8,.2,1) .7s both}
.oh .st,.oh .path{animation:oh-facein 1.2s ease .9s both}
.oh .cardL{animation:oh-popL 1.1s cubic-bezier(.2,1.25,.35,1) 1.05s both}
.oh .cardR{animation:oh-popR 1.1s cubic-bezier(.2,1.25,.35,1) 1.2s both}
.oh .cardL .float{animation:oh-floatA 6s ease-in-out 2.2s infinite}
.oh .cardR .float{animation:oh-floatB 6.8s ease-in-out 2.6s infinite}
.oh .float{position:absolute;inset:0;border-radius:inherit}
.oh .lines .base{stroke-dasharray:var(--len);animation:oh-draw 1.3s cubic-bezier(.5,0,.2,1) 1.5s both}
.oh .badge{animation:oh-pop .9s cubic-bezier(.2,1.3,.4,1) 1s both}
.oh .badge .star,.oh .br-star{animation:oh-twinkle 4s ease-in-out 2s infinite}
.oh .corner{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) 1.25s both}

/* screenshots, ?still and reduced motion: show the settled design */
.oh.still *,.oh.still *::before{animation:none!important}
.oh.still .lines .pulse{display:none}
@media (prefers-reduced-motion:reduce){.oh *{animation:none!important}.oh .lines .pulse{display:none}}

/* small screens: stacked layout instead of the scaled stage */
.oh .ohm{display:none}
@media (max-width:767px){
  .oh{height:auto}
  .oh .oh-stage{display:none}
  .oh .ohm{display:block;position:relative;padding:22px 22px 56px;font-family:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,system-ui,sans-serif;color:#111;word-break:keep-all;overflow:hidden}
  .oh .ohm-top{display:flex;align-items:center;justify-content:space-between}
  .oh .ohm-logo{display:flex;align-items:center;gap:10px;font-weight:700;font-size:16px;letter-spacing:.08em}
  .oh .ohm-logo svg{width:28px;height:28px}
  .oh .ohm-app{height:36px;padding:0 16px;border-radius:18px;background:#151515;color:#fff;font-size:13px;font-weight:500;display:flex;align-items:center}
  .oh .ohm-fig{position:relative;width:min(64vw,270px);aspect-ratio:1;margin:56px auto 52px}
  .oh .ohm-fig .ring{position:absolute;left:-12%;right:-12%;top:50%;height:40%;margin-top:-20%;border-radius:50%;border:1px solid rgba(30,30,30,.12)}
  .oh .ohm-center{position:absolute;inset:0;z-index:2}
  .oh .ohm-orbit{position:absolute;inset:0;pointer-events:none}
  .oh .ohm-orbit .chip{position:absolute;left:50%;top:50%;display:flex;align-items:center;gap:7px;padding:7px 11px 7px 7px;border-radius:12px;background:#fdfdfc;box-shadow:0 0 0 1px rgba(0,0,0,.05),0 14px 28px -16px rgba(40,35,25,.4);font-size:12.5px;font-weight:600;letter-spacing:-.02em;white-space:nowrap;will-change:transform}
  .oh .ohm-orbit .chip i{width:18px;height:18px;border-radius:6px;display:block}
  .oh .ohm-orbit .chip.pic{padding:0;width:52px;height:38px;border-radius:10px;overflow:hidden;background:#0b0b0d}
  .oh .ohm-orbit .chip.pic img{width:100%;height:100%;object-fit:cover}
  .oh .ohm h1{text-align:center;color:#121212;word-break:keep-all}
  .oh .ohm h1 span{display:block;font-size:clamp(36px,11vw,50px);line-height:1.08;letter-spacing:-.05em;font-weight:700}
  .oh .ohm h1 span+span{font-weight:300}
  .oh .ohm p{text-align:center;color:#5f5e59;font-size:15px;line-height:1.6;margin:18px auto 0;max-width:340px}
  .oh .ohm-ctas{display:flex;flex-direction:column;gap:10px;margin-top:28px}
  .oh .ohm-ctas a{height:50px;border-radius:25px;display:flex;align-items:center;justify-content:center;gap:8px;font-size:15px;font-weight:500}
  .oh .ohm-ctas a:first-child{background:#141414;color:#fff}
  .oh .ohm-ctas a+a{background:#fdfcfa;box-shadow:inset 0 0 0 1px #ecebe7}
  .oh .ohm-ctas svg{width:13px;height:13px}
}
`;

const CHAT = '<svg viewBox="0 0 12 12"><path d="M6 1.3C3.2 1.3 1.2 3.1 1.2 5.4c0 1.2.6 2.3 1.6 3l-.4 2 2.1-1.1c.5.1 1 .2 1.5.2 2.8 0 4.8-1.8 4.8-4.1S8.8 1.3 6 1.3z" fill="#fff"/></svg>';

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** A labelled glass card on the ring. `tone` picks the icon colour. */
export type OrbitCard = { tone: "g" | "p" | "o" | "b" | "k" | "t"; title: string; caption: string };
/** A dark tile showing an image (e.g. a product logo). */
export type OrbitImage = { img: string; alt?: string };
/** [angle, arc, y, height, content] — content is a card, an image tile, or a plain surface: "glass" | "ink" | "accent" | "drk". */
export type OrbitPanel = [number, number, number, number, OrbitCard | OrbitImage | "glass" | "ink" | "accent" | "drk"];

const DEFAULT_PANELS: OrbitPanel[] = [
  [-18.1, 33.5, -34.3, 84.2, { tone: "g", title: "Focus", caption: "Deep work, bigger results." }],
  [-4.9, 29.2, 102, 74.5, { tone: "p", title: "Ideas", caption: "Capture everything." }],
  [47.3, 38.9, 43.6, 74.1, { tone: "o", title: "Plan", caption: "Turn ideas into action." }],
  [-41.5, 29.6, 86.4, 89.7, "ink"], [44.3, 29, 157.6, 75.6, "accent"],
  [-103.8, 24, -30, 92, { tone: "b", title: "Notes", caption: "Jot it down." }], [112.6, 20.8, -22, 90, "drk"], [-105.2, 21, 90.9, 73, "accent"],
  [-127.3, 16, 72.5, 78, "glass"], [115.5, 25, 120, 70, { tone: "k", title: "Goals", caption: "Track progress." }], [150, 22, -30, 92, { tone: "t", title: "Calm", caption: "Breathe, reset." }],
  [178, 26, 70, 84, "ink"], [-150, 22, -25, 100, "glass"], [-175, 18, 150, 50, "glass"],
];

function panelHtml(content: OrbitPanel[4], W: string, H: number, markSvg: string) {
  const size = `width:${W}px;height:${H}px`;
  if (typeof content === "object" && "img" in content) {
    return `<div class="pn img" style="${size}"><img src="${esc(content.img)}" alt="${esc(content.alt ?? "")}" draggable="false"></div>`;
  }
  if (typeof content === "object") {
    return `<div class="pn glass" style="${size}"><div class="ct"><i class="ic-${content.tone}">${CHAT}</i><b style="top:${H / 2 - 21}px">${esc(content.title)}</b><small style="top:${H / 2 + 4}px">${esc(content.caption)}</small></div></div>`;
  }
  if (content === "ink") return `<div class="pn ink" style="${size}">${markSvg}</div>`;
  return `<div class="pn ${content}" style="${size}"></div>`;
}

const Arrow = ({ d }: { d: string }) => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);

const lines = (s: string) => s.split("\n").map((l, i) => (<span key={i}>{i > 0 && <br />}{l}</span>));

export interface OrbitHeroProps {
  brand?: string;
  /** Mark shown next to the brand name. */
  logo?: ReactNode;
  /** Figure the ring of cards circles around. */
  center?: ReactNode;
  /** Small white mark drawn on the dark ring tiles (an SVG string). */
  tileMarkSvg?: string;
  nav?: { label: string; href: string }[];
  navCta?: { label: string; href: string };
  titleLine1?: string;
  titleLine2?: string;
  /** Use "\n" for line breaks. */
  subtitle?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string; icon?: ReactNode };
  leftCard?: { title: string; text: string };
  rightCard?: { title: string; text: string; icons?: ReactNode[] };
  badgeText?: string;
  leftNote?: ReactNode;
  rightNote?: string;
  panels?: OrbitPanel[];
  /** Seconds for one full turn of the card ring. */
  ringSeconds?: number;
  className?: string;
}

export function OrbitHero({
  brand = "Mindly",
  logo,
  center,
  tileMarkSvg = "",
  nav = [{ label: "Features", href: "#" }, { label: "How it works", href: "#" }, { label: "Integrations", href: "#" }, { label: "Pricing", href: "#" }],
  navCta = { label: "Get the app", href: "#" },
  titleLine1 = "A clearer mind",
  titleLine2 = "for a brighter you.",
  subtitle = "Mindly helps you capture ideas, organize your thoughts,\nand stay focused — all in one beautiful space.",
  primaryCta = { label: "Get started free", href: "#" },
  secondaryCta = { label: "Watch video", href: "#" },
  leftCard = { title: "Turn thoughts\ninto progress.", text: "Capture, organise and\ndo more." },
  rightCard = { title: "Ideas, anytime,\nanywhere.", text: "Sync across all\nyour devices." },
  badgeText = "A MORE FOCUSED YOU • EVERYDAY —",
  leftNote,
  rightNote = "Less chaos.\nMore clarity.",
  panels = DEFAULT_PANELS,
  ringSeconds = 46,
  className,
}: OrbitHeroProps) {
  const root = useRef<HTMLElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);

  // Scale the 1440px stage to the section's width.
  useLayoutEffect(() => {
    const el = root.current!;
    const ro = new ResizeObserver(([e]) => el.style.setProperty("--oh-s", String(e.contentRect.width / 1440)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // A ring of curved glass panels. Each panel is cut into thin vertical strips placed on a cylinder (R),
  // so it bends. The ring is tilted (pitch/roll on .orb) and seen from below.
  useLayoutEffect(() => {
    const rootEl = root.current!, spin = spinRef.current!;
    if (navigator.webdriver || /[?&]still/.test(location.search)) rootEl.classList.add("still");
    const R = 339, MAXSTEP = 3.4, SPEED = 360 / ringSeconds;
    spin.innerHTML = "";
    spin.parentNode!.querySelector(".path")?.remove();
    const path = document.createElement("div"); path.className = "path";
    path.style.cssText = "width:" + 2 * (R + 3) + "px;height:" + 2 * (R + 3) + "px;left:" + -(R + 3) + "px;top:" + -(R + 3) + "px;transform:translateY(-52px) rotateX(90deg)";
    spin.parentNode!.insertBefore(path, spin);
    const markSvg = tileMarkSvg ? `<span class="mk">${tileMarkSvg}</span>` : "";
    const els = panels.map(([phi, arc, y, H, content]) => {
      const n = Math.ceil(arc / MAXSTEP), d = arc / n, rad = Math.PI / 180,
        W = R * arc * rad, slice = W / n, chord = 2 * R * Math.sin(d * rad / 2) + 1.2, el = document.createElement("div");
      const inner = panelHtml(content, W.toFixed(1), H, markSvg);
      let html = "";
      el.className = "pnl";
      for (let i = 0; i < n; i++) {
        const a = phi - arc / 2 + d * (i + .5);
        html += '<div class="st" style="width:' + chord.toFixed(2) + 'px;height:' + H + 'px;left:' + (-chord / 2).toFixed(2) + 'px;top:' + (y - H / 2) + 'px;transform:rotateY(' + a.toFixed(3) + 'deg) translateZ(' + (R * Math.cos(d * rad / 2)).toFixed(2) + 'px)"><div style="position:absolute;top:0;left:' + (-(i * slice) - (chord - slice) / 2).toFixed(2) + 'px">' + inner + '</div></div>';
      }
      el.innerHTML = html; spin.appendChild(el);
      return { el, phi, back: null as boolean | null };
    });
    const place = (a: number) => {
      spin.style.transform = "rotateY(" + a.toFixed(2) + "deg)";
      els.forEach((p) => { const b = Math.cos((p.phi + a) * Math.PI / 180) < 0.02; if (b !== p.back) { p.back = b; p.el.classList.toggle("bk", b); } });
    };
    place(0);
    const still = rootEl.classList.contains("still") || matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) return () => path.remove();
    let raf = 0;
    const t0 = performance.now();
    const f = (now: number) => { place((now - t0) / 1000 * SPEED); raf = requestAnimationFrame(f); };
    f(t0);
    return () => { cancelAnimationFrame(raf); path.remove(); };
  }, [ringSeconds, panels, tileMarkSvg]);

  const objs = panels.map((p) => p[4]).filter((c): c is OrbitCard | OrbitImage => typeof c === "object");
  const cards = objs.filter((c): c is OrbitCard => "title" in c).slice(0, 5);
  const pic = objs.find((c): c is OrbitImage => "img" in c);
  // interleave the image tile among the cards
  const chips: (OrbitCard | OrbitImage)[] = pic ? [...cards.slice(0, 3), pic, ...cards.slice(3)] : cards;
  const orbitRef = useRef<HTMLDivElement>(null);

  // Mobile: the chips orbit the centre figure on a flat ellipse, passing in front of and behind it.
  useEffect(() => {
    const box = orbitRef.current;
    if (!box) return;
    const els = [...box.children] as HTMLElement[];
    const n = els.length;
    const still = !!root.current?.classList.contains("still") || matchMedia("(prefers-reduced-motion: reduce)").matches;
    const place = (t: number) => {
      const w = box.clientWidth;
      const rx = w * 0.62, ry = w * 0.2;
      els.forEach((el, i) => {
        const a = t + (i / n) * Math.PI * 2;
        const depth = Math.sin(a); // 1 = front, -1 = back
        const sc = 0.78 + 0.22 * (depth + 1) / 2;
        el.style.transform = `translate(-50%,-50%) translate(${Math.cos(a) * rx}px,${depth * ry}px) scale(${sc})`;
        el.style.zIndex = depth > 0 ? "3" : "1";
        el.style.opacity = String(0.45 + 0.55 * (depth + 1) / 2);
      });
    };
    if (still) { place(0.6); return; }
    let raf = 0;
    const t0 = performance.now();
    const f = (now: number) => { place(0.6 + ((now - t0) / 1000) * ((Math.PI * 2) / 28)); raf = requestAnimationFrame(f); };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [chips.length]);

  return (
    <section ref={root} className={"oh" + (className ? " " + className : "")}>
      <style>{CSS}</style>
      <div className="oh-stage">
        <a className="abs logo in-nav" href="/">{logo}{brand}</a>
        <nav className="abs menu in-nav" aria-label="주요 메뉴">{nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}</nav>
        <a className="abs app in-nav" href={navCta.href}>{navCta.label} <Arrow d="M3 9L9 3M4 3h5v5" /></a>

        <h1 className="abs h1"><span className="l1">{titleLine1}</span><span className="l2">{titleLine2}</span></h1>
        <p className="abs sub">{lines(subtitle)}</p>
        <div className="abs ctas">
          <a className="btn go" href={primaryCta.href}>{primaryCta.label} <Arrow d="M1.5 6h9M7 2.5L10.5 6 7 9.5" /></a>
          <a className="btn watch" href={secondaryCta.href}>{secondaryCta.icon && <i>{secondaryCta.icon}</i>}{secondaryCta.label}</a>
        </div>

        <svg className="abs lines" viewBox="0 0 1440 981" aria-hidden="true">
          <path className="base" style={{ "--len": "240" } as CSSProperties} d="M219 446C219 520 262 598 420 612" />
          <path className="base" style={{ "--len": "230" } as CSSProperties} d="M1216 548C1214 604 1176 646 1016 662" />
          <path className="pulse" d="M219 446C219 520 262 598 420 612" />
          <path className="pulse r" d="M1216 548C1214 604 1176 646 1016 662" />
        </svg>
        <div className="abs scene" aria-hidden="true"><div className="world">
          <div className="figure">{center}</div>
          <div className="ringwrap"><div className="orb"><div className="spin" ref={spinRef} /></div></div>
        </div></div>

        <div className="card cardL"><div className="float">
          <span className="wave"><b /><b /><b /><b /><b /></span>
          <h4>{lines(leftCard.title)}</h4>
          <p>{lines(leftCard.text)}</p>
        </div></div>
        <div className="card cardR"><div className="float">
          {rightCard.icons && <span className="stack">{rightCard.icons.map((ic, i) => <i key={i}>{ic}</i>)}</span>}
          <h4>{lines(rightCard.title)}</h4>
          <p>{lines(rightCard.text)}</p>
        </div></div>

        <div className="abs badge" aria-hidden="true">
          <svg className="orb" viewBox="0 0 90 90"><defs><path id="oh-circ" d="M45 45m-36 0a36 36 0 1 1 72 0a36 36 0 1 1 -72 0" /></defs>
            <text><textPath href="#oh-circ" startOffset="0" textLength="222">{badgeText}</textPath></text></svg>
          <svg className="star" viewBox="-15 -15 30 30"><path d="M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z" fill="#141414" /></svg>
        </div>

        <span className="abs tl-line corner" />
        <div className="abs noteL corner">{leftNote}</div>

        <svg className="abs br-star" viewBox="-11 -12 22 24" aria-hidden="true"><path d="M0-12C.8-3.2 2.4-1.2 10 0C2.4 1.2.8 3.2 0 12C-.8 3.2-2.4 1.2-10 0C-2.4-1.2-.8-3.2 0-12Z" fill="#141414" /></svg>
        <span className="abs br-line corner" />
        <p className="abs noteR corner">{lines(rightNote)}</p>
      </div>

      <div className="ohm">
        <div className="ohm-top">
          <a className="ohm-logo" href="/">{logo}{brand}</a>
          <a className="ohm-app" href={navCta.href}>{navCta.label}</a>
        </div>
        <div className="ohm-fig" aria-hidden="true">
          <span className="ring" />
          <div className="ohm-center">{center}</div>
          <div className="ohm-orbit" ref={orbitRef}>
            {chips.map((c, i) =>
              "img" in c
                ? <span className="chip pic" key={i}><img src={c.img} alt="" /></span>
                : <span className="chip" key={i}><i className={"ic-" + c.tone} />{c.title}</span>)}
          </div>
        </div>
        <h1><span>{titleLine1}</span><span>{titleLine2}</span></h1>
        <p>{subtitle.replace(/\n/g, " ")}</p>
        <div className="ohm-ctas">
          <a href={primaryCta.href}>{primaryCta.label} <Arrow d="M1.5 6h9M7 2.5L10.5 6 7 9.5" /></a>
          <a href={secondaryCta.href}>{secondaryCta.label}</a>
        </div>
      </div>
    </section>
  );
}

export default OrbitHero;
