import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const { addToCart } = useCart();

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  return (
    <div>
      <h1>Produkter</h1>

      <input
        type="text"
        placeholder="Sök produkt..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredProducts.map((product) => (
        <div key={product.id}>
          <img src={product.thumbnail} alt={product.title} width="150" />

          <h3>{product.title}</h3>
          <p>{product.price} kr</p>
          <Link to={`/product/${product.id}`}>
  <button>Visa detaljer</button>
</Link>

          <button onClick={() => addToCart(product)}>
            Lägg i kundvagn
          </button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default Home;