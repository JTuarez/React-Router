import { NavLink, Link } from "react-router-dom";

export default function Navbar() {
  const total = 25000; // estático

  const activeStyle = ({ isActive }) => ({
    fontWeight: isActive ? "700" : "400",
    textDecoration: "none",
  });

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem 1.5rem",
        borderBottom: "1px solid #ddd",
      }}
    >
      <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        <NavLink to="/" style={activeStyle}>
          🍕 Home
        </NavLink>
        <NavLink to="/register" style={activeStyle}>
          Register
        </NavLink>
        <NavLink to="/login" style={activeStyle}>
          Login
        </NavLink>
        <NavLink to="/profile" style={activeStyle}>
          Profile
        </NavLink>
      </div>

      {/* Botón carrito -> /cart */}
      <Link to="/cart" style={{ textDecoration: "none" }}>
        🛒 Total: ${total}
      </Link>
    </nav>
  );
}
