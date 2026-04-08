import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Card } from "../types";

type CardItemProps = {
  card: Card;
  onRemove: (id: number) => void;
};

function CardItem({ card, onRemove }: CardItemProps) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: card.id, data: { columnId: card.columnId } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing"
    >
      <span className="text-sm text-gray-700">{card.title}</span>
      <button
        className="text-gray-400 hover:text-red-500 transition-colors p-1 rounded hover:bg-red-50"
        onClick={() => onRemove(card.id)}
        title="Remover card"
        onPointerDown={(e) => e.stopPropagation()} // ✅ evita conflito com o drag
      >
        ✕
      </button>
    </div>
  );
}

export default CardItem;
