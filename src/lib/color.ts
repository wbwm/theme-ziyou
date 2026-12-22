type RGB = readonly [number, number, number];

export interface AccentPalette {
  lightAccent: string;
  lightLink: string;
  lightLinkHover: string;
  lightAccentSoft: string;
  lightHighlight: string;
  lightOnAccent: string;
  darkAccent: string;
  darkLink: string;
  darkLinkHover: string;
  darkAccentSoft: string;
  darkHighlight: string;
  darkOnAccent: string;
}

const DEFAULT_ACCENT = "#17685b";
const DARK_SURFACE: RGB = [0x22, 0x23, 0x27];

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

function parseColor(raw: string): RGB | null {
  const hex = raw.trim().match(/^#([0-9a-f]{3,8})$/i);
  if (hex) {
    const h = hex[1];
    if (h.length === 3 || h.length === 4) {
      return [
        Number.parseInt(h[0] + h[0], 16),
        Number.parseInt(h[1] + h[1], 16),
        Number.parseInt(h[2] + h[2], 16),
      ];
    }
    if (h.length === 6 || h.length === 8) {
      return [
        Number.parseInt(h.slice(0, 2), 16),
        Number.parseInt(h.slice(2, 4), 16),
        Number.parseInt(h.slice(4, 6), 16),
      ];
    }
    return null;
  }
  const rgb = raw.trim().match(/^rgba?\(([^)]+)\)$/i);
  if (rgb) {
    const parts = rgb[1].split(/[\s,/]+/).filter(Boolean);
    if (parts.length >= 3) {
      const vals = parts.slice(0, 3).map((p) => (p.endsWith("%") ? Math.round(parseFloat(p) * 2.55) : parseFloat(p)));
      if (vals.every((v) => Number.isFinite(v) && v >= 0 && v <= 255)) {
        return [Math.round(vals[0]), Math.round(vals[1]), Math.round(vals[2])];
      }
    }
  }
  const hsl = raw.trim().match(/^hsla?\(([^)]+)\)$/i);
  if (hsl) {
    const parts = hsl[1].split(/[\s,/]+/).filter(Boolean);
    if (parts.length >= 3) {
      const hDeg = parseFloat(parts[0]);
      const sPct = parseFloat(parts[1]) / 100;
      const lPct = parseFloat(parts[2]) / 100;
      if ([hDeg, sPct, lPct].every((v) => Number.isFinite(v))) {
        return hslToRgb(hDeg, clamp(sPct, 0, 1), clamp(lPct, 0, 1));
      }
    }
  }
  return null;
}

function toHex([r, g, b]: RGB): string {
  const part = (n: number) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, "0");
  return `#${part(r)}${part(g)}${part(b)}`;
}

function mix(a: RGB, b: RGB, weightB: number): RGB {
  const t = clamp(weightB, 0, 1);
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

function rgbToHsl([r, g, b]: RGB): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
  else if (max === gn) h = (bn - rn) / d + 2;
  else h = (rn - gn) / d + 4;
  return [h * 60, s, l];
}

function hslToRgb(h: number, s: number, l: number): RGB {
  const hn = ((h % 360) + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
  const m = l - c / 2;
  let rgb: [number, number, number];
  if (hn < 60) rgb = [c, x, 0];
  else if (hn < 120) rgb = [x, c, 0];
  else if (hn < 180) rgb = [0, c, x];
  else if (hn < 240) rgb = [0, x, c];
  else if (hn < 300) rgb = [x, 0, c];
  else rgb = [c, 0, x];
  return [Math.round((rgb[0] + m) * 255), Math.round((rgb[1] + m) * 255), Math.round((rgb[2] + m) * 255)];
}

function luminance([r, g, b]: RGB): number {
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

function readableOn(accent: RGB): string {
  return luminance(accent) > 0.62 ? "#1b2422" : "#ffffff";
}

/** Lift an accent color for dark surfaces while keeping its hue. */
function liftForDark(accent: RGB, minLightness: number, maxSaturation: number): RGB {
  const [h, s, l] = rgbToHsl(accent);
  if (s < 0.02) {
    // Achromatic accents (black/white) stay neutral and simply lift.
    return hslToRgb(h, 0, Math.max(l, minLightness));
  }
  return hslToRgb(h, Math.min(s, maxSaturation), Math.max(l, minLightness));
}

/**
 * Build every accent-derived token from a single configured color so that
 * links, soft tints, highlights and dark-mode variants always follow it.
 */
export function buildAccentPalette(raw: string): AccentPalette {
  const accent = parseColor(raw) ?? parseColor(DEFAULT_ACCENT)!;
  const white: RGB = [255, 255, 255];
  const black: RGB = [0, 0, 0];

  const darkAccent = liftForDark(accent, 0.66, 0.55);
  const darkLinkHover = liftForDark(accent, 0.78, 0.5);
  const darkHighlight = liftForDark(accent, 0.72, 0.45);
  const lightLinkHover = luminance(accent) < 0.08 ? mix(accent, white, 0.28) : mix(accent, black, 0.18);

  return {
    lightAccent: toHex(accent),
    lightLink: toHex(accent),
    lightLinkHover: toHex(lightLinkHover),
    lightAccentSoft: toHex(mix(accent, white, 0.9)),
    lightHighlight: toHex(mix(accent, white, 0.55)),
    lightOnAccent: readableOn(accent),
    darkAccent: toHex(darkAccent),
    darkLink: toHex(darkAccent),
    darkLinkHover: toHex(darkLinkHover),
    darkAccentSoft: toHex(mix(accent, DARK_SURFACE, 0.82)),
    darkHighlight: toHex(darkHighlight),
    darkOnAccent: readableOn(darkAccent),
  };
}

/** Inline <style> body that overrides the default palette with the configured accent. */
export function accentStyleCss(palette: AccentPalette): string {
  return [
    "html.theme-ziyou{",
    `--zy-accent:${palette.lightAccent};`,
    `--zy-link:${palette.lightLink};`,
    `--zy-link-hover:${palette.lightLinkHover};`,
    `--zy-accent-soft:${palette.lightAccentSoft};`,
    `--zy-highlight:${palette.lightHighlight};`,
    `--zy-on-accent:${palette.lightOnAccent};`,
    `--rin-accent:${palette.lightAccent};`,
    `--rin-accent-foreground:${palette.lightOnAccent};`,
    "}",
    'html.theme-ziyou.dark,html.theme-ziyou[data-color-mode="dark"]{',
    `--zy-accent:${palette.darkAccent};`,
    `--zy-link:${palette.darkLink};`,
    `--zy-link-hover:${palette.darkLinkHover};`,
    `--zy-accent-soft:${palette.darkAccentSoft};`,
    `--zy-highlight:${palette.darkHighlight};`,
    `--zy-on-accent:${palette.darkOnAccent};`,
    `--rin-accent:${palette.darkAccent};`,
    `--rin-accent-foreground:${palette.darkOnAccent};`,
    "}",
  ].join("");
}
