import { buildLocalizedPath } from "@openrin/i18n/routing";
import type { ThemePageProps } from "@openrin/theme-sdk";
import { ZiyouAuthorHero } from "../components/ZiyouAuthorHero.tsx";
import { ZiyouPagination } from "../components/ZiyouPagination.tsx";
import { ZiyouPostList } from "../components/ZiyouPostList.tsx";
import { getZiyouLabels } from "../labels.ts";
import { readSettingBool, readSettingString } from "../lib/settings.ts";
import { BaseLayout } from "../layouts/BaseLayout.tsx";
import type { HomePageViewModel } from "../types.ts";

export function Home({ model, slots, render }: ThemePageProps<HomePageViewModel>) {
  const { site, entries, total, page, pageSize } = model;
  const labels = getZiyouLabels(site.locale);
  const showHero = readSettingBool(site, "showAuthorHero", true);
  const recentMode = readSettingString(site, "homeMode", "recent") !== "paginated";
  const archiveHref = buildLocalizedPath("/archive", site.locale, site.defaultLocale);
  const totalPages = Math.max(1, Math.ceil(total / Math.max(1, pageSize)));

  return (
    <BaseLayout site={site} render={render} headerActions={slots.headerActions} isFeed={true}>
      {!site.initialized ? (
        <div class="zy-setup-banner">
          <h2>{site.t("entry.setupBannerTitle")}</h2>
          {site.embeddedAdminEnabled ? (
            <a class="zy-pill-button" href="/admin/setup">
              {site.t("entry.setupBannerAction")}
            </a>
          ) : null}
        </div>
      ) : null}

      <div class="zy-wrapper">
        {showHero ? <ZiyouAuthorHero site={site} /> : null}

        <section class="zy-home-feed">
          <h2 class="zy-section-label" aria-label="Recent Posts">
            {labels.recentPosts}
          </h2>

          <ZiyouPostList
            site={site}
            entries={entries}
            emptyTitle={labels.emptyPosts}
            limit={recentMode ? undefined : entries.length}
          />

          {recentMode ? (
            <p class="zy-view-all">
              <a class="zy-content-link" href={archiveHref}>{labels.viewAllPosts}</a>
            </p>
          ) : (
            <ZiyouPagination
              page={page}
              totalPages={totalPages}
              prevLabel={labels.prevPage}
              nextLabel={labels.nextPage}
              hrefTarget={site}
            />
          )}
        </section>
      </div>
    </BaseLayout>
  );
}
