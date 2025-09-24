import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const materialOut = sqliteTable("material_out", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  item: text("item").notNull(),
  amount: text("amount").notNull(),
  location: text("location").notNull(),
  date: text("date").notNull(),
});
