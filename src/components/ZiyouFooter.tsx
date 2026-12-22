import { RawHtml, type SsrNode, type ThemeSiteViewModel } from "@openrin/theme-sdk";
import type { ZiyouLabels } from "../labels.ts";
import { getFooterSince, getRunningDays, readSettingBool } from "../lib/settings.ts";

interface Props {
  site: ThemeSiteViewModel;
  labels: ZiyouLabels;
  footerExtra?: SsrNode;
}

export function ZiyouFooter({ site, labels, footerExtra }: Props) {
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
