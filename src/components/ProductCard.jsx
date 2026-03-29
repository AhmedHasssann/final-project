import { Link } from "react-router-dom";
function ProductCard({ product, addToCart }) {
  return (
    <div className="card shadow-lg border-0 h-100 product-card">
      <img
        src={product.image}
        className="card-img-top product-img"
        style={{ height: "200px", objectFit: "cover" }}
      />

      <div className="card-body text-center d-flex flex-column">
        <h5>{product.name}</h5>

        <div className="price-box mb-2">
          <span className="text-success fw-bold">
            {product.price} EGP
          </span>
        </div>

        <div className="mt-auto">
          <Link
            to={`/product/${product.id}`}
            className="btn btn-outline-primary w-100 mb-2"
          >
            View Details
          </Link>

          <button
            className="btn btn-dark w-100"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;