import Hero from "../components/Hero";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Home() {
  const { addToCart } = useContext(CartContext);

  return (
    <>
      <Hero />

      <div className="container mt-4">
        <h2>Featured Products</h2>

        <div className="row">
          {products.map(p => (
            <div className="col-md-4 mb-4" key={p.id}>
              <ProductCard product={p} addToCart={addToCart} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;