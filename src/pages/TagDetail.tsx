import { RinEmptyState, type ThemePageProps } from "@openrin/theme-sdk";
import { ZiyouPageHeading } from "../components/ZiyouPageHeading.tsx";
import { ZiyouPagination } from "../components/ZiyouPagination.tsx";
import { ZiyouPostList } from "../components/ZiyouPostList.tsx";
import { getZiyouLabels } from "../labels.ts";
import { BaseLayout } from "../layouts/BaseLayout.tsx";
import type { TagDetailPageViewModel } from "../types.ts";

export function TagDetail({ model, slots, render }: ThemePageProps<TagDetailPageViewModel>) {
  const { site, tagName, tagSlug, entries } = model;
  const labels = getZiyouLabels(site.locale);
  const total = model.total ?? entries.length;
  const page = model.page ?? 1;
  const pageSize = model.pageSize ?? 10;
  const totalPages = Math.max(1, Math.ceil(total / Math.max(1, pageSize)));

  return (
    <BaseLayout
      site={site}
      render={render}
      headerActions={slots.headerActions}
      title={site.t("tags.detailTitle", { tag: tagName })}
      isFeed={true}
    >
      <div class="zy-wrapper">
        <ZiyouPageHeading
          title={`# ${tagName}`}
          subtitle={labels.tagsSubtitle}
          aside={labels.postCount(total)}
        />

        <ZiyouPostList
          site={site}
          entries={entries}
          emptyTitle={site.t("tags.emptyDetail")}
          limit={entries.length}
        />

        <ZiyouPagination
          page={page}
          totalPages={totalPages}
          prevLabel={labels.prevPage}
          nextLabel={labels.nextPage}
          hrefTarget={{
            basePath: `/tags/${encodeURIComponent(tagSlug)}`,
            locale: site.locale,
            defaultLocale: site.defaultLocale,
          }}
        />
      </div>
    </BaseLayout>
  );
}
