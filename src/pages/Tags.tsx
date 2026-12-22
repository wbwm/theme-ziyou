import { buildLocalizedPath } from "@openrin/i18n/routing";
import { RinEmptyState, type ThemePageProps } from "@openrin/theme-sdk";
import { ZiyouPageHeading } from "../components/ZiyouPageHeading.tsx";
import { getZiyouLabels } from "../labels.ts";
import { BaseLayout } from "../layouts/BaseLayout.tsx";
import type { TagsPageViewModel } from "../types.ts";

export function Tags({ model, slots, render }: ThemePageProps<TagsPageViewModel>) {
  const { site, tags } = model;
  const labels = getZiyouLabels(site.locale);
  const maxCount = Math.max(1, ...tags.map((tag) => tag.count ?? 1));

  return (
    <BaseLayout
      site={site}
      render={render}
      headerActions={slots.headerActions}
      title={labels.tagsTitle}
      description={labels.tagsSubtitle}
    >
      <div class="zy-wrapper">
        <ZiyouPageHeading
          title={labels.tagsTitle}
          subtitle={labels.tagsSubtitle}
          aside={labels.tagsCount(tags.length)}
          action={
            <a class="zy-content-link" href={buildLocalizedPath("/archive", site.locale, site.defaultLocale)}>
              {labels.browseArchive}
            </a>
          }
        />

        {tags.length === 0 ? (
          <RinEmptyState title={site.t("tags.empty")} />
        ) : (
          <div class="zy-tag-cloud" aria-label={labels.tagsTitle}>
            {tags.map((tag) => {
              const count = tag.count ?? 1;
              const weight = Math.ceil((count / maxCount) * 4);
              return (
                <a
                  href={buildLocalizedPath(`/tags/${tag.slug}`, site.locale, site.defaultLocale)}
                  class="zy-tag-cloud-item"
                  data-weight={String(weight)}
                >
                  <span class="zy-tag-cloud-hash">#</span> {tag.name}
                  <span class="zy-tag-cloud-count">({count})</span>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </BaseLayout>
  );
}
