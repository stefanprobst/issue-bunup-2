import * as schema from "./schema";

function defineRelations<T>(schema: T) {
  return schema;
}

export const relations = defineRelations(schema);
