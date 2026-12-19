import { Link } from "react-router-dom";
import { EmptyState } from "../shared/States";
import { useT } from "../../i18n";

export function NotFoundDetail({ kind, id, backTo }: { kind: string; id?: string; backTo: string }) {
  const t = useT();
  return (
    <EmptyState
      icon="info"
      title={t("detail.notFound.title", { kind })}
      action={
        <Link to={backTo} className="btn-ghost">
          {t("detail.backToList")}
        </Link>
      }
    >
      {t("detail.notFound.body", { kind, id })}
    </EmptyState>
  );
}
