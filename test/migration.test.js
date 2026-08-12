import { expect } from "chai";
import { formatMigrationStatus, routesRemaining } from "../src/lib/migration.js";

describe("formatMigrationStatus", () => {
  it("formats the migration status string", () => {
    const status = { migratedCount: 2, totalRoutes: 4, percentMigrated: 50 };
    expect(formatMigrationStatus(status)).to.equal("2/4 routes migrated (50%)");
  });
});

describe("routesRemaining", () => {
  it("filters to unmigrated routes", () => {
    const routes = [{ path: "/a", migrated: true }, { path: "/b", migrated: false }];
    expect(routesRemaining(routes)).to.deep.equal([{ path: "/b", migrated: false }]);
  });
});
