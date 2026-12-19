import { Navigate, Route, Routes } from "react-router-dom";
import { GatewayPage } from "../features/gateway/GatewayPage";
import { UniverseLayout } from "../components/layout/UniverseLayout";
import { WorldMapPage } from "../features/world-map/WorldMapPage";
import { CharactersPage } from "../features/characters/CharactersPage";
import { RelationshipsPage } from "../features/relationships/RelationshipsPage";
import { AbilitiesPage } from "../features/stands/AbilitiesPage";
import { TimelinePage } from "../features/timeline/TimelinePage";
import { NotFoundPage } from "./NotFoundPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<GatewayPage />} />
      <Route path="/universe/:slug" element={<UniverseLayout />}>
        <Route index element={<WorldMapPage />} />
        <Route path="map" element={<Navigate to=".." relative="path" replace />} />
        <Route path="characters/:entityId?" element={<CharactersPage />} />
        <Route path="relationships" element={<RelationshipsPage />} />
        <Route path="abilities/:entityId?" element={<AbilitiesPage />} />
        <Route path="timeline/:eventId?" element={<TimelinePage />} />
        <Route path="*" element={<NotFoundPage inUniverse />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
