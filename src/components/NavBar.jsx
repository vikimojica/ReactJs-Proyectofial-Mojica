import { Link } from "react-router-dom";
import CartWidget from "./CartWidget";

function NavBar() {
  return (
    <nav style={{ display: "flex", justifyContent: "space-between", padding: "1rem", background: "#eee" }}>
      <Link to="/">Perfumería Mojica</Link>
      <CartWidget />
    </nav>
  );
}

export default NavBar;
