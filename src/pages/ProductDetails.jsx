import { useParams } from "react-router-dom";
import products from "../data/products";

function ProductDetails() {
  const { id } = useParams();
  const product = products.find(p => p.id == id);

  return (
    <div className="container mt-5">
      <div className="row align-items-center">

        <div className="col-md-6 text-center">
          <img
            src={product.image}
            className="img-fluid rounded shadow product-img"
            style={{ maxWidth: "350px" }}
          />
        </div>

        <div className="col-md-6">
          <h2>{product.name}</h2>

          <div className="price-box my-3">
            <h4 className="text-success mb-0">
              {product.price} EGP
            </h4>
          </div>

          <p>
            High quality product with modern design and premium materials.
          </p>

          <button className="btn btn-dark w-100 mt-3">
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  );
}

export default ProductDetails;