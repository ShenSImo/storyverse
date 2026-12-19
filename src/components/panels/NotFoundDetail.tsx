import { Link } from "react-router-dom";
import { EmptyState } from "../shared/States";

export function NotFoundDetail({ kind, id, backTo }: { kind: string; id?: string; backTo: string }) {
  return (
    <EmptyState
      icon="info"
      title={`No ${kind} found`}
      action={
        <Link to={backTo} className="btn-ghost">
          Back to the list
        </Link>
      }
    >
      There is no {kind} with the id <code className="text-ink">{id}</code> in this demo dataset.
    </EmptyState>
  );
}
