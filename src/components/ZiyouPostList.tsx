import { buildLocalizedPath } from "@openrin/i18n/routing";
import { RinEmptyState, type ThemeSiteViewModel } from "@openrin/theme-sdk";
import { readSettingBool, readSettingNumber } from "../lib/settings.ts";
import { formatDateInTz, resolveSiteTimeZone } from "../lib/format-time.ts";
import type { EntrySummaryDTO } from "../types.ts";

interface Props {
  site: ThemeSiteViewModel;
  entries: EntrySummaryDTO[];
  emptyTitle?: string;
  limit?: number;
}

export function ZiyouPostList({ site, entries, emptyTitle, limit }: Props) {
  const tz = resolveSiteTimeZone(site);
  const showTags = readSettingBool(site, "showTagsInList", true);
  const showSummary = readSettingBool(site, "showSummaryInList", false);
  const showCover = readSettingBool(site, "showCoverInList", false);
  const defaultLimit = readSettingNumber(site, "homePostLimit", 5);
  const visible = entries.slice(0, limit ?? defaultLimit);

  if (visible.length === 0) {
    return <RinEmptyState title={emptyTitle || site.t("entry.emptyPosts")} />;
  }

  return (
    <div class="zy-post-list">
      {visible.map((entry) => {
        const href = buildLocalizedPath(
          entry.path ?? `/post/${entry.slug}`,
          site.locale,
          site.defaultLocale,
        );
        const rawDate = entry.publishedAt ?? entry.updatedAt;
        const dateText = formatDateInTz(rawDate, tz);
        return (
          <article class="zy-post-item" data-rin-entry-id={String(entry.id)}>
            <div class="zy-post-item-main">
              <h3 class="zy-post-item-title">
                <a href={href}>{entry.title}</a>
              </h3>
              {showTags && entry.tags.length > 0 ? (
                <div class="zy-post-item-tags">
                  {entry.tags.map((tag) => (
                    <a
                      href={buildLocalizedPath(`/tags/${tag.slug}`, site.locale, site.defaultLocale)}
                      class="zy-tag-chip"
                    >
                      # {tag.name}
                    </a>
                  ))}
                </div>
              ) : null}
              {showCover && entry.coverImage ? (
                <a href={href} class="zy-post-item-cover" aria-hidden="true" tabindex={-1}>
                  <img src={entry.coverImage} alt="" loading="lazy" decoding="async" />
                </a>
              ) : null}
              {showSummary && entry.summary ? (
                <p class="zy-post-item-summary">{entry.summary}</p>
              ) : null}
            </div>
            <time class="zy-post-item-date" datetime={rawDate}>
              {dateText}
            </time>
          </article>
        );
      })}
    </div>
  );
}
