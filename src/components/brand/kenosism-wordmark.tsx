import { KenosismLogo } from "./kenosism-logo";

/** Pretendard's capital height as a share of the font size (measured: 0.727). */
const CAP = 0.727;

type Props = { cap?: number; className?: string };

/**
 * The logo lockup: the mark and "KENOSISM" with the mark exactly as tall as the capitals.
 * `cap` is that shared height in px.
 */
export function KenosismWordmark({ cap = 18, className }: Props) {
  return (
    <span className={className} style={{ display: "inline-flex", alignItems: "center", gap: cap * 0.6, lineHeight: 1 }}>
      <KenosismLogo style={{ width: cap, height: cap, flexShrink: 0, display: "block" }} />
      <span
        style={{
          fontSize: cap / CAP,
          fontWeight: 700,
          letterSpacing: "0.06em",
          lineHeight: 1,
          // trim the line box to the capitals so centring lines the caps up with the mark
          textBox: "trim-both cap alphabetic",
        } as React.CSSProperties}
      >
        KENOSISM
      </span>
    </span>
  );
}
