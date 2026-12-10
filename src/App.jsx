import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/layout/NavBar";
import { MenuCard } from "./components/product/MenuCard";
import Footer from "./components/layout/Footer";
import HomePage from "./components/Pages/HomePage";
import CartDrawer from "./components/layout/CartDrawer";
import { CounterProvider } from "./components/UI/CounterContext";
import { CartProvider } from "./components/cart/CartContext";
import ProductDetailPage from "./components/product/ProductDetailPage";

const App = () => {
  return (
    <CounterProvider>
      <CartProvider>
        <BrowserRouter>
          <div className="min-h-screen flex flex-col">
            <NavBar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/products" element={<MenuCard />} />
                <Route path="/products/:id" element={<ProductDetailPage />} />
              </Routes>
            </main>
            <Footer />
            <CartDrawer />
          </div>
        </BrowserRouter>
      </CartProvider>
    </CounterProvider>
  );
};

export default App;