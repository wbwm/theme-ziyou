import type { ZiyouLabels } from "../labels.ts";

interface Props {
  labels: ZiyouLabels;
  showFloating: boolean;
  showProgress: boolean;
}

export function ZiyouFloating({ labels, showFloating, showProgress }: Props) {
  return (
    <>
      {showProgress ? (
        <div id="ziyou-loading-progress" class="zy-loading-progress" aria-hidden="true">
          <div id="ziyou-loading-progress-bar" class="zy-loading-progress-bar" />
        </div>
      ) : null}
      {showFloating ? (
        <>
          <button
            type="button"
            class="zy-float-btn zy-float-theme"
            data-ziyou-theme-toggle=""
            data-label-light={labels.themeLight}
            data-label-dark={labels.themeDark}
            data-label-auto={labels.themeAuto}
            aria-label={labels.themeDark}
            title={labels.themeDark}
          >
            <svg class="zy-icon-sunny" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
            <svg class="zy-icon-moon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          </button>
          <button
            type="button"
            class="zy-float-btn zy-float-totop"
            data-ziyou-totop=""
            aria-label={labels.backToTop}
            title={labels.backToTop}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m6 15 6-6 6 6" />
            </svg>
          </button>
        </>
      ) : null}
    </>
  );
}
