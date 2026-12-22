import type { SsrNode } from "@openrin/theme-sdk";

interface Props {
  title: string;
  subtitle?: string;
  aside?: SsrNode;
  action?: SsrNode;
}

export function ZiyouPageHeading({ title, subtitle, aside, action }: Props) {
  return (
    <header class="zy-page-heading">
      <h1 class="zy-page-title">{title}</h1>
      {subtitle ? <p class="zy-page-subtitle">{subtitle}</p> : null}
      {aside || action ? (
        <div class="zy-page-meta">
          {aside ? <span class="zy-page-heading-aside">{aside}</span> : null}
          {action ? <span class="zy-page-heading-action">{action}</span> : null}
        </div>
      ) : null}
    </header>
  );
}
