import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="header-left">
        <h2 className="logo">ShopCart</h2>
      </div>

      <nav className="header-center">
        <a href="/">Home</a>
        <a href="/products">Products</a>
        <a href="/offers">Offers</a>
        <a href="/contact">Contact</a>
      </nav>

      <div className="header-right">
        <input
          type="text"
          placeholder="Search products..."
          className="search"
        />
        <button className="cart-btn">🛒 Cart</button>
      </div>
    </header>
  );
};

export default Header;
