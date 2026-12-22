import { RawHtml, type SsrNode, type ThemeSiteViewModel } from "@openrin/theme-sdk";
import type { ZiyouLabels } from "../labels.ts";
import {
  getFooterCollections,
  getFooterSince,
  getRunningDays,
  getSocialLinks,
  readSettingBool,
  type LinkItem,
} from "../lib/settings.ts";

interface Props {
  site: ThemeSiteViewModel;
  labels: ZiyouLabels;
  rssHref: string;
  footerExtra?: SsrNode;
}

function socialIcon(label: string) {
  const key = label.toLowerCase();
  if (key.includes("github")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77 5.44 5.44 0 0 0 3.5 8.55c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </svg>
    );
  }
  if (key.includes("mastodon")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21.58 13.913c-.29 1.469-2.592 3.121-5.238 3.396-1.379.184-2.737.368-4.185.276-2.368-.092-4.237-.551-4.237-.551 0 .184.014.459.043.643.308 2.294 2.317 2.478 4.22 2.57 1.922 0 3.633-.46 3.633-.46l.079 1.653s-1.344.734-3.738.918c-1.32.091-2.96-.092-4.869-.551-4.14-1.102-4.853-5.507-4.961-10.005-.034-1.285-.013-2.57-.013-3.58 0-4.589 3-5.966 3-5.966 1.513-.734 4.11-1.01 6.808-1.01h.067c2.699 0 5.296.276 6.81 1.01 0 0 3 1.377 3 5.967 0 0 .037 3.304-.419 5.69" />
        <path d="M17.832 8.633v5h-1.978V8.78c0-1.023-.43-1.542-1.29-1.542-.95 0-1.427.616-1.427 1.834v2.655H11.17V9.072c0-1.218-.476-1.834-1.427-1.834-.86 0-1.29.52-1.29 1.542v4.852H6.475V8.633c0-1.022.26-1.834.782-2.434.538-.6 1.243-.909 2.118-.909 1.012 0 1.779.39 2.286 1.169l.492.827.493-.827c.507-.78 1.274-1.169 2.286-1.169.875 0 1.58.308 2.118.909.522.6.782 1.412.782 2.434" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (key.includes("rss")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 11a9 9 0 0 1 9 9" />
        <path d="M4 4a16 16 0 0 1 16 16" />
        <circle cx="5" cy="19" r="1" />
      </svg>
    );
  }
  if (key.includes("twitter") || key === "x") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 4l11.733 16h4.267L8.267 4 4 4zM4 20l6.768-6.768M20 4l-6.768 6.768" />
      </svg>
    );
  }
  if (key.includes("email") || key.includes("mail")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 6L2 7" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

function renderSocialLink(item: LinkItem) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer me"
      title={item.label}
      aria-label={item.label}
      class="zy-footer-social-link"
    >
      {socialIcon(item.label)}
    </a>
  );
}

export function ZiyouFooter({ site, labels, rssHref, footerExtra }: Props) {
  const socials = getSocialLinks(site);
  const collections = getFooterCollections(site);
  const since = getFooterSince(site);
  const runningDays = readSettingBool(site, "showRunningTime", true) ? getRunningDays(since) : null;
  const currentYear = String(new Date().getFullYear());
  const yearRange = since === currentYear ? currentYear : `${since}–${currentYear}`;
  const showAdminLink = site.embeddedAdminEnabled && readSettingBool(site, "showAdminEntry", true);
  const rawVersion = site.appVersion?.trim() ?? "";
  const versionLabel = rawVersion ? (rawVersion.startsWith("v") ? rawVersion : `v${rawVersion}`) : "";

  return (
    <footer class="zy-footer">
      <div class="zy-footer-inner">
        <div class="zy-footer-socials">
          {socials.map((item) => renderSocialLink(item))}
          <a href={rssHref} target="_blank" rel="noopener noreferrer" title="RSS" aria-label="RSS" class="zy-footer-social-link">
            {socialIcon("rss")}
          </a>
        </div>

        <div class="zy-footer-copyright">
          <div class="zy-footer-signature" aria-hidden="true">
            <svg height="22" viewBox="0 0 180 28" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round">
              <path d="M4 19c18-11 34-15 44-8 8 6-6 14-14 9-9-6 4-17 20-14 14 3 20 15 34 14 12-1 20-13 36-12 14 1 26 8 48 3" />
            </svg>
          </div>

          {runningDays !== null ? (
            <span class="zy-footer-runtime">{labels.runningTime(runningDays)}</span>
          ) : null}

          {site.footerHtml ? (
            <div class="zy-footer-custom">
              <RawHtml html={site.footerHtml} />
            </div>
          ) : null}

          {footerExtra ? <div class="rin-slot-footer-extra">{footerExtra}</div> : null}

          {collections.length > 0 ? (
            <ul class="zy-footer-collections" aria-label={labels.collectionsHeading}>
              <li class="zy-footer-collections-title">{labels.collectionsHeading}：</li>
              {collections.map((item) => (
                <li>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" class="zy-content-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}

          <span class="zy-footer-built">
            © {yearRange} {site.siteName}
            <span class="zy-footer-dot" aria-hidden="true">·</span>
            {labels.poweredBy}
            {versionLabel ? ` ${versionLabel}` : ""}
            <span class="zy-footer-dot" aria-hidden="true">·</span>
            <a href="/rss.xml">RSS</a>
            <span class="zy-footer-dot" aria-hidden="true">·</span>
            <a href="/atom.xml">Atom</a>
            <span class="zy-footer-dot" aria-hidden="true">·</span>
            <a href="/feed.json">JSON</a>
            {showAdminLink ? (
              <>
                <span class="zy-footer-dot" aria-hidden="true">·</span>
                <a href="/admin/">{labels.adminDashboard}</a>
              </>
            ) : null}
          </span>
        </div>
      </div>
    </footer>
  );
}
