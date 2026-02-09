import "./ProductCard.css";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">

      {/* SALE badge */}
      {product.price < 20 && <span className="badge">SALE</span>}

      {/* Image */}
      <div className="img-wrapper">
        <img
          src={product.image}
          alt={product.title}
          className="product-img"
        />
      </div>

      {/* Info */}
      <div className="product-info">
        <h3 className="product-name">{product.title}</h3>

        <p className="product-desc">
          {product.description.slice(0, 80)}...
        </p>

        <div className="product-footer">
          <span className="product-price">₹{product.price}</span>
          <button className="add-btn">🛒 Add</button>
        </div>
      </div>

    </div>
  );
};

export default ProductCard;
