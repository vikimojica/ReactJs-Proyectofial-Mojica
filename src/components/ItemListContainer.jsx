import productos from "../data/products";
import { Link } from "react-router-dom";

function ItemListContainer() {
  return (
    <div style={{ padding: "1rem" }}>
      <h2>Catálogo de Perfumes</h2>
      <ul>
        {productos.map((p) => (
          <li key={p.id}>
            {p.nombre} - ${p.precio}
            <Link to={`/detalle/${p.id}`}> Ver detalle</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ItemListContainer;
