import { useState } from "react";
import type { Card, Column } from "../types";
import CardItem from "./CardItem";
import { Button, Dialog, TextField } from "@radix-ui/themes";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core";

type ColumnItemProps = {
  column: Column;
  cards: Card[];
  onRemove: (id: number) => void;
  onRemoveCard: (id: number) => void;
  onAddCard: (columnId: number, title: string) => void;
};

function ColumnItem({
  column,
  cards,
  onRemove,
  onAddCard,
  onRemoveCard,
}: ColumnItemProps) {
  const [title, setTitle] = useState("");
  const { ref } = useDroppable({
    type: "column",
  });

  const handleAddCard = async () => {
    if (!title.trim()) return;
    onAddCard(column.id, title);
    setTitle("");
  };

  return (
    <div className="flex flex-col m-2 bg-white rounded-xl shadow-md w-72 min-h-96 shrink-0">
      <div className="flex items-center justify-between px-3 py-2 border-b border-gray-200">
        <span className="flex-1 font-semibold text-gray-700 truncate">
          {column.title}
        </span>
        <button
          className="text-gray-400 hover:text-red-500 transition-colors p-1 rounded hover:bg-red-50"
          onClick={() => onRemove(column.id)}
          title="Remover coluna"
        >
          ✕
        </button>
      </div>

      <SortableContext
        items={cards.map((c) => c.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="flex-1 min-h-0 p-2 flex flex-col gap-2">
          {cards.map((item) => (
            <CardItem key={item.id} card={item} onRemove={onRemoveCard} />
          ))}
        </div>
      </SortableContext>
      <div className="p-2 border-t border-gray-100">
        <Dialog.Root>
          <Dialog.Trigger>
            <button className="w-full flex items-center gap-1 px-3 py-2 text-sm text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
              + Adicionar card
            </button>
          </Dialog.Trigger>

          <Dialog.Content>
            <Dialog.Title>Novo card</Dialog.Title>
            <Dialog.Description>Digite o nome do card.</Dialog.Description>

            <TextField.Root
              className="mt-2"
              placeholder="Nome do card"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <div className="flex justify-end gap-2 mt-4">
              <Dialog.Close>
                <Button variant="soft" color="gray">
                  Cancelar
                </Button>
              </Dialog.Close>
              <Dialog.Close>
                <Button onClick={handleAddCard}>Criar</Button>
              </Dialog.Close>
            </div>
          </Dialog.Content>
        </Dialog.Root>
      </div>
    </div>
  );
}

export default ColumnItem;
