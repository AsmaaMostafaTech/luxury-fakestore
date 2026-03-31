import { Link, NavLink } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { LikesContext } from "../context/LikesContext";
import { SearchContext } from "../context/SearchContext";
import { ThemeContext } from "../context/ThemeContext"; // 👈 جديد

export default function Navbar() {

  const { cartCount } = useContext(CartContext);
  const { likes } = useContext(LikesContext);
  const { searchTerm, setSearchTerm } = useContext(SearchContext);
  const { theme, toggleTheme } = useContext(ThemeContext); // 👈

  return (
    <nav className="navbar navbar-expand-md luxury-navbar">
      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand luxury-logo" to="/">
          Fake<span>Store</span>
        </Link>

        {/* Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
        >
          <i className="bi bi-list text-light fs-2"></i>
        </button>

        <div className="collapse navbar-collapse" id="mainNav">

          {/* Links */}
          <ul className="navbar-nav mx-auto gap-4">
            <li className="nav-item">
              <NavLink className="nav-link nav-lux" to="/">Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link nav-lux" to="/products">Products</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link nav-lux" to="/about">About</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link nav-lux" to="/contact">Contact</NavLink>
            </li>
          </ul>

          {/* Icons */}
          <div className="d-flex align-items-center gap-3">

            {/* 🔍 Search */}
            <input
              type="text"
              className="form-control search-input"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            {/* 🌙 / ☀️ Theme */}
            <button onClick={toggleTheme} className="nav-icon">
              {theme === "dark" ? (
                <i className="bi bi-sun"></i>
              ) : (
                <i className="bi bi-moon"></i>
              )}
            </button>

            {/* ❤️ Likes */}
            <Link to="/likes" className="nav-icon position-relative">
              <i className="bi bi-heart"></i>
              {likes.length > 0 && (
                <span className="cart-badge">{likes.length}</span>
              )}
            </Link>

            {/* 🛒 Cart */}
            <Link to="/cart" className="nav-cart position-relative">
              <i className="bi bi-cart3"></i>
              {cartCount > 0 && (
                <span className="cart-badge">{cartCount}</span>
              )}
            </Link>

          </div>
        </div>
      </div>
    </nav>
  );
}
