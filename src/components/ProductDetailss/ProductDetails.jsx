import { useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchSingleProduct } from "../../features/Products/productSlice";
import { addToCart } from "../../features/cart/cartSlice";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();

  const dispatch = useDispatch();

  // 🔥 Get data from Redux store
  const { singleProduct, loading, error } = useSelector(
    (state) => state.products
  );

  const title = searchParams.get("title");
  const price = searchParams.get("price");

  // 🔥 Fetch product using Redux
  useEffect(() => {
    dispatch(fetchSingleProduct(id));
  }, [dispatch, id]);

  // 🔥 Add to Cart using Redux
  const handleAddToCart = () => {
    if (!singleProduct) return;

    dispatch(addToCart(singleProduct));
    alert("Item added to cart!");
  };

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;
  if (!singleProduct) return null;

  return (
    <div className="product-container">
      <div className="product-card">

        {/* Left Side - Image */}
        <div className="product-image">
          <img
            src={singleProduct.image}
            alt={singleProduct.title}
          />
        </div>

        {/* Right Side - Details */}
        <div className="product-info">
          <h1>{singleProduct.title}</h1>
          <p className="product-category">
            {singleProduct.category}
          </p>

          <p className="product-description">
            {singleProduct.description}
          </p>

          <h2 className="product-price">
            ₹{price || singleProduct.price}
          </h2>

          <div className="button-group">
            <button
              className="btn add-cart"
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>

            <button className="btn buy-now">
              Buy Now
            </button>
          </div>

          {title && (
            <p className="url-data">
              Title from URL: {title}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;