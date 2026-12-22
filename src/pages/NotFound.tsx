import { buildLocalizedPath } from "@openrin/i18n/routing";
import type { NotFoundPageViewModel, ThemePageProps } from "@openrin/theme-sdk";
import { getZiyouLabels } from "../labels.ts";
import { BaseLayout } from "../layouts/BaseLayout.tsx";

export function NotFound({ model, slots, render }: ThemePageProps<NotFoundPageViewModel>) {
  const { site } = model;
  const labels = getZiyouLabels(site.locale);

  return (
    <BaseLayout
      site={site}
      render={render}
      headerActions={slots.headerActions}
      title={labels.notFoundTitle}
    >
      <div class="zy-wrapper zy-not-found">
        <p class="zy-error-code" aria-hidden="true">404</p>
        <h1>{labels.notFoundTitle}</h1>
        <div class="zy-not-found-actions">
          <a class="zy-content-link" href={buildLocalizedPath("/", site.locale, site.defaultLocale)}>
            {labels.backHome}
          </a>
          {site.modules.search ? (
            <a
              class="zy-content-link"
              href={buildLocalizedPath("/search", site.locale, site.defaultLocale)}
            >
              {labels.searchSubmit} →
            </a>
          ) : null}
        </div>
      </div>
    </BaseLayout>
  );
}
