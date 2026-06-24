import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Checkout() {
  const { cart, clearCart } = useCart();
  const [ordered, setOrdered] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    clearCart();
    setOrdered(true);
  }

  if (ordered) {
    return (
      <div>
        <h1>Tack för din beställning!</h1>
        <p>Din order är mottagen.</p>

        <Link to="/">
          <button>Tillbaka till produkter</button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Kassa</h1>

      {cart.length === 0 ? (
        <p>Din kundvagn är tom.</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Namn" required />
          <br />

          <input type="text" placeholder="Adress" required />
          <br />

          <input type="email" placeholder="E-post" required />
          <br />

          <button type="submit">Slutför order</button>
        </form>
      )}
    </div>
  );
}

export default Checkout;