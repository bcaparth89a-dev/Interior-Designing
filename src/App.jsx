import "./index.css";
import "./App.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import CategoryPage from "./pages/CategoryPage";
import ProductPage from "./pages/ProductPage";
import AdminPage from "./pages/AdminPage";

import MainLayout from "./layout/MainLayout";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 🔥 USER SIDE (WITH NAVBAR LAYOUT) */}
        <Route path="/" element={<MainLayout />}>
          {/* Landing Page */}
          <Route index element={<LandingPage />} />

          {/* Category */}
          <Route path="category" element={<CategoryPage />} />

          {/* Product */}
          <Route path="product/:id" element={<ProductPage />} />
        </Route>

        {/* 🔥 ADMIN (NO LAYOUT) */}
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </BrowserRouter>
  );
}
