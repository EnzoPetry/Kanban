const url = "http://localhost:3000";

export const getBoards = async () => {
  const response = await fetch(url + "/boards");
  return await response.json();
};

export const getBoard = async (id: number) => {
  const response = await fetch(url + `/boards/${id}`);
  return await response.json();
};

export const createBoard = async (name: string) => {
  const response = await fetch(url + `/boards`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name }),
  });
  return await response.json();
};

export const updateBoard = async (id: number, name: string) => {
  const response = await fetch(url + `/boards/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name }),
  });
  return await response.json();
};

export const deleteBoard = async (id: number) => {
  await fetch(url + `/boards/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const getColumnByBoards = async (boardId: number) => {
  const response = await fetch(url + `/boards/${boardId}/columns`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return await response.json();
};

export const createColumn = async (boardId: number, title: string) => {
  const response = await fetch(url + `/boards/${boardId}/columns`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title }),
  });
  return await response.json();
};

export const updateColumn = async (id: number, title: string) => {
  const response = await fetch(url + `/columns/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title }),
  });
  return await response.json();
};

export const deleteColumn = async (id: number) => {
  await fetch(url + `/columns/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const getCardByBoard = async (boardId: number) => {
  const response = await fetch(url + `/board/${boardId}/cards`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return await response.json();
};

export const createCard = async (columnsId: number, title: string) => {
  const response = await fetch(url + `/columns/${columnsId}/cards`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title }),
  });
  return await response.json();
};

export const updateCard = async (id: number, title: string) => {
  const response = await fetch(url + `/cards/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title }),
  });
  return await response.json();
};

export const deleteCard = async (id: number) => {
  await fetch(url + `/cards/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const reorderCard = async (id: number, position: number) => {
  await fetch(url + `/cards/${id}/reorder`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ position }),
  });
};

export const moveCardToColumn = async (
  id: number,
  columnId: number,
  position: number,
) => {
  await fetch(url + `/cards/${id}/move`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ columnId, position }),
  });
};
