export type Board = {
  id: number;
  name: string;
  createdAt: string;
};

export type Column = {
  id: number;
  boardId: number;
  title: string;
  position: number;
};

export type Card = {
  id: number;
  columnId: number;
  title: string;
  position: number;
  updatedAt: string;
};
