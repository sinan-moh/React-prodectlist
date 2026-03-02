import {
  FaTshirt,
  FaLaptop,
  FaHome,
  FaHeadphones
} from "react-icons/fa";

import { useDispatch, useSelector } from "react-redux";
import { setCategory } from "../../features/categories/categorySlice";
import ProductCardlist from "../ProductCardList/ProductCardlist";
import "./Home.css";
import banner from "../../assets/banner.png";

const Home = () => {
  const dispatch = useDispatch();
  const selectedCategory = useSelector(
    (state) => state.category.selectedCategory
  );

  return (
    <div className="home">
      
      {/* ===== HERO ===== */}
      <div className="hero-banner">
        <img src={banner} alt="banner" />
      </div>

      {/* ===== TOP CATEGORIES ===== */}
      <div className="top-categories">

        <div
          className={`cat-item ${
            selectedCategory === "men's clothing" ? "active" : ""
          }`}
          onClick={() => dispatch(setCategory("men's clothing"))}
        >
          <FaTshirt className="cat-icon" />
          <span>Fashion</span>
        </div>

        <div
          className={`cat-item ${
            selectedCategory === "electronics" ? "active" : ""
          }`}
          onClick={() => dispatch(setCategory("electronics"))}
        >
          <FaLaptop className="cat-icon" />
          <span>Electronics</span>
        </div>

        <div
          className={`cat-item ${
            selectedCategory === "jewelery" ? "active" : ""
          }`}
          onClick={() => dispatch(setCategory("jewelery"))}
        >
          <FaHeadphones className="cat-icon" />
          <span>Jewelry</span>
        </div>

        <div
          className={`cat-item ${
            selectedCategory === "all" ? "active" : ""
          }`}
          onClick={() => dispatch(setCategory("all"))}
        >
          <FaHome className="cat-icon" />
          <span>All</span>
        </div>

      </div>


      {/* ===== PRODUCTS ===== */}
      <div className="product-section">
        <h2>Products</h2>
        <ProductCardlist />
      </div>

    </div>
  );
};

export default Home;