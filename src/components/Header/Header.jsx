import "./Header.css";
import { FaSearch, FaShoppingCart, FaUser } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import { logout } from "../../features/auth/authSlice";



const Header = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  

  const dropdownRef = useRef();
  const navigate = useNavigate();

  const handleSearch = () => {
    if (search.trim() !== "") {
      navigate(`/products?search=${search}`);
      setSearch("");
      setMenuOpen(false);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
    setDropdownOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header className="header">
      
      {/* Logo */}
      <div className="header-left">
        <Link to="/" className="logo">ShopCart</Link>
      </div>

      {/* Navigation */}
      <nav className={`header-center ${menuOpen ? "active" : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/products" onClick={() => setMenuOpen(false)}>Products</Link>
        <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
        <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
      </nav>

      {/* Right Section */}
      <div className="header-right">

        {/* Search */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Search products..."
            className="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="search-btn" onClick={handleSearch}>
            <FaSearch />
          </button>
        </div>

        {/* Cart */}
        <Link to="/cart" className="cart-btn">
          <FaShoppingCart /> Cart
        </Link>

        {/* Auth Section */}
     {isAuthenticated ? (
  <div className="user-section">
    <div
      className="user-info"
      onClick={() => setDropdownOpen(!dropdownOpen)}
    >
      <FaUser className="user-icon" />
      <span className="username">{user?.name}</span>
    </div>

    {dropdownOpen && (
      <div className="user-dropdown">
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
    )}
  </div>
) : (
  <Link to="/login" className="login-btn">
    Login
  </Link>
)}

        {/* Hamburger */}
        <div
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

      </div>
    </header>
  );
};

export default Header;