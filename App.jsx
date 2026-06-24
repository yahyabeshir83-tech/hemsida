import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import ProductDetails from "./pages/ProductDetails";

function App() {
  return (
    <div>
      <nav>
        <Link to="/">Hem</Link> |{" "}
        <Link to="/cart">Kundvagn</Link> |{" "}
        <Link to="/checkout">Kassa</Link>
      </nav>

      <hr />

      <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/cart" element={<Cart />} />
  <Route path="/checkout" element={<Checkout />} />
  <Route path="/product/:id" element={<ProductDetails />} />
</Routes>
    </div>
  );
}

export default App;