import { Button, Dialog, TextField } from "@radix-ui/themes";
import ColumnItem from "../components/ColumnItem";
import { useBoard } from "../hooks/useBoard";
import { useColumns } from "../hooks/useColumns";
import type { Column } from "../types";
import { useParams } from "react-router-dom";
import { useState } from "react";
import { DndContext, closestCenter, type DragEndEvent } from "@dnd-kit/core";
import { useCards } from "../hooks/useCards";

function BoardPage() {
  const { id } = useParams<string>();
  const { board } = useBoard(Number(id));
  const { column: columns, addColumn, removeColumn } = useColumns(Number(id));
  const {
    card: cards,
    addCard,
    removeCard,
    reorder,
    moveToColumn,
  } = useCards(Number(id));
  const [title, setTitle] = useState("");

  if (!board) return null;

  const handleAddColumn = async () => {
    if (!title.trim()) return;
    await addColumn(title);
    setTitle("");
  };

  const handleDragEnd = async ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;

    const activeId = Number(active.id);
    const activeColumnId = active.data.current?.columnId;
    const overColumnId = over.data.current?.columnId ?? Number(over.id);
    const overIndex = over.data.current?.sortable?.index ?? 0;

    console.log({ activeId, activeColumnId, overColumnId, overIndex }); // ✅

    if (activeColumnId === overColumnId) {
      await reorder(activeId, overIndex + 1);
    } else {
      await moveToColumn(activeId, overColumnId, overIndex + 1);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <div className="flex items-center justify-between px-6 py-4 bg-white shadow-sm border-b border-gray-200">
        <h1 className="text-xl font-bold text-gray-800">{board.name}</h1>

        <Dialog.Root>
          <Dialog.Trigger>
            <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors">
              + Adicionar coluna
            </button>
          </Dialog.Trigger>

          <Dialog.Content>
            <Dialog.Title>Nova coluna</Dialog.Title>
            <Dialog.Description>Digite o nome da coluna.</Dialog.Description>

            <TextField.Root
              className="mt-2"
              placeholder="Nome da coluna"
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
                <Button onClick={handleAddColumn}>Criar</Button>
              </Dialog.Close>
            </div>
          </Dialog.Content>
        </Dialog.Root>
      </div>

      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <div className="flex flex-1 p-4 gap-2">
          {columns.map((item: Column) => (
            <ColumnItem
              key={item.id}
              column={item}
              cards={cards.filter((c) => c.columnId === item.id)}
              onRemove={removeColumn}
              onRemoveCard={removeCard}
              onAddCard={addCard}
            />
          ))}
        </div>
      </DndContext>
    </div>
  );
}

export default BoardPage;
