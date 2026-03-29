import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <Link className="navbar-brand" to="/">E-Shop</Link>

      <div>
        <Link className="text-white mx-2" to="/">Home</Link>
        <Link className="text-white mx-2" to="/products">Products</Link>
        <Link className="text-white mx-2" to="/cart">Cart</Link>
        <Link className="text-white mx-2" to="/about">About</Link>
        <Link className="text-white mx-2" to="/contact">Contact</Link>
      </div>
    </nav>
  );
}

export default Navbar;