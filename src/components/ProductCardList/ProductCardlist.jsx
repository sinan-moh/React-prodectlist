import { useState ,useEffect} from "react"
import ProductCard from "../ProductCard/ProductCard";
import './ProductCardlist.css'

const ProductCardlist=()=>{
    let [ products, setProducts ] = useState([]);
    useEffect(()=>{
    feach();

    },[])
    const feach = async () => {
        try {
            const response = await fetch("https://fakestoreapi.com/products");
            const data = await response.json();
            setProducts(data);
        } catch (error) {
            console.error("Error fetching products:", error);
        }
    };
    
    return (
  <div className="product-grid">
    {products.map((product) => (
      <ProductCard key={product.id} product={product} />
    ))}
  </div>
);

}
export default ProductCardlist;