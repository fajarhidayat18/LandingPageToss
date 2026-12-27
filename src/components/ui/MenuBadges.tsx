import { BADGE_LABEL } from "@/lib/menuDisplay";
import type { MenuBadge } from "@/types/toss";

const PILL =
  "inline-flex items-center rounded-full px-2.5 py-0.5 font-display text-[11px] font-semibold leading-tight";

const BADGE_STYLE: Record<MenuBadge, string> = {
  SPECIAL_RAMADHAN: "bg-secondary-soft border border-border-warm text-secondary-hover",
  FAVORIT: "bg-secondary-soft border border-border-warm text-secondary-hover",
  GRATIS_MAINAN: "bg-secondary-soft border border-border-warm text-secondary-hover",
  BRANCH_EXCLUSIVE:
    "bg-accent-soft border border-border-default text-accent-primary",
};

export function MenuBadgePill({ badge }: { badge: MenuBadge }) {
  return <span className={`${PILL} ${BADGE_STYLE[badge]}`}>{BADGE_LABEL[badge]}</span>;
}

export function SoldOutPill() {
  return (
    <span
      className={`${PILL} bg-surface-subtle border border-border-subtle text-text-muted tracking-[0.06em]`}
    >
      HABIS
    </span>
  );
}
