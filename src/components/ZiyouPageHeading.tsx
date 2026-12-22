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
      <div class="zy-page-heading-top">
        <h1>{title}</h1>
        {aside ? <span class="zy-page-heading-aside">{aside}</span> : null}
      </div>
      {subtitle ? <p class="zy-page-subtitle">{subtitle}</p> : null}
      {action ? <div class="zy-page-heading-action">{action}</div> : null}
    </header>
  );
}
