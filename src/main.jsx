import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Watchlist from "./pages/Watchlist";
import "./index.css";

// Simple app router: send everything to the Watchlist for now
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/watchlist" element={<Watchlist />} />
        {/* Default route redirects to /watchlist */}
        <Route path="*" element={<Navigate to="/watchlist" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

