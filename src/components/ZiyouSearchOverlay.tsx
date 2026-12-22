import type { ZiyouLabels } from "../labels.ts";

interface Props {
  labels: ZiyouLabels;
  searchHref: string;
}

export function ZiyouSearchOverlay({ labels, searchHref }: Props) {
  return (
    <section
      class="zy-search-overlay"
      data-ziyou-search-box=""
      aria-label={labels.searchTitle}
      hidden
    >
      <div class="zy-search-panel">
        <form class="zy-search-form" action={searchHref} method="get" role="search">
          <svg class="zy-search-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m16 16 4 4" />
          </svg>
          <input
            id="zy-search-input"
            type="search"
            name="q"
            aria-label={labels.searchPlaceholder}
            placeholder={labels.searchPlaceholder}
            autocomplete="off"
            enterkeyhint="search"
          />
          <button type="submit" class="zy-search-submit">{labels.searchSubmit}</button>
          <button
            type="button"
            class="zy-search-close"
            data-ziyou-search-close=""
            aria-label={labels.searchClose}
            title="Esc"
          >
            ×
          </button>
        </form>
        <p class="zy-search-hint">{labels.searchHint}</p>
      </div>
    </section>
  );
}
