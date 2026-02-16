import {
  FaTshirt,
  FaMobileAlt,
  FaLaptop,
  FaHome,
  FaHeadphones,
  FaTags,
  FaBolt,
  FaTruck,
  FaCreditCard
} from "react-icons/fa";

import ProductCardlist from "../ProductCardList/ProductCardlist";
import "./Home.css";
import banner from "../../assets/banner.png";

const Home = () => {
  return (
    <div className="home">

      {/* ===== TOP CATEGORIES ===== */}
      <div className="top-categories">
        <div className="cat-item">
          <FaTshirt className="cat-icon" />
          <span>Fashion</span>
        </div>

        <div className="cat-item">
          <FaMobileAlt className="cat-icon" />
          <span>Mobiles</span>
        </div>

        <div className="cat-item">
          <FaLaptop className="cat-icon" />
          <span>Electronics</span>
        </div>

        <div className="cat-item">
          <FaHome className="cat-icon" />
          <span>Home</span>
        </div>

        <div className="cat-item">
          <FaHeadphones className="cat-icon" />
          <span>Accessories</span>
        </div>
      </div>

      {/* ===== HERO ===== */}
      <div className="hero-banner">
        <img src={banner} alt="banner" />
      </div>

      <div className="promo-section">
        <div className="promo-card">
          <FaTags className="promo-icon" />
          <span>Up to 70% OFF</span>
        </div>

        <div className="promo-card">
          <FaBolt className="promo-icon" />
          <span>Flash Sale</span>
        </div>

        <div className="promo-card">
          <FaTruck className="promo-icon" />
          <span>Free Delivery</span>
        </div>

        <div className="promo-card">
          <FaCreditCard className="promo-icon" />
          <span>No Cost EMI</span>
        </div>
      </div>

      <div className="product-section">
        <h2>Best of Fashion</h2>
        <ProductCardlist category="men's clothing" />
      </div>

      <div className="product-section">
        <h2>Top Electronics</h2>

        <div className="horizontal-scroll">
          <ProductCardlist category="electronics" />
        </div>
      </div>

      <div className="product-section">
        <h2>Premium Jewelry</h2>
        <ProductCardlist category="jewelery" />
      </div>

    </div>
  );
};

export default Home;
