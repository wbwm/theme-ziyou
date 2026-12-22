import { LOCALE_LABELS } from "@openrin/contracts/lite";
import { buildLocalizedPath } from "@openrin/i18n/routing";
import { Icon, RawHtml, type ThemePageProps } from "@openrin/theme-sdk";
import { Folder, Lock } from "lucide";
import { ZiyouEntryLockCard } from "../components/ZiyouEntryLockCard.tsx";
import { getZiyouLabels } from "../labels.ts";
import { formatDateInTz, resolveSiteTimeZone } from "../lib/format-time.ts";
import { readSettingBool } from "../lib/settings.ts";
import { BaseLayout } from "../layouts/BaseLayout.tsx";
import type { EntryPageSlots, EntryPageViewModel } from "../types.ts";

export function Entry({ model, slots, render }: ThemePageProps<EntryPageViewModel, EntryPageSlots>) {
  const { site, entry } = model;
  const labels = getZiyouLabels(site.locale);
  const isProtected = Boolean(entry.isProtected);
  const showToc = readSettingBool(site, "showToc", true);
  const hasToc = showToc && !isProtected && entry.toc.length > 0;
  const showFloating = readSettingBool(site, "showFloatingButtons", true);
  const tz = resolveSiteTimeZone(site);
  const publishedDate = formatDateInTz(entry.publishedAt ?? entry.updatedAt, tz);
  const updatedDate = formatDateInTz(entry.updatedAt, tz);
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
            {entry.coverImage ? (
              <img
                class="zy-entry-cover"
                src={entry.coverImage}
                alt={entry.title}
                loading="eager"
                decoding="async"
              />
            ) : null}

            <h1 class="zy-entry-title">{entry.title}</h1>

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

          <div class="zy-post-main-container">
            <div class="zy-post-left-column">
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

              {slots.afterContent ? <div class="zy-after-content">{slots.afterContent}</div> : null}
            </div>

            {hasToc ? (
              <>
                <div class="zy-toc-mask" data-ziyou-toc-mask="" aria-hidden="true" />
                <aside class="zy-desktop-toc" data-ziyou-toc-aside="" aria-label={labels.tocLabel}>
                  <details class="zy-toc" open data-rin-comments-toc-anchor="">
                    <summary
                      data-expand-label={labels.tocExpand}
                      data-collapse-label={labels.tocCollapse}
                    >
                      <b>{labels.tocShortLabel}</b>
                    </summary>
                    <nav class="zy-toc-nav" aria-label={labels.tocLabel}>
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
                  </details>
                  <button
                    type="button"
                    class="zy-toc-close-btn"
                    data-ziyou-toc-close=""
                    aria-label={labels.tocClose}
                    title={labels.tocClose}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </aside>
                <button
                  type="button"
                  class={`zy-float-btn zy-toc-toggle${showFloating ? "" : " zy-toc-toggle--solo"}`}
                  data-ziyou-toc-open=""
                  aria-label={labels.tocLabel}
                  aria-expanded="false"
                  title={labels.tocLabel}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <line x1="8" y1="6" x2="21" y2="6" />
                    <line x1="8" y1="12" x2="21" y2="12" />
                    <line x1="8" y1="18" x2="21" y2="18" />
                    <line x1="3" y1="6" x2="3.01" y2="6" />
                    <line x1="3" y1="12" x2="3.01" y2="12" />
                    <line x1="3" y1="18" x2="3.01" y2="18" />
                  </svg>
                </button>
              </>
            ) : null}
          </div>
        </article>
      </div>
    </BaseLayout>
  );
}
