import {
  pgTable,
  serial,
  integer,
  varchar,
  timestamp,
} from "drizzle-orm/pg-core";

export const boards = pgTable("board", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const columns = pgTable("columns", {
  id: serial("id").primaryKey(),
  boardId: integer("board_id").references(() => boards.id, {
    onDelete: "cascade",
  }),
  title: varchar("title", { length: 100 }).notNull(),
  position: integer("position").notNull(),
});

export const cards = pgTable("cards", {
  id: serial("id").primaryKey(),
  columnId: integer("column_id").references(() => columns.id, {
    onDelete: "cascade",
  }),
  title: varchar("title", { length: 255 }).notNull(),
  position: integer("position").notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
});
