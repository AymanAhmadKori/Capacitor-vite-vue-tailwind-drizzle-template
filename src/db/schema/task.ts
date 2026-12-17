import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const Tasks = sqliteTable("tasks", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  description: text("description"),
});

export const TaskOption = sqliteTable("task_options", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
});
