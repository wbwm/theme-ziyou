import { buildLocalizedPath } from "@openrin/i18n/routing";
import { RinEmptyState, type ThemePageProps } from "@openrin/theme-sdk";
import { ZiyouPageHeading } from "../components/ZiyouPageHeading.tsx";
import { getZiyouLabels } from "../labels.ts";
import { formatDateInTz, resolveSiteTimeZone } from "../lib/format-time.ts";
import { BaseLayout } from "../layouts/BaseLayout.tsx";
import type { ArchivePageViewModel } from "../types.ts";

export function Archive({ model, slots, render }: ThemePageProps<ArchivePageViewModel>) {
  const { site, groups } = model;
  const labels = getZiyouLabels(site.locale);
  const tz = resolveSiteTimeZone(site);

  return (
    <BaseLayout
      site={site}
      render={render}
      headerActions={slots.headerActions}
      title={labels.archiveTitle}
      description={labels.archiveSubtitle}
      isFeed={true}
    >
      <div class="zy-wrapper">
        <ZiyouPageHeading title={labels.archiveTitle} subtitle={labels.archiveSubtitle} />

        {groups.length === 0 ? (
          <RinEmptyState title={site.t("archive.empty")} />
        ) : (
          <div class="zy-archive">
            {groups.map((group) => (
              <section class="zy-archive-year" id={`year-${group.year}`}>
                <h2 class="zy-archive-year-title">
                  {group.year}年
                  <span class="zy-archive-year-count">{labels.postCount(group.entries.length)}</span>
                </h2>
                <div class="zy-post-list">
                  {group.entries.map((entry) => {
                    const rawDate = entry.publishedAt ?? entry.updatedAt;
                    const dateText = formatDateInTz(rawDate, tz);
                    const href = buildLocalizedPath(
                      entry.path ?? `/post/${entry.slug}`,
                      site.locale,
                      site.defaultLocale,
                    );
                    return (
                      <article class="zy-post-item" data-rin-entry-id={String(entry.id)}>
                        <div class="zy-post-item-main">
                          <h3 class="zy-post-item-title">
                            <a href={href}>{entry.title}</a>
                          </h3>
                        </div>
                        <time class="zy-post-item-meta" datetime={rawDate}>
                          {dateText}
                        </time>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </BaseLayout>
  );
}
