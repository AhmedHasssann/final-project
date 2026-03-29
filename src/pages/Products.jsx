import products from "../data/products";
import ProductCard from "../components/ProductCard";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Products() {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="container mt-4">
      <h2>Products</h2>

      <div className="row">
        {products.map(p => (
          <div className="col-md-4 mb-4" key={p.id}>
            <ProductCard product={p} addToCart={addToCart} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;