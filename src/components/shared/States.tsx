import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import { useT } from "../../i18n";

export function EmptyState({
  icon = "search",
  title,
  children,
  action,
}: {
  icon?: IconName;
  title: string;
  children?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div role="status" className="flex flex-col items-center justify-center gap-3 px-6 py-14 text-center">
      <span className="grid size-12 place-items-center rounded-full border border-line text-gold">
        <Icon name={icon} size={20} />
      </span>
      <p className="font-display text-lg text-ink">{title}</p>
      {children && <div className="max-w-sm text-sm text-muted">{children}</div>}
      {action}
    </div>
  );
}

export function LoadingState({ label }: { label?: string }) {
  const t = useT();
  return (
    <div role="status" aria-live="polite" className="flex min-h-[60dvh] flex-col items-center justify-center gap-5">
      <div className="relative size-16">
        <span className="absolute inset-0 animate-spin rounded-full border border-gold/20 border-t-gold [animation-duration:1.4s]" />
        <span className="absolute inset-3 animate-spin rounded-full border border-ice/15 border-b-ice [animation-direction:reverse] [animation-duration:2s]" />
      </div>
      <p className="text-sm tracking-wide text-muted">{label ?? t("loading.universe")}</p>
    </div>
  );
}

export function ErrorState({ title, children, action }: { title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div role="alert" className="flex min-h-[50dvh] flex-col items-center justify-center gap-3 px-6 text-center">
      <span className="grid size-12 place-items-center rounded-full border border-enemy/40 text-enemy">
        <Icon name="info" size={20} />
      </span>
      <p className="font-display text-2xl text-ink">{title}</p>
      {children && <div className="max-w-md text-sm text-muted">{children}</div>}
      {action}
    </div>
  );
}
