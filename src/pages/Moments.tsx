import { RawHtml, RinEmptyState, type ThemePageProps } from "@openrin/theme-sdk";
import { ZiyouMomentComments } from "../components/ZiyouMomentComments.tsx";
import { ZiyouPageHeading } from "../components/ZiyouPageHeading.tsx";
import { ZiyouPagination } from "../components/ZiyouPagination.tsx";
import { getZiyouLabels } from "../labels.ts";
import { formatDateTimeInTz, resolveSiteTimeZone } from "../lib/format-time.ts";
import { BaseLayout } from "../layouts/BaseLayout.tsx";
import type { MomentsPageViewModel } from "../types.ts";

function mediaLayoutClass(count: number): string {
  if (count <= 0) return "1";
  if (count > 4) return "many";
  return String(count);
}

function authorInitial(name: string): string {
  const trimmed = name.trim();
  return trimmed ? trimmed.charAt(0).toUpperCase() : "?";
}

const INLINE_MEDIA_RE = /<p>\s*((?:<img\b[^>]*>\s*)+)<\/p>/g;

/** Split image-only paragraphs out of the memo HTML into the memo media grid. */
function extractInlineImages(html: string): { content: string; images: string[] } {
  const images: string[] = [];
  const content = html.replace(INLINE_MEDIA_RE, (_match, tags: string) => {
    const found = tags.match(/<img\b[^>]*>/g);
    if (found) images.push(...found);
    return "";
  });
  return { content: content.trim(), images };
}

function imageTagHref(tag: string): string {
  const original = tag.match(/data-rin-original-src="([^"]+)"/i);
  if (original) return original[1];
  const src = tag.match(/\bsrc="([^"]+)"/i);
  return src ? src[1] : "";
}

export function Moments({ model, slots, render }: ThemePageProps<MomentsPageViewModel>) {
  const { site, moments } = model;
  const labels = getZiyouLabels(site.locale);
  const tz = resolveSiteTimeZone(site);
  const total = model.total ?? moments.length;
  const page = Math.max(1, model.page ?? 1);
  const pageSize = Math.max(1, model.pageSize ?? 20);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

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
      <div class="zy-wrapper zy-memos-page">
        <ZiyouPageHeading title={labels.momentsTitle} subtitle={labels.momentsSubtitle} />

        {moments.length === 0 ? (
          <RinEmptyState title={site.t("moments.empty")} />
        ) : (
          <section class="zy-moments-feed memos-list" aria-label={labels.momentsTitle}>
            {moments.map((moment) => {
              const inline = extractInlineImages(moment.renderedHtml);
              const mediaCount = moment.media.length + inline.images.length;
              return (
              <article
                class="memos-item"
                data-moment-id={String(moment.id)}
                data-rin-lightbox-group=""
                data-has-media={mediaCount > 0 ? "true" : undefined}
              >
                <header class="memos-item-head">
                  <div class="memos-avatar">
                    {moment.authorAvatar ? (
                      <img src={moment.authorAvatar} alt={moment.authorName} loading="lazy" />
                    ) : (
                      <span aria-hidden="true">{authorInitial(moment.authorName)}</span>
                    )}
                  </div>
                  <div class="memos-meta">
                    <div class="memos-author-row">
                      <span class="memos-author">{moment.authorName}</span>
                    </div>
                    <div class="memos-time-row">
                      <time datetime={moment.createdAt} class="memos-time">
                        {formatDateTimeInTz(moment.createdAt, tz)}
                      </time>
                    </div>
                  </div>
                </header>

                <div class="memos-body">
                  {inline.content ? (
                    <div class="rin-prose memos-content">
                      <RawHtml html={inline.content} />
                    </div>
                  ) : null}
                  {mediaCount > 0 ? (
                    <div class={`memos-images memos-images--${mediaLayoutClass(mediaCount)}`}>
                      {moment.media.map((url) => (
                        <a class="memos-image" href={url} target="_blank" rel="noopener noreferrer">
                          <img
                            src={url}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            data-rin-lightbox-target=""
                          />
                        </a>
                      ))}
                      {inline.images.map((tag) => (
                        <a
                          class="memos-image"
                          href={imageTagHref(tag)}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <RawHtml html={tag.replace(/^<img\b/i, '<img data-rin-lightbox-target=""')} />
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>

                <ZiyouMomentComments momentId={moment.id} labels={labels} />
              </article>
              );
            })}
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
