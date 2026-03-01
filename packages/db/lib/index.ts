import { relations } from "./relations";

export function createDatabaseService() {
  const db = {
    relations,
  };

  return db;
}
