import { useState } from "react";
import type { Board } from "../types";

type BoardItemProp = {
  board: Board;
  onEdit: (name: string) => void;
  onDelete: (id: number) => void;
};

function BoardItem({ board, onDelete, onEdit }: BoardItemProp) {
  const [isEditable, setIsEditable] = useState(false);
  const [name, setName] = useState(board.name);
  const toggle = () => {
    if (isEditable) {
      onEdit(name);
    }
    setIsEditable(!isEditable);
  };
  return (
    <div className="flex items-center justify-between p-4 m-2 bg-white rounded-lg border border-gray-600">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        disabled={!isEditable}
        className={`flex-1 px-2 py-1 rounded outline-none ${
          isEditable
            ? "border border-blue-400 focus:ring-2 focus:ring-blue-300"
            : "border border-transparent bg-transparent cursor-default"
        }`}
        autoFocus={isEditable}
      />

      <div className="flex gap-2 ml-4">
        <button
          onClick={toggle}
          className="px-3 py-1 text-sm text-blue-600 border border-blue-300 rounded"
        >
          {isEditable ? "Salvar" : "Editar"}
        </button>
        <button
          onClick={() => onDelete(board.id)}
          className="px-3 py-1 text-sm text-red-600 border border-red-300 rounded"
        >
          Remover
        </button>
      </div>
    </div>
  );
}

export default BoardItem;
