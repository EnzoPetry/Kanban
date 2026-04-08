import { useState, useEffect } from "react";
import type { Board } from "../types";
import {
  createBoard,
  deleteBoard,
  getBoards,
  updateBoard,
} from "../services/api";

export function useBoards() {
  const [board, setBoard] = useState<Board[]>([]);
  useEffect(() => {
    const fetchBoards = async () => setBoard(await getBoards());
    fetchBoards();
  }, []);

  const addBoard = async (name: string) => {
    setBoard([...board, await createBoard(name)]);
  };

  const editBoard = async (id: number, name: string) => {
    await updateBoard(id, name);
    setBoard(board.map((item) => (item.id === id ? { ...item, name } : item)));
  };

  const removeBoard = async (id: number) => {
    await deleteBoard(id);
    setBoard(board.filter((item) => item.id !== id));
  };
  return { board, addBoard, editBoard, removeBoard };
}
