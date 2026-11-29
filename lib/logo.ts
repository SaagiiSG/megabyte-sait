// The </> mark from MegaByte-logo-mark-colour.png (996x512), traced as three polygons.
export const LOGO_W = 958;
export const LOGO_H = 506;

export const LOGO_PIECES = {
  left: [280, 18, 0, 253, 280, 488, 280, 365, 148, 253, 280, 140],
  slash: [505, 18, 608, 18, 455, 488, 350, 488],
  right: [678, 18, 958, 253, 678, 488, 678, 365, 810, 253, 678, 140],
} as const;

export type PieceName = keyof typeof LOGO_PIECES;

export const toSvgPoints = (p: readonly number[]) =>
  p.map((v, i) => (i % 2 ? `${v} ` : `${v},`)).join("").trim();
