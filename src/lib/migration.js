// Pure migration-progress formatting logic.
export function formatMigrationStatus(status) {
  return `${status.migratedCount}/${status.totalRoutes} routes migrated (${status.percentMigrated}%)`;
}

export function routesRemaining(routes) {
  return routes.filter((r) => !r.migrated);
}
