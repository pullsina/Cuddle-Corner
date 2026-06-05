import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Confirmation from "./pages/Confirmation";
import Favorites from "./pages/Favorites";
import AboutUs from "./pages/AboutUs";
import MyAccount from "./pages/MyAccount";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CartToast from "./components/CartToast";

function App() {
  return (
    <div>
      <Header />
      {/* Den här lilla feedbacken visas oavsett var användaren lägger till en produkt. */}
      <CartToast />

      {/* Här styr React Router hela e-handelsflödet utan att sidan laddas om helt. */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/account" element={<MyAccount />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/confirmation" element={<Confirmation />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
