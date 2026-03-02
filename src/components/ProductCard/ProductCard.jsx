import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import "./ProductCard.css";
import { addToCart } from "../../features/cart/cartSlice";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    alert("Item added to cart!");
  };

  return (
    <div className="product-card">

      {product.price < 20 && <span className="badge">SALE</span>}

      <Link className="link" to={`/products/${product.id}`}>
        <div className="img-wrapper">
          <img
            src={product.image}
            alt={product.title}
            className="product-img"
          />
        </div>
      </Link>

      <div className="product-info">
        <h3 className="product-name">{product.title}</h3>

        <p className="product-desc">
          {product.description.slice(0, 80)}...
        </p>

        <div className="product-footer">
          <span className="product-price">
            ₹{product.price}
          </span>

          <button
            className="add-btn"
            onClick={handleAddToCart}
          >
            🛒 Add
          </button>
        </div>
      </div>

    </div>
  );
};

export default ProductCard;