import { Icon, RawHtml, type SsrNode, type ThemeNavItem, type ThemeSiteViewModel } from "@openrin/theme-sdk";
import { ChevronDown, Settings } from "lucide";
import type { ZiyouLabels } from "../labels.ts";
import { readSettingBool } from "../lib/settings.ts";

type ZiyouNavItem = ThemeNavItem & {
  readonly folded?: boolean;
  readonly children?: readonly ThemeNavItem[];
};

interface Props {
  site: ThemeSiteViewModel;
  labels: ZiyouLabels;
  homeHref: string;
  headerActions?: SsrNode;
}

function hasChildren(
  item: ZiyouNavItem,
): item is ZiyouNavItem & { readonly children: readonly ThemeNavItem[] } {
  return Array.isArray(item.children) && item.children.length > 0;
}

function isItemActive(item: ZiyouNavItem): boolean {
  if (item.active) return true;
  return Boolean(item.children?.some((child) => child.active));
}

function renderNavIcon(item: ZiyouNavItem) {
  if (!item.iconSvg && !item.iconUrl) return null;
  const activeSvg = item.active ? item.activeIconSvg || item.iconSvg : item.iconSvg;
  const activeUrl = item.active ? item.activeIconUrl || item.iconUrl : item.iconUrl;
  return (
    <span class="rin-nav-icon" aria-hidden="true">
      {activeSvg ? (
        <RawHtml html={activeSvg} />
      ) : activeUrl ? (
        <img src={activeUrl} alt="" decoding="async" />
      ) : null}
    </span>
  );
}

function renderLeafLink(item: ZiyouNavItem, menuItem: boolean) {
  const hasIcon = Boolean(item.iconSvg || item.iconUrl);
  const iconOnly = !menuItem && Boolean(item.iconOnly && hasIcon);
  const tooltip = item.tooltip?.trim() || (iconOnly ? item.label : undefined);
  return (
    <a
      href={item.href}
      class={menuItem ? "zy-nav-menu-item" : iconOnly ? "zy-nav-link--icon-only" : undefined}
      data-rin-nav-item={menuItem ? undefined : ""}
      aria-current={item.active ? "page" : undefined}
      aria-label={iconOnly ? item.label : undefined}
      title={tooltip}
      data-rin-tooltip={menuItem ? undefined : tooltip}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noopener noreferrer" : undefined}
    >
      {renderNavIcon(item)}
      {iconOnly ? <span class="rin-nav-label-sr">{item.label}</span> : item.label}
    </a>
  );
}

function renderGroupDropdown(
  item: ZiyouNavItem & { readonly children: readonly ThemeNavItem[] },
  index: number,
  idPrefix: string,
) {
  const active = isItemActive(item);
  const menuId = `${idPrefix}-nav-menu-${index}`;
  return (
    <div
      class={active ? "zy-nav-dropdown is-active" : "zy-nav-dropdown"}
      data-rin-nav-item=""
      data-rin-nav-group=""
    >
      <button
        type="button"
        class="zy-nav-trigger"
        aria-expanded="false"
        aria-controls={menuId}
        aria-current={active ? "true" : undefined}
      >
        {renderNavIcon(item)}
        <span>{item.label}</span>
        <span class="zy-nav-chevron" aria-hidden="true">
          <Icon icon={ChevronDown} size={12} />
        </span>
      </button>
      <div id={menuId} class="zy-nav-menu" hidden>
        {item.children.map((child) => renderLeafLink(child, true))}
      </div>
    </div>
  );
}

function renderFoldedItem(item: ZiyouNavItem) {
  if (!hasChildren(item)) return renderLeafLink(item, true);
  return (
    <div class="zy-nav-menu-group">
      <div class="zy-nav-menu-heading">{item.label}</div>
      {item.children.map((child) => renderLeafLink(child, true))}
    </div>
  );
}

const SUN_SVG = (
  <svg class="zy-icon-sunny" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);

