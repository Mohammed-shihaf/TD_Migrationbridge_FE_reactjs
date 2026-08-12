import { useEffect, useState } from "react";
import WidgetList from "./components/WidgetList";
import MigrationStatus from "./components/MigrationStatus";
import { getFallbackWidgets } from "./lib/widgets";

// Migration Bridge: this is the NEW app, served at /app in the
// connected repo's route-split backend. /legacy/* serves the Angular
// app instead.
export default function App() {
  const [widgets, setWidgets] = useState(getFallbackWidgets());
  const [status, setStatus] = useState(null);
  const [routes, setRoutes] = useState([]);

  useEffect(() => {
    fetch("/api/widgets").then((r) => r.json()).then((d) => setWidgets(d.widgets)).catch(() => {});
    fetch("/api/migration/status").then((r) => r.json()).then(setStatus).catch(() => {});
    fetch("/api/migration/routes").then((r) => r.json()).then((d) => setRoutes(d.routes)).catch(() => {});
  }, []);

  return (
    <div>
      <h1>New App (React) — served at /app</h1>
      <WidgetList widgets={widgets} />
      <MigrationStatus status={status} routes={routes} />
    </div>
  );
}
