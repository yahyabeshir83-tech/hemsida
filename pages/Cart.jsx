import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart, increaseQuantity, decreaseQuantity } = useCart();

  const totalPrice = cart.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  );

  return (
    <div>
      <h1>Kundvagn</h1>

      {cart.length === 0 ? (
        <p>Kundvagnen är tom</p>
      ) : (
        <>
          {cart.map((product) => (
            <div key={product.id}>
              <img src={product.thumbnail} alt={product.title} width="150" />

              <h3>{product.title}</h3>
              <p>Pris: {product.price} kr</p>

              <p>Antal: {product.quantity}</p>

              <button onClick={() => decreaseQuantity(product.id)}>-</button>
              <button onClick={() => increaseQuantity(product.id)}>+</button>

              <p>Summa: {product.price * product.quantity} kr</p>

              <button onClick={() => removeFromCart(product.id)}>
                Ta bort
              </button>

              <hr />
            </div>
          ))}

          <h2>Totalt pris: {totalPrice} kr</h2>

          <Link to="/checkout">
            <button>Gå till kassa</button>
          </Link>
        </>
      )}
    </div>
  );
}

export default Cart;