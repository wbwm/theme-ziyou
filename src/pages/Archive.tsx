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
  const total = groups.reduce((sum, group) => sum + group.entries.length, 0);

  return (
    <BaseLayout
      site={site}
      render={render}
      headerActions={slots.headerActions}
      title={labels.archiveTitle}
      description={labels.archiveSubtitle}
    >
      <div class="zy-wrapper">
        <ZiyouPageHeading
          title={labels.archiveTitle}
          subtitle={labels.archiveSubtitle}
          aside={labels.postCount(total)}
        />

        {groups.length === 0 ? (
          <RinEmptyState title={site.t("archive.empty")} />
        ) : (
          <div class="zy-archive">
            {groups.map((group) => (
              <section class="zy-archive-year" id={`year-${group.year}`}>
                <h2>
                  <span class="zy-archive-year-num">{group.year}</span>
                  <span class="zy-archive-year-count">{labels.postCount(group.entries.length)}</span>
                </h2>
                <ul>
                  {group.entries.map((entry) => {
                    const rawDate = entry.publishedAt ?? entry.updatedAt;
                    const dateText = formatDateInTz(rawDate, tz).slice(5, 10).replace("-", "/");
                    const href = buildLocalizedPath(
                      entry.path ?? `/post/${entry.slug}`,
                      site.locale,
                      site.defaultLocale,
                    );
                    return (
                      <li>
                        <time datetime={rawDate}>{dateText}</time>
                        <a href={href}>{entry.title}</a>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        )}
      </div>
    </BaseLayout>
  );
}
