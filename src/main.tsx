import React from "react";
import "./index.css";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import App from "./App";
import List from "./pages/List";
import New from "./pages/New";
import Detail from "./pages/Detail";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Navigate to="/tickets" replace />} />
          <Route path="/tickets" element={<List />} />
          <Route path="/tickets/new" element={<New />} />
          <Route path="/tickets/:id" element={<Detail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
