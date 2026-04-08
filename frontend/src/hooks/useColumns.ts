import { useState, useEffect } from "react";
import type { Column } from "../types";
import {
  createColumn,
  deleteColumn,
  getColumnByBoards,
  updateColumn,
} from "../services/api";

export function useColumns(boardId: number) {
  const [column, setColumn] = useState<Column[]>([]);
  useEffect(() => {
    const fetchColumns = async () =>
      setColumn(await getColumnByBoards(boardId));
    fetchColumns();
  }, [boardId]);

  const addColumn = async (title: string) => {
    setColumn([...column, await createColumn(boardId, title)]);
  };

  const editColumn = async (id: number, title: string) => {
    await updateColumn(id, title);
    setColumn(
      column.map((item) => (item.id === id ? { ...item, title } : item)),
    );
  };

  const removeColumn = async (id: number) => {
    await deleteColumn(id);
    setColumn(await getColumnByBoards(boardId));
  };
  return { column, addColumn, editColumn, removeColumn };
}
