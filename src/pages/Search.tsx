import type { ThemePageProps } from "@openrin/theme-sdk";
import { ZiyouPageHeading } from "../components/ZiyouPageHeading.tsx";
import { getZiyouLabels } from "../labels.ts";
import { BaseLayout } from "../layouts/BaseLayout.tsx";
import type { SearchPageSlots, SearchPageViewModel } from "../types.ts";

export function Search({ model, slots, render }: ThemePageProps<SearchPageViewModel, SearchPageSlots>) {
  const { site } = model;
  const labels = getZiyouLabels(site.locale);

  return (
    <BaseLayout
      site={site}
      render={render}
      headerActions={slots.headerActions}
      title={labels.searchTitle}
      description={labels.searchSubtitle}
      isFeed={true}
    >
      <div class="zy-wrapper">
        <ZiyouPageHeading title={labels.searchTitle} subtitle={labels.searchSubtitle} />
        <div class="zy-search-page">{slots.searchIsland}</div>
      </div>
    </BaseLayout>
  );
}