const MOON_SVG = (
  <svg class="zy-icon-moon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

export function ZiyouHeader({ site, labels, homeHref, headerActions }: Props) {
  const navItems: readonly ZiyouNavItem[] = site.navItems.filter((item) => {
    if (hasChildren(item)) return true;
    const path = (item.href.split(/[?#]/)[0] ?? "").replace(/\/+$/, "");
    return !/(^|\/)circle$/i.test(path);
  });
  const pinnedItems = navItems.filter((item) => !item.folded);
  const foldedItems = navItems.filter((item) => Boolean(item.folded));
  const hasFolded = foldedItems.length > 0;
  const hasFoldedActive = foldedItems.some(isItemActive);
  const showSearch = readSettingBool(site, "showSearchOverlay", true) || Boolean(site.modules.search);
  const showAdminEntry = site.embeddedAdminEnabled && readSettingBool(site, "showAdminEntry", true);
  const isSearchLeaf = (item: ZiyouNavItem) =>
    !hasChildren(item) &&
    (item.label.trim() === labels.searchSubmit || /(^|\/)search\/?$/i.test(item.href.split(/[?#]/)[0] ?? ""));
  const desktopItems = showSearch ? pinnedItems.filter((item) => !isSearchLeaf(item)) : pinnedItems;

  return (
    <header class="zy-header">
      <div class="zy-navbar">
        <nav class="zy-menu" aria-label="Main Navigation">
          <a href={homeHref} class="zy-logo" aria-label={site.siteName}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20 10.5V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8.5" />
              <path d="M2 12l10-9 10 9" />
              <path d="M12 15v6" />
            </svg>
          </a>

          <button
            class="zy-nav-toggle"
            type="button"
            aria-label={labels.menuOpen}
            aria-expanded="false"
            aria-controls="zy-site-nav"
            data-open-label={labels.menuOpen}
            data-close-label={labels.menuClose}
            hidden
          >
            <span class="zy-nav-icon" aria-hidden="true" />
          </button>

          <div class="zy-trigger">
            <ul class="zy-trigger-container">
              {desktopItems.map((item, index) => (
                <li>
                  {hasChildren(item) ? renderGroupDropdown(item, index, "zy-desktop") : renderLeafLink(item, false)}
                </li>
              ))}
              {showSearch ? (
                <li class="zy-menu-search">
                  <button
                    type="button"
                    class="zy-search-trigger"
                    data-ziyou-search-open=""
                    aria-label={labels.searchPlaceholder}
                    title={labels.searchShortcut}
                  >
                    <span class="zy-search-trigger-label">{labels.searchSubmit}</span>
                  </button>
                </li>
              ) : null}
              <li class="zy-menu-separator" aria-hidden="true">
                <span>|</span>
              </li>
            </ul>

            <div class="zy-header-actions">
              <button
                type="button"
                class="zy-icon-btn zy-mode-btn"
                data-ziyou-theme-toggle="cycle"
                data-label-light={labels.themeLight}
                data-label-dark={labels.themeDark}
                data-label-auto={labels.themeAuto}
                aria-label={labels.themeAuto}
                title={labels.themeAuto}
              >
                {SUN_SVG}
                {MOON_SVG}
              </button>
              {headerActions}
              {showAdminEntry ? (
                <a
                  href="/admin/"
                  class="zy-icon-btn zy-admin-entry"
                  aria-label={labels.adminDashboard}
                  title={labels.adminDashboard}
                >
                  <Icon icon={Settings} size={16} />
                </a>
              ) : null}
            </div>
          </div>
        </nav>

        <nav id="zy-site-nav" class="zy-nav" aria-label="Site navigation" aria-hidden="true">
          <div class="zy-nav-auto-slot" data-rin-nav-auto-slot="" />
          {pinnedItems.map((item, index) => (
            hasChildren(item) ? renderGroupDropdown(item, index, "zy-mobile") : renderLeafLink(item, false)
          ))}
          {hasFolded ? (
            <div class="zy-nav-dropdown">
              <button type="button" class="zy-nav-trigger" aria-expanded="false">
                <span>{labels.navMore}</span>
                <span class="zy-nav-chevron" aria-hidden="true">
                  <Icon icon={ChevronDown} size={12} />
                </span>
              </button>
              <div class="zy-nav-menu" hidden>
                {foldedItems.map((item) => renderFoldedItem(item))}
              </div>
            </div>
          ) : null}
          {site.localeLinks.length > 1 ? (
            <div class="zy-nav-footer-actions">
              {site.localeLinks.map((link) => (
                <a
                  href={link.href}
                  class="zy-nav-menu-item"
                  lang={link.locale}
                  hreflang={link.locale}
                  aria-current={link.active ? "page" : undefined}
                >
                  {link.label}
                </a>
              ))}
            </div>
          ) : null}
        </nav>
      </div>
    </header>
  );
}
