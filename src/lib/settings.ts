import type { ThemeSiteViewModel } from "@openrin/theme-sdk";

export interface LinkItem {
  label: string;
  href: string;
}

const DEFAULT_ACCENT = "#17685b";
const SAFE_HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const SAFE_COLOR_FN = /^(?:rgb|hsl)a?\(\s*[0-9.%\s,/]+\)$/i;

export function readSettingString(site: ThemeSiteViewModel, key: string, fallback = ""): string {
  const value = site.themeSettings[key];
  return typeof value === "string" ? value.trim() : fallback;
}

export function readSettingBool(site: ThemeSiteViewModel, key: string, fallback: boolean): boolean {
  const value = site.themeSettings[key];
  return typeof value === "boolean" ? value : fallback;
}

export function readSettingNumber(site: ThemeSiteViewModel, key: string, fallback: number): number {
  const value = site.themeSettings[key];
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && /^\s*\d+\s*$/.test(value)) return Number.parseInt(value, 10);
  return fallback;
}

export function sanitizeAccentColor(site: ThemeSiteViewModel): string {
  const raw = readSettingString(site, "accentColor", DEFAULT_ACCENT);
  return SAFE_HEX.test(raw) || SAFE_COLOR_FN.test(raw) ? raw : DEFAULT_ACCENT;
}

/** Parse lines of `Name|https://example.com` with strict http(s) validation. */
export function parseLinkLines(raw: string): LinkItem[] {
  if (!raw.trim()) return [];
  const items: LinkItem[] = [];
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const sep = trimmed.indexOf("|");
    if (sep < 0) continue;
    const label = trimmed.slice(0, sep).trim();
    const href = trimmed.slice(sep + 1).trim();
    if (!label || !/^https?:\/\/[^\s<>"']+$/i.test(href)) continue;
    items.push({ label, href });
  }
  return items;
}

export function getSocialLinks(site: ThemeSiteViewModel): LinkItem[] {
  return parseLinkLines(readSettingString(site, "socialLinks"));
}

export function getFooterCollections(site: ThemeSiteViewModel): LinkItem[] {
  return parseLinkLines(readSettingString(site, "footerCollections"));
}

export function getFooterSince(site: ThemeSiteViewModel): string {
  const raw = readSettingString(site, "footerSince", String(new Date().getFullYear()));
  return /^\d{4}$/.test(raw) ? raw : String(new Date().getFullYear());
}

/** Compute running days since the configured launch year; returns null on invalid/future dates. */
export function getRunningDays(sinceYear: string): number | null {
  if (!/^\d{4}$/.test(sinceYear)) return null;
  const start = new Date(`${sinceYear}-01-01T00:00:00Z`).getTime();
  if (Number.isNaN(start)) return null;
  const diff = Math.floor((Date.now() - start) / 86_400_000);
  return diff >= 0 ? diff : null;
}
