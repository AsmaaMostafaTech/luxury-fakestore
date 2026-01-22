import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import { BrowserRouter } from "react-router-dom";

import { CartProvider } from "./context/CartContext";
import { LikesProvider } from "./context/LikesContext";
import { SearchProvider } from "./context/SearchContext";
import { ThemeProvider } from "./context/ThemeContext"; // ✅ مهم جدًا

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>       {/* 🌙☀️ */}
        <SearchProvider>    {/* 🔍 */}
          <CartProvider>    {/* 🛒 */}
            <LikesProvider> {/* ❤️ */}
              <App />
            </LikesProvider>
          </CartProvider>
        </SearchProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);
