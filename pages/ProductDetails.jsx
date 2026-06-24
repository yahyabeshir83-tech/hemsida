import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) {
    return <p>Laddar produkt...</p>;
  }

  return (
    <div>
      <h1>{product.title}</h1>

      <img src={product.thumbnail} alt={product.title} width="250" />

      <p>{product.description}</p>
      <p>Pris: {product.price} kr</p>
      <p>Kategori: {product.category}</p>
      <p>Betyg: {product.rating}</p>

      <button onClick={() => addToCart(product)}>
        Lägg i kundvagn
      </button>
    </div>
  );
}

export default ProductDetails;