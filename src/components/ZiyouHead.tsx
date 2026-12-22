import {
  InlineScript,
  InlineStyle,
  type ThemeRenderContext,
  type ThemeSiteViewModel,
} from "@openrin/theme-sdk";
import { accentStyleCss, buildAccentPalette } from "../lib/color.ts";
import { readSettingBool, sanitizeAccentColor } from "../lib/settings.ts";
import { HEAD_THEME_SCRIPT } from "./ThemeScripts.ts";

function inferFaviconMimeType(href: string): string | undefined {
  const clean = href.split(/[?#]/, 1)[0]?.toLowerCase() ?? "";
  if (clean.endsWith(".webp")) return "image/webp";
  if (clean.endsWith(".png")) return "image/png";
  if (clean.endsWith(".svg")) return "image/svg+xml";
  if (clean.endsWith(".ico")) return "image/x-icon";
  if (clean.endsWith(".jpg") || clean.endsWith(".jpeg")) return "image/jpeg";
  if (clean.endsWith(".avif")) return "image/avif";
  return undefined;
}

interface Props {
  site: ThemeSiteViewModel;
  render: ThemeRenderContext;
  title?: string;
  description?: string;
  ogImage?: string;
  ogType: "website" | "article";
  hasMath: boolean;
  canonicalPath?: string;
  rssHref: string;
}

export function ZiyouHead({
  site,
  render,
  title,
  description,
  ogImage,
  ogType,
  hasMath,
  canonicalPath,
  rssHref,
}: Props) {
  const pageTitle = title ? `${title} · ${site.siteName}` : site.siteName;
  const pageDesc = description || site.siteDescription;
  const accent = sanitizeAccentColor(site);
  const accentCss = accentStyleCss(buildAccentPalette(accent));
  const loadWebFonts = readSettingBool(site, "loadWebFonts", true);
  const faviconHref = site.siteFavicon?.trim() || "";
  const canonicalUrl = `${render.origin}${canonicalPath ?? render.pathname}`;
  const resolvedOgImage = ogImage
    ? ogImage.startsWith("http://") || ogImage.startsWith("https://")
      ? ogImage
      : `${render.origin}${ogImage.startsWith("/") ? ogImage : `/${ogImage}`}`
    : site.siteAvatar || "";

  return (
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      {faviconHref ? (
        <link rel="icon" href={faviconHref} type={inferFaviconMimeType(faviconHref)} />
      ) : (
        <link rel="icon" href="data:," />
      )}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDesc} />
      <link rel="canonical" href={canonicalUrl} />
      <meta property="og:site_name" content={site.siteName} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDesc} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonicalUrl} />
      {resolvedOgImage ? <meta property="og:image" content={resolvedOgImage} /> : null}
      <meta name="twitter:card" content={resolvedOgImage ? "summary_large_image" : "summary"} />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDesc} />
      {resolvedOgImage ? <meta name="twitter:image" content={resolvedOgImage} /> : null}
      <link rel="alternate" type="application/rss+xml" title={site.siteName} href={rssHref} />
      {site.localeLinks.map((link) => (
        <link rel="alternate" hreflang={link.locale} href={`${render.origin}${link.href}`} />
      ))}
      {loadWebFonts ? (
        <>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          />
        </>
      ) : null}
      {hasMath ? (
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/katex@0.16.25/dist/katex.min.css"
          crossorigin="anonymous"
        />
      ) : null}
      {render.headAssets}
      <InlineScript code={HEAD_THEME_SCRIPT} />
      <InlineStyle css={accentCss} />
      {render.headExtra}
    </head>
  );
}
