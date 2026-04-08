import "dotenv/config";
import { drizzle } from "drizzle-orm/postgres-js";
import { and, asc, desc, eq, gt, gte, lt, lte, sql } from "drizzle-orm";
import { boards, columns, cards } from "./schema";

const db = drizzle(process.env.DATABASE_URL!);

//Boards
export const getBoards = () => db.select().from(boards);

export const getBoardById = (id: number) =>
  db
    .select()
    .from(boards)
    .where(eq(boards.id, id))
    .orderBy(asc(boards.createdAt));

export const createBoard = (name: string) =>
  db.insert(boards).values({ name }).returning();

export const updateBoard = (id: number, name: string) =>
  db.update(boards).set({ name }).where(eq(boards.id, id)).returning();

export const deleteBoard = (id: number) =>
  db.delete(boards).where(eq(boards.id, id));

//Columns
export const getColumnByBoards = (boardId: number) =>
  db
    .select()
    .from(columns)
    .where(eq(columns.boardId, boardId))
    .orderBy(asc(columns.index));

export const createColumn = async (boardId: number, title: string) => {
  return db.transaction(async (tx) => {
    const lastIndex = await tx
      .select({ index: columns.index })
      .from(columns)
      .where(eq(columns.boardId, boardId))
      .orderBy(desc(columns.index))
      .limit(1);

    const index = lastIndex[0]?.index != null ? lastIndex[0].index + 1 : 1;

    return tx.insert(columns).values({ boardId, title, index }).returning();
  });
};

export const updateColumn = (id: number, title: string) =>
  db.update(columns).set({ title }).where(eq(columns.id, id)).returning();

export const deleteColumn = async (id: number) => {
  await db.transaction(async (tx) => {
    const col = await tx
      .select({ boardId: columns.boardId, index: columns.index })
      .from(columns)
      .where(eq(columns.id, id))
      .limit(1);

    if (!col[0]) return;

    const { boardId, index } = col[0];

    await tx.delete(columns).where(eq(columns.id, id));

    await tx
      .update(columns)
      .set({ index: sql`${columns.index} - 1` })
      .where(and(eq(columns.boardId, boardId), gt(columns.index, index)));
  });
};

//Cards
export const getCardsByBoard = (boardId: number) => {
  return db
    .select({
      id: cards.id,
      title: cards.title,
      columnId: cards.columnId,
      index: cards.index,
      updatedAt: cards.updatedAt,
    })
    .from(cards)
    .innerJoin(columns, eq(cards.columnId, columns.id))
    .where(eq(columns.boardId, boardId))
    .orderBy(asc(cards.columnId), asc(cards.index));
};

export const createCard = async (columnId: number, title: string) => {
  const lastIndex = await db
    .select({ index: cards.index })
    .from(cards)
    .where(eq(cards.columnId, columnId))
    .orderBy(desc(cards.index))
    .limit(1);

  const index = lastIndex[0]?.index != null ? lastIndex[0].index + 1 : 1;

  return db.insert(cards).values({ columnId, title, index }).returning();
};

export const updateCard = (id: number, title: string) =>
  db
    .update(cards)
    .set({ title, updatedAt: new Date() })
    .where(eq(cards.id, id))
    .returning();

export const reorderCard = async (id: number, newIndex: number) => {
  await db.transaction(async (tx) => {
    const result = await tx
      .select({ columnId: cards.columnId, index: cards.index })
      .from(cards)
      .where(eq(cards.id, id))
      .limit(1);

    if (!result[0]) return;

    const { columnId, index: oldIndex } = result[0];

    if (oldIndex === newIndex) return;

    if (newIndex > oldIndex) {
      await tx
        .update(cards)
        .set({ index: sql`${cards.index} - 1` })
        .where(
          and(
            eq(cards.columnId, columnId),
            gt(cards.index, oldIndex),
            lte(cards.index, newIndex),
          ),
        );
    } else {
      await tx
        .update(cards)
        .set({ index: sql`${cards.index} + 1` })
        .where(
          and(
            eq(cards.columnId, columnId),
            gte(cards.index, newIndex),
            lt(cards.index, oldIndex),
          ),
        );
    }
    await tx
      .update(cards)
      .set({ index: newIndex, updatedAt: new Date() })
      .where(eq(cards.id, id));
  });
};

export const moveCardToColumn = async (
  id: number,
  newColumnId: number,
  newIndex: number,
) => {
  return db.transaction(async (tx) => {
    const result = await tx
      .select({
        columnId: cards.columnId,
        index: cards.index,
      })
      .from(cards)
      .where(eq(cards.id, id))
      .limit(1);

    if (!result[0]) return;

    const { columnId, index: oldIndex } = result[0];

    await tx
      .update(cards)
      .set({ index: sql`${cards.index} - 1` })
      .where(and(eq(cards.columnId, columnId), gt(cards.index, oldIndex)));

    await tx
      .update(cards)
      .set({ index: sql`${cards.index} + 1` })
      .where(and(eq(cards.columnId, newColumnId), gte(cards.index, newIndex)));

    await tx
      .update(cards)
      .set({
        columnId: newColumnId,
        index: newIndex,
        updatedAt: new Date(),
      })
      .where(eq(cards.id, id))
      .returning();
  });
};

export const deleteCard = async (id: number) => {
  await db.transaction(async (tx) => {
    const card = await tx
      .select({ columnId: cards.columnId, index: cards.index })
      .from(cards)
      .where(eq(cards.id, id))
      .limit(1);

    if (!card[0]) return;

    const { columnId, index } = card[0];

    await tx.delete(cards).where(eq(cards.id, id));

    if (!columnId) return;

    await tx
      .update(cards)
      .set({ index: sql`${cards.index} - 1` })
      .where(and(eq(cards.columnId, columnId), gt(cards.index, index)));
  });
};
