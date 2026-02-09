import ProductCardlist from "../ProductCardList/ProductCardlist";
import "./Home.css";

const Home = () => {
  return (
    <div className="home">
      <div className="home-header">
        <h1 className="home-title">Featured Products</h1>
        <p className="home-subtitle">
          Discover our hand-picked items just for you
        </p>
      </div>

      <ProductCardlist />
    </div>
  );
};

export default Home;

