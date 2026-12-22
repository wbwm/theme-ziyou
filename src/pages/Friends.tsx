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
  const homeHref = buildLocalizedPath("/", site.locale, site.defaultLocale);
  const guestbookHref = buildLocalizedPath("/guestbook", site.locale, site.defaultLocale);
  const siteUrl = `${render.origin}${homeHref}`;
  const rssUrl = `${render.origin}${rssHref}`;
  const avatarUrl = site.siteAvatar?.trim()
    ? site.siteAvatar.startsWith("http")
      ? site.siteAvatar
      : `${render.origin}${site.siteAvatar.startsWith("/") ? "" : "/"}${site.siteAvatar}`
    : "";
  const applyNode = slots.friendApply ? (
    slots.friendApply
  ) : (
    <a class="zy-content-link" href={guestbookHref}>{labels.guestbookTitle}</a>
  );

  const renderFriendList = (list: typeof friends, awayFlag = false) => (
    <div class="zy-friends-container zy-links-section-list">
      {list.map((friend) => (
        <a
          class={awayFlag ? "zy-links-item zy-friend-card--away" : "zy-links-item"}
          href={friend.siteUrl}
          target="_blank"
          rel="noopener noreferrer"
          title={friend.description || friend.name}
        >
          <img
            src={friend.avatarUrl}
            alt={friend.name}
            width="32"
            height="32"
            loading="lazy"
            decoding="async"
            referrerpolicy="no-referrer"
          />
          <span class="zy-links-item-name">{friend.name}</span>
        </a>
      ))}
    </div>
  );

  return (
    <BaseLayout
      site={site}
      render={render}
      headerActions={slots.headerActions}
      title={labels.friendsTitle}
      description={labels.friendsSubtitle}
    >
      <div class="zy-wrapper">
        <ZiyouPageHeading title={labels.friendsTitle} subtitle={labels.friendsSubtitle} />

        <div class="rin-prose zy-prose zy-links-content">
          <h2>{labels.siteInfo}</h2>
          <p class="zy-links-site-info">
            {labels.siteNameLabel}：{site.siteName}
            <br />
            {labels.siteDescLabel}：{site.siteDescription}
            <br />
            {labels.siteUrlLabel}：<a class="zy-content-link" href={siteUrl}>{siteUrl}</a>
            {avatarUrl ? (
              <>
                <br />
                {labels.avatarLabel}：<a class="zy-content-link" href={avatarUrl}>{avatarUrl}</a>
              </>
            ) : null}
            <br />
            {labels.siteRssLabel}：<a class="zy-content-link" href={rssHref}>{rssUrl}</a>
            <br />
            <b>{labels.exchangeLinks}</b>：{applyNode}
          </p>

          {friends.length === 0 ? (
            <RinEmptyState title={site.t("friends.empty")} />
          ) : (
            <>
              <h2>{available.length > 0 ? labels.friendsSectionHeading : labels.awayHeading}</h2>
              {available.length > 0 ? renderFriendList(available) : null}
              {away.length > 0 ? (
                <>
                  {available.length > 0 ? <h2>{labels.awayHeading}</h2> : null}
                  {renderFriendList(away, true)}
                </>
              ) : null}
            </>
          )}

          {hasNotice ? (
            <section class="zy-friend-notice" id="zy-friend-notice">
              <h2>{site.t("friends.applyTitle")}</h2>
              <RawHtml html={noticeHtml} />
            </section>
          ) : null}
        </div>
      </div>
    </BaseLayout>
  );
}
