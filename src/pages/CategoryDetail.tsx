import { buildLocalizedPath } from "@openrin/i18n/routing";
import { Icon, RinEmptyState, type ThemePageProps } from "@openrin/theme-sdk";
import { ChevronRight, Folder } from "lucide";
import { ZiyouPageHeading } from "../components/ZiyouPageHeading.tsx";
import { ZiyouPagination } from "../components/ZiyouPagination.tsx";
import { ZiyouPostList } from "../components/ZiyouPostList.tsx";
import { getZiyouLabels } from "../labels.ts";
import { BaseLayout } from "../layouts/BaseLayout.tsx";
import type { CategoryDetailPageViewModel } from "../types.ts";

export function CategoryDetail({
  model,
  slots,
  render,
}: ThemePageProps<CategoryDetailPageViewModel>) {
  const { site, category, ancestors, children, entries, total, page, pageSize } = model;
  const labels = getZiyouLabels(site.locale);
  const totalPages = Math.max(1, Math.ceil(total / Math.max(1, pageSize)));
  const allCategoriesHref = buildLocalizedPath("/categories", site.locale, site.defaultLocale);

  return (
    <BaseLayout
      site={site}
      render={render}
      headerActions={slots.headerActions}
      title={category.name}
      description={category.description || undefined}
      isFeed={true}
    >
      <div class="zy-wrapper">
        <nav aria-label="Breadcrumb" class="zy-breadcrumb">
          <a class="zy-content-link" href={allCategoriesHref}>{labels.allCategories}</a>
          {ancestors.map((ancestor) => (
            <>
              <Icon icon={ChevronRight} size={13} />
              <a
                class="zy-content-link"
                href={buildLocalizedPath(
                  `/categories/${ancestor.slug}`,
                  site.locale,
                  site.defaultLocale,
                )}
              >
                {ancestor.name}
              </a>
            </>
          ))}
          <Icon icon={ChevronRight} size={13} />
          <span aria-current="page">{category.name}</span>
        </nav>

        <ZiyouPageHeading
          title={category.name}
          subtitle={category.description || labels.categoriesSubtitle}
          aside={labels.postCount(total)}
          action={<a class="zy-content-link" href={allCategoriesHref}>{labels.allCategories} →</a>}
        />

        {children.length > 0 ? (
          <div class="zy-term-list zy-category-subpills">
            {children.map((child) => (
              <a
                href={buildLocalizedPath(`/categories/${child.slug}`, site.locale, site.defaultLocale)}
              >
                <span>
                  <Icon icon={Folder} size={13} /> {child.name}
                </span>
                <span class="zy-term-count">{labels.postCount(child.postCount)}</span>
              </a>
            ))}
          </div>
        ) : null}

        <ZiyouPostList
          site={site}
          entries={entries}
          emptyTitle={labels.emptyPosts}
          limit={entries.length}
        />

        <ZiyouPagination
          page={page}
          totalPages={totalPages}
          prevLabel={labels.prevPage}
          nextLabel={labels.nextPage}
          hrefTarget={{
            basePath: `/categories/${category.slug}`,
            locale: site.locale,
            defaultLocale: site.defaultLocale,
          }}
        />
      </div>
    </BaseLayout>
  );
}
