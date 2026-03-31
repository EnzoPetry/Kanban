import "dotenv/config";
import { drizzle } from "drizzle-orm/postgres-js";
import { eq } from "drizzle-orm";
import { boards, columns, cards } from "./schema";

const db = drizzle(process.env.DATABASE_URL!);

//Boards
export const getBoards = () => db.select().from(boards);

export const getBoardById = (id: number) =>
  db.select().from(boards).where(eq(boards.id, id));

export const createBoard = (name: string) =>
  db.insert(boards).values({ name }).returning();

export const updateBoard = (id: number, name: string) =>
  db.update(boards).set({ name }).where(eq(boards.id, id)).returning();

export const deleteBoard = (id: number) =>
  db.delete(boards).where(eq(boards.id, id));

//Columns
export const getColumnByBoards = (boardId: number) =>
  db.select().from(columns).where(eq(columns.boardId, boardId));

export const createColumn = (
  boardId: number,
  title: string,
  position: number,
) => db.insert(columns).values({ boardId, title, position }).returning();

export const updateColumn = (id: number, title: string) =>
  db.update(columns).set({ title }).where(eq(columns.id, id)).returning();

export const deleteColumn = (id: number) =>
  db.delete(columns).where(eq(columns.id, id));

//Cards
export const getCardsByColumn = (columnId: number) =>
  db.select().from(cards).where(eq(cards.columnId, columnId));

export const createCard = (columnId: number, title: string, position: number) =>
  db.insert(cards).values({ columnId, title, position }).returning();

export const updateCard = (
  id: number,
  data: { title?: string; position?: number },
) =>
  db
    .update(cards)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(cards.id, id))
    .returning();

export const moveCard = (id: number, columnId: number, position: number) =>
  db
    .update(cards)
    .set({ columnId, position, updatedAt: new Date() })
    .where(eq(cards.id, id))
    .returning();

export const deleteCard = (id: number) =>
  db.delete(cards).where(eq(cards.id, id));
