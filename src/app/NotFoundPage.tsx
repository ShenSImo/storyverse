import { Link, useParams } from "react-router-dom";
import { ErrorState } from "../components/shared/States";
import { Brand } from "../components/navigation/Brand";
import { paths } from "../utils/paths";
import { useT } from "../i18n";
import { LanguageToggle } from "../i18n/LanguageToggle";

export function NotFoundPage({ inUniverse = false }: { inUniverse?: boolean }) {
  const { slug } = useParams();
  const t = useT();
  const body = (
    <ErrorState
      title={t("notFound.title")}
      action={
        <Link to={inUniverse && slug ? paths.map(slug) : "/"} className="btn-primary mt-2">
          {inUniverse ? t("common.returnToMap") : t("layout.backGateway")}
        </Link>
      }
    >
      {t("notFound.body")}
    </ErrorState>
  );
  if (inUniverse) return body;
  return (
    <div className="min-h-dvh">
      <header className="flex h-16 items-center justify-between border-b border-line px-5">
        <Brand />
        <LanguageToggle />
      </header>
      {body}
    </div>
  );
}
