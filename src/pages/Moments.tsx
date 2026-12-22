import { RawHtml, RinEmptyState, type ThemePageProps } from "@openrin/theme-sdk";
import { ZiyouPageHeading } from "../components/ZiyouPageHeading.tsx";
import { ZiyouPagination } from "../components/ZiyouPagination.tsx";
import { getZiyouLabels } from "../labels.ts";
import { formatDateTimeInTz, resolveSiteTimeZone } from "../lib/format-time.ts";
import { BaseLayout } from "../layouts/BaseLayout.tsx";
import type { MomentsPageViewModel } from "../types.ts";

function mediaGridLayout(count: number): "single" | "two" | "three" {
  if (count <= 1) return "single";
  if (count === 2 || count === 4) return "two";
  return "three";
}

function authorInitial(name: string): string {
  const trimmed = name.trim();
  return trimmed ? trimmed.charAt(0).toUpperCase() : "?";
}

export function Moments({ model, slots, render }: ThemePageProps<MomentsPageViewModel>) {
  const { site, moments } = model;
  const labels = getZiyouLabels(site.locale);
  const tz = resolveSiteTimeZone(site);
  const total = model.total ?? moments.length;
  const page = Math.max(1, model.page ?? 1);
  const pageSize = Math.max(1, model.pageSize ?? 20);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const hasImages = moments.some((m) => m.media.length > 0);

  const hasCode = moments.some((m) => m.renderedHtml.includes("<pre"));
  const hasMath = moments.some(
    (m) => m.renderedHtml.includes("data-rin-math=") || m.renderedHtml.includes('class="katex'),
  );
  const hasMermaid = moments.some((m) => m.renderedHtml.includes('data-language="mermaid"'));
  const hasProseImages = moments.some((m) => m.media.length > 0 || m.renderedHtml.includes("<img"));
  const needsProseEnhance = hasCode || hasMath || hasMermaid || hasProseImages;

  return (
    <BaseLayout
      site={site}
      render={render}
      headerActions={slots.headerActions}
      title={labels.momentsTitle}
      description={labels.momentsSubtitle}
    >
      <div class="zy-wrapper">
        <ZiyouPageHeading
          title={labels.momentsTitle}
          subtitle={labels.momentsSubtitle}
          aside={labels.momentCount(total)}
          action={
            hasImages ? (
              <button
                type="button"
                class="zy-filter-btn"
                data-ziyou-gallery-filter=""
                aria-pressed="false"
              >
                {labels.galleryOnlyImages}
              </button>
            ) : undefined
          }
        />

        {moments.length === 0 ? (
          <RinEmptyState title={site.t("moments.empty")} />
        ) : (
          <section class="zy-moments-feed" aria-label={labels.momentsTitle}>
            {moments.map((moment) => (
              <article
                class="zy-moment-item"
                data-rin-lightbox-group=""
                data-has-media={moment.media.length > 0 ? "true" : undefined}
              >
                <div class="zy-moment-avatar" aria-hidden="true">
                  {moment.authorAvatar ? (
                    <img src={moment.authorAvatar} alt={moment.authorName} loading="lazy" />
                  ) : (
                    <span>{authorInitial(moment.authorName)}</span>
                  )}
                </div>
                <div class="zy-moment-body">
                  <div class="zy-moment-author">{moment.authorName}</div>
                  {moment.renderedHtml.trim() ? (
                    <div class="rin-prose zy-prose zy-moment-prose">
                      <RawHtml html={moment.renderedHtml} />
                    </div>
                  ) : null}
                  {moment.media.length > 0 ? (
                    <div class="zy-moment-media-grid" data-layout={mediaGridLayout(moment.media.length)}>
                      {moment.media.map((url) => (
                        <img
                          src={url}
                          alt=""
                          loading="lazy"
                          class="zy-moment-media"
                          data-rin-lightbox-target=""
                        />
                      ))}
                    </div>
                  ) : null}
                  <footer class="zy-moment-footer">
                    <time datetime={moment.createdAt} class="zy-moment-time">
                      {formatDateTimeInTz(moment.createdAt, tz)}
                    </time>
                  </footer>
                </div>
              </article>
            ))}
          </section>
        )}

        <ZiyouPagination
          page={page}
          totalPages={totalPages}
          prevLabel={labels.prevPage}
          nextLabel={labels.nextPage}
          hrefTarget={{ basePath: "/moments", locale: site.locale, defaultLocale: site.defaultLocale }}
        />

        {needsProseEnhance ? (
          <div
            hidden
            data-rin-prose-enhance=""
            data-copy-label={site.t("entry.copyCode")}
            data-copied-label={site.t("entry.copiedCode")}
            data-has-code={hasCode}
            data-has-math={hasMath}
            data-has-mermaid={hasMermaid}
            data-has-images={hasProseImages}
          />
        ) : null}
      </div>
    </BaseLayout>
  );
}
