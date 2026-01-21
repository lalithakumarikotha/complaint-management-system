import { mysqlTable, serial, varchar, text } from "drizzle-orm/mysql-core";

export const complaints = mysqlTable("complaints", {
  id: serial("id").primaryKey(),
  workplace: varchar("workplace", { length: 100 }),
  location: varchar("location", { length: 150 }),
  date: varchar("date", { length: 50 }),
  description: text("description"),
  anonymous: varchar("anonymous", { length: 10 }),
  name: varchar("name", { length: 100 }),
  phone: varchar("phone", { length: 20 }),
  status: varchar("status", { length: 50 }).default("Pending")
});
