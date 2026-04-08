import BoardItem from "../components/BoardItem";
import { useBoards } from "../hooks/useBoards";
import type { Board } from "../types";

function HomePage() {
  const { board, editBoard, removeBoard } = useBoards();

  return (
    <div>
      {board.map((item: Board) => (
        <BoardItem
          key={item.id}
          board={item}
          onEdit={(name) => editBoard(item.id, name)}
          onDelete={() => removeBoard(item.id)}
        />
      ))}
    </div>
  );
}

export default HomePage;
