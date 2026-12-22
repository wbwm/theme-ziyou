import { buildLocalizedPath } from "@openrin/i18n/routing";
import { RawHtml, RinEmptyState, type ThemePageProps } from "@openrin/theme-sdk";
import { ZiyouPageHeading } from "../components/ZiyouPageHeading.tsx";
import { getZiyouLabels } from "../labels.ts";
import { BaseLayout } from "../layouts/BaseLayout.tsx";
import type { FriendsPageSlots, FriendsPageViewModel } from "../types.ts";

export function Friends({ model, slots, render }: ThemePageProps<FriendsPageViewModel, FriendsPageSlots>) {
  const { site, friends } = model;
  const labels = getZiyouLabels(site.locale);
  const noticeHtml = model.noticeHtml?.trim() ?? "";
  const hasNotice = noticeHtml.length > 0;
  const available = friends.filter((f) => f.healthStatus !== "unreachable");
  const away = friends.filter((f) => f.healthStatus === "unreachable");
  const rssHref = buildLocalizedPath("/rss.xml", site.locale, site.defaultLocale);
  const siteUrl = `${render.origin}${buildLocalizedPath("/", site.locale, site.defaultLocale)}`;

  return (
    <BaseLayout
      site={site}
      render={render}
      headerActions={slots.headerActions}
      title={labels.friendsTitle}
      description={labels.friendsSubtitle}
    >
      <div class="zy-wrapper">
        <ZiyouPageHeading
          title={labels.friendsTitle}
          subtitle={labels.friendsSubtitle}
          aside={labels.friendsCount(friends.length)}
          action={!hasNotice ? slots.friendApply : undefined}
        />

        <section class="zy-site-info-card" aria-label={labels.siteInfo}>
          <h2>{labels.siteInfo}</h2>
          <dl>
            <div>
              <dt>{labels.siteNameLabel}</dt>
              <dd>{site.siteName}</dd>
            </div>
            <div>
              <dt>{labels.siteDescLabel}</dt>
              <dd>{site.siteDescription}</dd>
            </div>
            <div>
              <dt>{labels.siteUrlLabel}</dt>
              <dd><a class="zy-content-link" href={siteUrl}>{siteUrl}</a></dd>
            </div>
            <div>
              <dt>{labels.siteRssLabel}</dt>
              <dd><a class="zy-content-link" href={rssHref}>{`${render.origin}${rssHref}`}</a></dd>
            </div>
          </dl>
          <p class="zy-site-info-note">
            {labels.exchangeLinks}：
            {hasNotice ? (
              <a class="zy-content-link" href="#zy-friend-notice">查看说明 →</a>
            ) : slots.friendApply ? (
              slots.friendApply
            ) : (
              <a class="zy-content-link" href="/guestbook">留言告知 →</a>
            )}
          </p>
        </section>

        {friends.length === 0 ? (
          <RinEmptyState title={site.t("friends.empty")} />
        ) : (
          <>
            <div class="zy-friend-grid">
              {available.map((friend) => (
                <a
                  class="zy-friend-card"
                  href={friend.siteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div class="zy-friend-head">
                    <img
                      src={friend.avatarUrl}
                      alt={friend.name}
                      width="44"
                      height="44"
                      loading="lazy"
                      decoding="async"
                      referrerpolicy="no-referrer"
                    />
                    <h2>{friend.name}</h2>
                  </div>
                  {friend.description ? <p class="zy-friend-desc">{friend.description}</p> : null}
                </a>
              ))}
            </div>

            {away.length > 0 ? (
              <section aria-labelledby="zy-friends-away">
                <h2 class="zy-friend-section-heading" id="zy-friends-away">
                  {labels.awayHeading}
                </h2>
                <div class="zy-friend-grid">
                  {away.map((friend) => (
                    <a
                      class="zy-friend-card zy-friend-card--away"
                      href={friend.siteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <div class="zy-friend-head">
                        <img
                          src={friend.avatarUrl}
                          alt={friend.name}
                          width="44"
                          height="44"
                          loading="lazy"
                          decoding="async"
                          referrerpolicy="no-referrer"
                        />
                        <h3>{friend.name}</h3>
                      </div>
                      {friend.description ? <p class="zy-friend-desc">{friend.description}</p> : null}
                      <p class="zy-friend-status">{site.t("friends.unreachable")}</p>
                    </a>
                  ))}
                </div>
              </section>
            ) : null}
          </>
        )}

        {hasNotice ? (
          <section class="zy-friend-notice" id="zy-friend-notice">
            <div class="zy-friend-notice-header">
              <h2>{site.t("friends.applyTitle")}</h2>
              {slots.friendApply}
            </div>
            <div class="rin-prose zy-prose zy-friend-notice-body">
              <RawHtml html={noticeHtml} />
            </div>
          </section>
        ) : null}
      </div>
    </BaseLayout>
  );
}
