import { pgTable, uuid, text, timestamp, index } from "drizzle-orm/pg-core";
import { user } from "../auth/schema";
export const notes = pgTable(
  "notes",
  {
    id: uuid().defaultRandom().primaryKey(),
    owner: text()
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    body: text().notNull(),
    created: timestamp({ withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("notes_owner").on(t.owner)],
);
