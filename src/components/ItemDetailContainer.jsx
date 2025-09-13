import { useParams } from "react-router-dom";
import productos from "../data/products";
import { useCart } from "../context/CartContext";

function ItemDetailContainer() {
  const { idItem } = useParams();
  const { addToCart } = useCart();
  const producto = productos.find((p) => p.id === idItem);

  if (!producto) return <p>Producto no encontrado</p>;

  return (
    <div style={{ padding: "1rem" }}>
      <h2>{producto.nombre}</h2>
      <p>{producto.descripcion}</p>
      <p>Precio: ${producto.precio}</p>
      <button onClick={() => addToCart(producto)}>Agregar al carrito</button>
    </div>
  );
}

export default ItemDetailContainer;
