import { useState, useEffect } from "react";
import type { Card } from "../types";
import {
  getCardByBoard,
  createCard,
  deleteCard,
  reorderCard,
  moveCardToColumn,
} from "../services/api";

export function useCards(boardId: number) {
  const [card, setCard] = useState<Card[]>([]);
  useEffect(() => {
    const fetchCards = async () => setCard(await getCardByBoard(boardId));
    fetchCards();
  }, [boardId]);

  const addCard = async (columnId: number, title: string) => {
    setCard([...card, await createCard(columnId, title)]);
  };

  const removeCard = async (id: number) => {
    await deleteCard(id);
    setCard(await getCardByBoard(boardId));
  };

  const reorder = async (id: number, position: number) => {
    await reorderCard(id, position);
    setCard(await getCardByBoard(boardId));
  };

  const moveToColumn = async (
    id: number,
    newColumnId: number,
    position: number,
  ) => {
    console.log("moveToColumn:", { id, newColumnId, position });
    await moveCardToColumn(id, newColumnId, position);
    const updated = await getCardByBoard(boardId);
    setCard(updated);
  };

  return { card, addCard, removeCard, reorder, moveToColumn, setCard };
}
