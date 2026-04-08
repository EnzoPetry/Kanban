import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import HomePage from "./page/Home.tsx";
import BoardPage from "./page/Board.tsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Theme } from "@radix-ui/themes";
import "@radix-ui/themes/styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Theme>
        <Routes>
          <Route path="/" element={<HomePage />}></Route>
          <Route path="/board/:id" element={<BoardPage />}></Route>
        </Routes>
      </Theme>
    </BrowserRouter>
  </StrictMode>,
);
