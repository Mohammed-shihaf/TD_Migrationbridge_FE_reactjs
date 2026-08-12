import PropTypes from "prop-types";
import { formatMigrationStatus, routesRemaining } from "../lib/migration";

export default function MigrationStatus({ status, routes }) {
  if (!status) return <p>Loading migration status…</p>;
  return (
    <div>
      <p>{formatMigrationStatus(status)}</p>
      <p>Remaining: {routesRemaining(routes).map((r) => r.path).join(", ") || "none"}</p>
    </div>
  );
}

MigrationStatus.propTypes = {
  status: PropTypes.shape({
    migratedCount: PropTypes.number,
    totalRoutes: PropTypes.number,
    percentMigrated: PropTypes.number,
  }),
  routes: PropTypes.arrayOf(PropTypes.shape({ path: PropTypes.string, migrated: PropTypes.bool })).isRequired,
};
