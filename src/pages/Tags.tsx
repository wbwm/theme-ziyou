import { buildLocalizedPath } from "@openrin/i18n/routing";
import { RinEmptyState, type ThemePageProps } from "@openrin/theme-sdk";
import { ZiyouPageHeading } from "../components/ZiyouPageHeading.tsx";
import { getZiyouLabels } from "../labels.ts";
import { BaseLayout } from "../layouts/BaseLayout.tsx";
import type { TagsPageViewModel } from "../types.ts";

export function Tags({ model, slots, render }: ThemePageProps<TagsPageViewModel>) {
  const { site, tags } = model;
  const labels = getZiyouLabels(site.locale);
  const archiveHref = buildLocalizedPath("/archive", site.locale, site.defaultLocale);

  return (
    <BaseLayout
      site={site}
      render={render}
      headerActions={slots.headerActions}
      title={labels.tagsTitle}
      description={labels.tagsSubtitle}
      isFeed={true}
    >
      <div class="zy-wrapper">
        <ZiyouPageHeading
          title={labels.tagsTitle}
          subtitle={labels.tagsSubtitle}
          action={<a class="zy-content-link" href={archiveHref}>{labels.browseArchive}</a>}
        />

        {tags.length === 0 ? (
          <RinEmptyState title={site.t("tags.empty")} />
        ) : (
          <div class="zy-post-list" aria-label={labels.tagsTitle}>
            {tags.map((tag) => {
              const count = tag.count ?? 1;
              return (
                <article class="zy-post-item">
                  <div class="zy-post-item-main">
                    <h3 class="zy-post-item-title">
                      <a href={buildLocalizedPath(`/tags/${tag.slug}`, site.locale, site.defaultLocale)}>
                        {tag.name}
                      </a>
                    </h3>
                  </div>
                  <span class="zy-post-item-meta">{labels.postCount(count)}</span>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </BaseLayout>
  );
}
