import { createDatabaseService } from "@repo/db";

// error TS4023: Exported variable 'db' has or is using name 'schema' from external module "packages/db/dist/index" but cannot be named.
export const db = createDatabaseService();
