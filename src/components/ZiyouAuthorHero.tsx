import type { ThemeSiteViewModel } from "@openrin/theme-sdk";
import { readSettingString } from "../lib/settings.ts";

interface Props {
  site: ThemeSiteViewModel;
}

export function ZiyouAuthorHero({ site }: Props) {
  const avatar = site.siteAvatar?.trim() || "";
  const bioZh = readSettingString(site, "authorBioZh") || site.siteDescription?.trim() || "";
  const bioEn = readSettingString(site, "authorBioEn");
  const hasBio = Boolean(bioZh || bioEn);

  return (
    <section class="zy-author" aria-label={site.siteName}>
      {avatar ? (
        <img class="zy-author-avatar" src={avatar} alt={site.siteName} width="70" height="70" />
      ) : (
        <div class="zy-author-avatar zy-author-avatar--fallback" aria-hidden="true">
          {site.siteName.slice(0, 1)}
        </div>
      )}
      <h1 class="zy-author-name">{site.siteName}</h1>
      {hasBio ? (
        <p
          class="zy-author-bio"
          data-ziyou-typing=""
          data-text-zh={bioZh}
          data-text-en={bioEn}
        >
          <span class="zy-bio-text">{bioZh}</span>
          <span class="zy-bio-cursor" aria-hidden="true"> / </span>
        </p>
      ) : null}
    </section>
  );
}
