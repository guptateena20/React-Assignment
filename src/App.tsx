import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import CartPage from "./pages/Cart";
import { Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";

export default function App() {
  return (
      <CartProvider>
        <Navbar />
        <ToastContainer position="top-right" autoClose={2000} />
        <div className="container my-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<CartPage />} />
          </Routes>
        </div>
      </CartProvider>
  );
}