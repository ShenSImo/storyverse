import { Link, useParams } from "react-router-dom";
import { ErrorState } from "../components/shared/States";
import { Brand } from "../components/navigation/Brand";
import { paths } from "../utils/paths";

export function NotFoundPage({ inUniverse = false }: { inUniverse?: boolean }) {
  const { slug } = useParams();
  const body = (
    <ErrorState
      title="This page isn't part of the story"
      action={
        <Link to={inUniverse && slug ? paths.map(slug) : "/"} className="btn-primary mt-2">
          {inUniverse ? "Return to the world map" : "Back to the gateway"}
        </Link>
      }
    >
      The link may be outdated, or the record may not exist in this demo dataset.
    </ErrorState>
  );
  if (inUniverse) return body;
  return (
    <div className="min-h-dvh">
      <header className="flex h-16 items-center border-b border-line px-5">
        <Brand />
      </header>
      {body}
    </div>
  );
}
