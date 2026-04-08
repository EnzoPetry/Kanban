import { useState, useEffect } from "react";
import type { Board } from "../types";
import { getBoard } from "../services/api";

export function useBoard(id: number) {
  const [board, setBoard] = useState<Board>();

  useEffect(() => {
    const fetchBoard = async () => {
      const data = await getBoard(id);
      setBoard(data[0]);
    };
    fetchBoard();
  }, [id]);

  return { board };
}
