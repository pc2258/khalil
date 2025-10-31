import { Link, NavLink, useNavigate } from "react-router-dom";
import DarkModeToggle from "./DarkModeToggle";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="inner container-page">
        {/* Logo */}
        <div className="brand">
          <span style={{ fontSize: "22px" }}>🍕</span>
          <Link to="/" className="brand-link">
  Pizza Pete’s
</Link>

        </div>

        {/* Navigation Links */}
        <nav className="nav">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "active" : undefined)}
          >
            Accueil
          </NavLink>

          {!user && <NavLink to="/login">Connexion</NavLink>}
          {!user && <NavLink to="/register">Inscription</NavLink>}
          {user && <NavLink to="/profile">Profil</NavLink>}
          {user?.role === "admin" && (
            <NavLink to="/admin/users">Admin</NavLink>
          )}
        </nav>

        {/* Actions: Theme + Buttons */}
        <div
          style={{
            display: "flex",
            gap: "8px",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <DarkModeToggle />
          {user ? (
            <button className="btn btn-muted" onClick={logout}>
              Déconnexion
            </button>
          ) : (
            <Link to="/login" className="btn btn-primary">
              Commander
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
