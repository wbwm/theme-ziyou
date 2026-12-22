import { LOCALE_LABELS } from "@openrin/contracts/lite";
import { buildLocalizedPath } from "@openrin/i18n/routing";
import { Icon, RawHtml, type ThemePageProps } from "@openrin/theme-sdk";
import { Folder, Lock } from "lucide";
import { ZiyouEntryLockCard } from "../components/ZiyouEntryLockCard.tsx";
import { getZiyouLabels } from "../labels.ts";
import { formatDateInTz, resolveSiteTimeZone } from "../lib/format-time.ts";
import { readSettingBool, readSettingString } from "../lib/settings.ts";
import { BaseLayout } from "../layouts/BaseLayout.tsx";
import type { EntryPageSlots, EntryPageViewModel } from "../types.ts";

export function Entry({ model, slots, render }: ThemePageProps<EntryPageViewModel, EntryPageSlots>) {
  const { site, entry } = model;
  const labels = getZiyouLabels(site.locale);
  const isProtected = Boolean(entry.isProtected);
  const showToc = readSettingBool(site, "showToc", true);
  const hasToc = showToc && !isProtected && entry.toc.length > 1;
  const tz = resolveSiteTimeZone(site);
  const publishedDate = formatDateInTz(entry.publishedAt ?? entry.updatedAt, tz);
  const updatedDate = formatDateInTz(entry.updatedAt, tz);
  const licenseName = readSettingString(site, "articleLicense", "CC BY-NC-SA 4.0");
  const licenseUrlRaw = readSettingString(site, "articleLicenseUrl", "https://creativecommons.org/licenses/by-nc-sa/4.0/");
  const licenseUrl = /^https?:\/\//.test(licenseUrlRaw)
    ? licenseUrlRaw
    : "https://creativecommons.org/licenses/by-nc-sa/4.0/";
  const minTocDepth = entry.toc.reduce(
    (min, item) => Math.min(min, item.depth),
    Number.POSITIVE_INFINITY,
  );
  const hasAfterProse =
    slots.afterProse != null &&
    slots.afterProse !== false &&
    slots.afterProse !== "" &&
    (!Array.isArray(slots.afterProse) || slots.afterProse.length > 0);

  return (
    <BaseLayout
      site={site}
      render={render}
      headerActions={slots.headerActions}
      title={entry.title}
      description={entry.summary}
      ogImage={entry.coverImage ?? undefined}
      ogType="article"
      hasMath={entry.features.hasMath}
    >
      <div class="zy-wrapper zy-reading-layout">
        <div class="zy-reading-column">
          <article class="zy-entry">
            {entry.isFallbackLocale ? (
              <div class="zy-callout">
                <p>
                  {site.t("entry.untranslatedNotice", {
                    requested: LOCALE_LABELS[entry.requestedLocale],
                    resolved: LOCALE_LABELS[entry.locale],
                  })}
                </p>
              </div>
            ) : null}

            <header class="zy-entry-heading">
              <div class="zy-entry-meta">
                <time datetime={publishedDate}>{publishedDate}</time>
                {updatedDate !== publishedDate ? (
                  <time datetime={updatedDate}>{site.t("entry.updatedOn")} {updatedDate}</time>
                ) : null}
                {isProtected ? (
                  <span class="zy-entry-badge">
                    <Icon icon={Lock} size={12} />
                    <span>{labels.protectedBadge}</span>
                  </span>
                ) : (
                  <span>{site.t("entry.readingTime", { minutes: entry.readingTimeMinutes })}</span>
                )}
                {entry.category ? (
                  <a
                    href={buildLocalizedPath(
                      `/categories/${entry.category.slug}`,
                      site.locale,
                      site.defaultLocale,
                    )}
                    class="zy-entry-badge"
                  >
                    <Icon icon={Folder} size={12} />
                    <span>{entry.category.name}</span>
                  </a>
                ) : null}
                {slots.entryMeta}
                <span
                  class="zy-entry-admin-actions"
                  data-rin-entry-admin-actions=""
                  data-entry-id={String(entry.id)}
                  data-entry-pinned={entry.pinned ? "1" : "0"}
                  data-entry-slug={entry.slug}
                />
              </div>

              <h1 class="zy-entry-title">{entry.title}</h1>

              {entry.tags.length > 0 ? (
                <div class="zy-entry-tags">
                  {entry.tags.map((tag) => (
                    <a
                      href={buildLocalizedPath(`/tags/${tag.slug}`, site.locale, site.defaultLocale)}
                      class="zy-tag-chip"
                    >
                      # {tag.name}
                    </a>
                  ))}
                </div>
              ) : null}
            </header>

            {!isProtected && entry.aiSummary && site.modules["ai-summary"] ? (
              <aside class="zy-callout">
                <div class="zy-callout-title">{site.t("entry.aiSummaryTitle")}</div>
                <p>{entry.aiSummary}</p>
              </aside>
            ) : isProtected && site.modules["ai-summary"] ? (
              <aside class="zy-callout" data-rin-ai-summary="" hidden>
                <div class="zy-callout-title">{site.t("entry.aiSummaryTitle")}</div>
                <p data-rin-ai-summary-body="" />
              </aside>
            ) : null}

            {hasToc ? (
              <details class="zy-mobile-toc">
                <summary>{labels.tocLabel}</summary>
                <nav aria-label={labels.tocLabel}>
                  <ul class="zy-toc-list" data-ziyou-toc-list="">
                    {entry.toc.map((item) => (
                      <li
                        style={`padding-left: ${Math.min(Math.max(0, item.depth - minTocDepth), 3) * 14}px`}
                      >
                        <a href={`#${item.id}`}>{item.text}</a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </details>
            ) : null}

            {slots.beforeContent ? <div class="zy-before-content">{slots.beforeContent}</div> : null}

            {isProtected ? (
              <ZiyouEntryLockCard
                slug={entry.slug}
                passwordHint={entry.passwordHint}
                site={site}
                labels={labels}
              />
            ) : (
              <div class="rin-prose zy-prose">
                <RawHtml html={entry.renderedHtml} />
              </div>
            )}

            {hasAfterProse ? <div class="zy-after-prose">{slots.afterProse}</div> : null}

            {entry.type === "post" && !hasAfterProse ? (
              <footer class="zy-entry-footer">
                <p>
                  {labels.licenseBefore}
                  <a href={licenseUrl} rel="license noopener noreferrer" target="_blank">
                    {licenseName}
                  </a>
                  {labels.licenseAfter}
                </p>
              </footer>
            ) : null}
          </article>

          {slots.afterContent ? <div class="zy-after-content">{slots.afterContent}</div> : null}
        </div>

        {hasToc ? (
          <aside class="zy-desktop-toc" aria-label={labels.tocLabel}>
            <div class="zy-toc-panel" data-rin-comments-toc-anchor="">
              <p>{labels.tocShortLabel}</p>
              <nav aria-label={labels.tocLabel}>
                <ul class="zy-toc-list" data-ziyou-toc-list="">
                  {entry.toc.map((item) => (
                    <li
                      style={`padding-left: ${Math.min(Math.max(0, item.depth - minTocDepth), 3) * 12}px`}
                    >
                      <a href={`#${item.id}`}>{item.text}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>
        ) : null}
      </div>
    </BaseLayout>
  );
}
