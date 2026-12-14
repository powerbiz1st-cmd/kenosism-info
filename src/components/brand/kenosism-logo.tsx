import { LOGO_PATH, LOGO_VIEWBOX } from "./logo-path";

type Props = { className?: string; title?: string; style?: React.CSSProperties };

/** The Kenosism mark: a ring of thorns around an empty centre (kenosis, "emptying"). Uses currentColor. */
export function KenosismLogo({ className, title, style }: Props) {
  return (
    <svg viewBox={LOGO_VIEWBOX} className={className} style={style} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <path fill="currentColor" fillRule="evenodd" d={LOGO_PATH} />
    </svg>
  );
}

/** Same mark as a plain SVG string, for places that build markup by hand. */
export const logoSvgString = (color = "#fff") =>
  `<svg viewBox="${LOGO_VIEWBOX}" width="100%" height="100%"><path fill="${color}" fill-rule="evenodd" d="${LOGO_PATH}"/></svg>`;
