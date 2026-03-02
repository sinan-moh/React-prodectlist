import { useEffect, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useLocation } from "react-router-dom";
import { fetchProducts } from "../../features/Products/productSlice";
import ProductCard from "../ProductCard/ProductCard";
import "./ProductCardlist.css";

const ProductCardlist = () => {
  const dispatch = useDispatch();

  const { items, loading } = useSelector((state) => state.products);
  const selectedCategory = useSelector(
    (state) => state.category.selectedCategory
  );

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const searchTerm = queryParams.get("search");

  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, items.length]);

  const filteredProducts = useMemo(() => {
    let result = items;

    if (selectedCategory !== "all") {
      result = result.filter(
        (item) => item.category === selectedCategory
      );
    }

    if (searchTerm) {
      result = result.filter((item) =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return result;
  }, [items, selectedCategory, searchTerm]);

  if (loading) return <h2>Loading...</h2>;

  if (!loading && filteredProducts.length === 0)
    return <h2>No products found</h2>;

  return (
    <div className="product-grid">
      {filteredProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductCardlist;