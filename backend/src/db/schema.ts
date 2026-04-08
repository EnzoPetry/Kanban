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
  boardId: integer("board_id")
    .notNull()
    .references(() => boards.id, {
      onDelete: "cascade",
    }),
  title: varchar("title", { length: 100 }).notNull(),
  index: integer("index").notNull(),
});

export const cards = pgTable("cards", {
  id: serial("id").primaryKey(),
  columnId: integer("column_id")
    .notNull()
    .references(() => columns.id, {
      onDelete: "cascade",
    }),
  title: varchar("title", { length: 255 }).notNull(),
  index: integer("index").notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
});
