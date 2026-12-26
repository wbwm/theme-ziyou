import type { ZiyouLabels } from "../labels.ts";

interface Props {
  momentId: number;
  labels: ZiyouLabels;
}

export function ZiyouMomentComments({ momentId, labels }: Props) {
  return (
    <section
      class="zy-mc"
      data-zy-moment-comments=""
      data-moment-id={String(momentId)}
      data-label-comments={labels.mcComments}
      data-label-empty={labels.mcEmpty}
      data-label-pending={labels.mcPending}
      data-label-sent={labels.mcSent}
      data-label-failed={labels.mcFailed}
      aria-label={labels.mcComments}
    >
      <button
        type="button"
        class="zy-mc-toggle"
        data-zy-mc-toggle=""
        aria-expanded="false"
        aria-controls={`zy-mc-panel-${momentId}`}
      >
        <svg
          class="zy-mc-toggle-icon"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
        <span data-zy-mc-count>{labels.mcComments}</span>
      </button>
      <div
        id={`zy-mc-panel-${momentId}`}
        class="zy-mc-panel"
        data-zy-mc-panel=""
        hidden
      >
        <ul class="zy-mc-list" data-zy-mc-list="" />
        <form class="zy-mc-form" data-zy-mc-form="" novalidate>
          <div class="zy-mc-fields">
            <input
              type="text"
              name="guestName"
              maxlength="40"
              autocomplete="nickname"
              placeholder={labels.mcName}
              aria-label={labels.mcName}
              required
            />
            <input
              type="email"
              name="guestEmail"
              maxlength="120"
              autocomplete="email"
              placeholder={labels.mcEmail}
              aria-label={labels.mcEmail}
            />
            <input
              type="url"
              name="guestWebsite"
              maxlength="200"
              autocomplete="url"
              placeholder={labels.mcWebsite}
              aria-label={labels.mcWebsite}
            />
          </div>
          <div class="zy-mc-compose">
            <textarea
              name="content"
              rows="2"
              maxlength="2000"
              placeholder={labels.mcPlaceholder}
              aria-label={labels.mcPlaceholder}
              required
            />
            <button type="submit" class="zy-mc-submit" data-zy-mc-submit="">
              {labels.mcSubmit}
            </button>
          </div>
          <p class="zy-mc-status" data-zy-mc-status="" aria-live="polite" />
        </form>
      </div>
    </section>
  );
}
