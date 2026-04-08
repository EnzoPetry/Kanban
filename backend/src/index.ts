import "dotenv/config";
import express from "express";
import {
  getBoards,
  getBoardById,
  createBoard,
  updateBoard,
  deleteBoard,
  getColumnByBoards,
  createColumn,
  updateColumn,
  deleteColumn,
  getCardsByBoard,
  createCard,
  updateCard,
  moveCardToColumn,
  // moveCard,
  reorderCard,
  deleteCard,
} from "./db/queries";
import cors from "cors";

const app = express();
const port = 3000;
app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" }));

app.get("/boards", async (req, res) => {
  const result = await getBoards();
  res.json(result);
});

app.get("/boards/:boardId", async (req, res) => {
  const result = await getBoardById(Number(req.params.boardId));
  res.json(result);
});

app.post("/boards", async (req, res) => {
  const { name } = req.body;
  const [board] = await createBoard(name);
  res.status(201).json(board);
});

app.put("/boards/:boardId", async (req, res) => {
  const { name } = req.body;
  const [board] = await updateBoard(Number(req.params.boardId), name);
  res.json(board);
});

app.delete("/boards/:boardId", async (req, res) => {
  await deleteBoard(Number(req.params.boardId));
  res.status(204).send();
});

app.get("/boards/:boardId/columns", async (req, res) => {
  const result = await getColumnByBoards(Number(req.params.boardId));
  res.json(result);
});

app.post("/boards/:boardId/columns", async (req, res) => {
  const { title, position } = req.body;
  const [column] = await createColumn(Number(req.params.boardId), title);
  res.status(201).json(column);
});

app.put("/columns/:columnId", async (req, res) => {
  const { title } = req.body;
  const [column] = await updateColumn(Number(req.params.columnId), title);
  res.json(column);
});

app.delete("/columns/:columnId", async (req, res) => {
  await deleteColumn(Number(req.params.columnId));
  res.status(204).send();
});

app.get("/board/:boardId/cards", async (req, res) => {
  const result = await getCardsByBoard(Number(req.params.boardId));
  res.json(result);
});

app.post("/columns/:columnId/cards", async (req, res) => {
  const { title } = req.body;
  const [card] = await createCard(Number(req.params.columnId), title);
  res.status(201).json(card);
});

// app.put("/cards/:id", async (req, res) => {
//   const { title, position } = req.body;
//   const [card] = await updateCard(Number(req.params.id), {
//     title,
//     position,
//   });
//   res.json(card);
// });

app.patch("/cards/:id/reorder", async (req, res) => {
  const { position } = req.body;
  await reorderCard(Number(req.params.id), position);
  res.status(204).send();
});

app.patch("/cards/:id/move", async (req, res) => {
  const { columnId, position } = req.body;
  await moveCardToColumn(Number(req.params.id), columnId, position);
  res.status(204).send();
});

app.delete("/cards/:id", async (req, res) => {
  await deleteCard(Number(req.params.id));
  res.status(204).send();
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
