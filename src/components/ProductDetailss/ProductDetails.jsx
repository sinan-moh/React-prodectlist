 import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import './ProductDetails.css'
import { addToCart } from "../../utils/cartUtils";

const ProductDetails =()=>{
  const params = useParams();
  const [searchParams] = useSearchParams();

  const [product, setProduct] = useState({});

  const title = searchParams.get("title");
  const price = searchParams.get("price");

  const handleAddToCart = () => {
  const updatedCart = addToCart(product);

  if (updatedCart) {
    alert("Item added to cart!");
  }
};

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${params.id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [params.id]);

  console.log("Search Params:", title, price);

  return (
       <div className="product-container">
      <div className="product-card">
        {/* Left Side - Image */}
        <div className="product-image">
          <img src={product.image} alt={product.title} />
        </div>

        {/* Right Side - Details */}
        <div className="product-info">
          <h1>{product.title}</h1>
          <p className="product-category">{product.category}</p>

          <p className="product-description">
            {product.description}
          </p>

          <h2 className="product-price">
            ₹{price || product.price}
          </h2>

          <div className="button-group">
            <button className="btn add-cart" onClick={handleAddToCart}>Add to Cart</button>
            <button className="btn buy-now">Buy Now</button>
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


export default ProductDetails 