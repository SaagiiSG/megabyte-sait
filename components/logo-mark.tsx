import { LOGO_H, LOGO_PIECES, LOGO_W, toSvgPoints } from "@/lib/logo";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${LOGO_W} ${LOGO_H}`} className={className} aria-hidden>
      <defs>
        <linearGradient id="mb-fold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d97e7e" />
          <stop offset="0.55" stopColor="#9f3535" />
          <stop offset="1" stopColor="#5a1212" />
        </linearGradient>
      </defs>
      {Object.values(LOGO_PIECES).map((p, i) => (
        <polygon key={i} points={toSvgPoints(p)} fill="url(#mb-fold)" />
      ))}
    </svg>
  );
}
