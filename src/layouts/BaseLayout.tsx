import { buildLocalizedPath } from "@openrin/i18n/routing";
import { cx, InlineScript, type SsrNode, type ThemeRenderContext, type ThemeSiteViewModel } from "@openrin/theme-sdk";
import { ZiyouFloating } from "../components/ZiyouFloating.tsx";
import { ZiyouFooter } from "../components/ZiyouFooter.tsx";
import { ZiyouHead } from "../components/ZiyouHead.tsx";
import { ZiyouHeader } from "../components/ZiyouHeader.tsx";
import { ZiyouSearchOverlay } from "../components/ZiyouSearchOverlay.tsx";
import { BODY_ENHANCE_SCRIPT } from "../components/ThemeScripts.ts";
import { getZiyouLabels } from "../labels.ts";
import { readSettingBool } from "../lib/settings.ts";

interface Props {
  site: ThemeSiteViewModel;
  render: ThemeRenderContext;
  headerActions?: SsrNode;
  title?: string;
  description?: string;
  ogImage?: string;
  ogType?: "website" | "article";
  hasMath?: boolean;
  canonicalPath?: string;
  isFeed?: boolean;
  children?: SsrNode;
}

export function BaseLayout({
  site,
  render,
  headerActions,
  title,
  description,
  ogImage,
  ogType = "website",
  hasMath = false,
  canonicalPath,
  isFeed = false,
  children,
}: Props) {
  const labels = getZiyouLabels(site.locale);
  const homeHref = buildLocalizedPath("/", site.locale, site.defaultLocale);
  const rssHref = buildLocalizedPath("/rss.xml", site.locale, site.defaultLocale);
  const searchHref = buildLocalizedPath("/search", site.locale, site.defaultLocale);
  const showSearch = readSettingBool(site, "showSearchOverlay", true) || Boolean(site.modules.search);
  const showFloating = readSettingBool(site, "showFloatingButtons", true);
  const showProgress = readSettingBool(site, "showLoadingProgress", true);
  const hasSidebars = Boolean(render.pageSidebarLeft || render.pageSidebarRight);

  const mainBody: SsrNode =
    render.pageBeforeMain || render.pageAfterMain ? (
      <>
        {render.pageBeforeMain ? <div class="rin-slot-before-main">{render.pageBeforeMain}</div> : null}
        {children}
        {render.pageAfterMain ? <div class="rin-slot-after-main">{render.pageAfterMain}</div> : null}
      </>
    ) : (
      (children ?? null)
    );

  return (
    <html
      lang={site.locale}
      class="theme-ziyou"
      data-color-mode="light"
      data-color-preference="auto"
    >
      <ZiyouHead
        site={site}
        render={render}
        title={title}
        description={description}
        ogImage={ogImage}
        ogType={ogType}
        hasMath={hasMath}
        canonicalPath={canonicalPath}
        rssHref={rssHref}
      />
      <body>
        <a class="zy-skip-link" href="#main">{labels.skipToContent}</a>

        <ZiyouFloating labels={labels} showFloating={showFloating} showProgress={showProgress} />
        <div class="zy-edge-scrim zy-edge-scrim--top" aria-hidden="true" />
        <div class="zy-edge-scrim zy-edge-scrim--bottom" aria-hidden="true" />

        <ZiyouHeader site={site} labels={labels} homeHref={homeHref} headerActions={headerActions} />
        {showSearch ? <ZiyouSearchOverlay labels={labels} searchHref={searchHref} /> : null}

        {render.pageBanner ? <div class="rin-slot-banner zy-slot-banner">{render.pageBanner}</div> : null}

        <main
          id="main"
          class={cx("zy-main", isFeed && "zy-main--feed", hasSidebars && "zy-main--slotted")}
          tabindex={-1}
        >
          {hasSidebars ? (
            <div class="rin-slot-layout zy-slot-layout">
              {render.pageSidebarLeft ? (
                <aside class="rin-slot-sidebar rin-slot-sidebar--left">{render.pageSidebarLeft}</aside>
              ) : null}
              <div class="rin-slot-main">{mainBody}</div>
              {render.pageSidebarRight ? (
                <aside class="rin-slot-sidebar rin-slot-sidebar--right">{render.pageSidebarRight}</aside>
              ) : null}
            </div>
          ) : (
            mainBody
          )}
        </main>

        <ZiyouFooter site={site} labels={labels} rssHref={rssHref} footerExtra={render.footerExtra} />

        <InlineScript code={BODY_ENHANCE_SCRIPT} />
        {render.bodyEndAssets}
        {render.bodyEndExtra}
      </body>
    </html>
  );
}
