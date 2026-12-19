import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";

import "./Header.css";

const categories = [
  { label: "New & Featured", path: "/shop/featured" },
  { label: "Men", path: "/shop/men" },
  { label: "Women", path: "/shop/women" },
  { label: "Kids", path: "/shop/kids" },
  { label: "Jordan", path: "/shop/jordan" }
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <div className="top-bar">
        <span>Find a Store</span>
        <Link to="/login">Help</Link>
        <Link to="/signup">Join Us</Link>
        <Link to="/login">Sign In</Link>
      </div>

      <header className="site-header">
        <Link to="/" className="nike-logo" onClick={closeMenu}>
          <img src="/assets/nike-logo-192x192.svg" alt="Nike home" />
        </Link>

        <nav className={`main-navigation ${menuOpen ? "navigation-open" : ""}`}>
          {categories.map((category) => (
            <NavLink
              key={category.path}
              to={category.path}
              onClick={closeMenu}
            >
              {category.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <label className="header-search">
            <Search size={17} />
            <input type="search" placeholder="Search" aria-label="Search" />
          </label>

          <button type="button" aria-label="Favorites">
            <Heart size={20} />
          </button>

          <button type="button" aria-label="Shopping bag">
            <ShoppingBag size={20} />
          </button>

          <button
            type="button"
            className="mobile-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <div className="promo-bar">
        <strong>Enjoy 15% Off On The Nike App. Use: APP15</strong>
        <span>Download Now · T&Cs</span>
      </div>
    </>
  );
}

export default Header;