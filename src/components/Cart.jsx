import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();

  if (cart.length === 0) return <p>Carrito vacío</p>;

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Carrito</h2>
      <ul>
        {cart.map((p) => (
          <li key={p.id}>
            {p.nombre} - ${p.precio}
            <button onClick={() => removeFromCart(p.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
      <button onClick={clearCart}>Vaciar carrito</button>
    </div>
  );
}

export default Cart;
