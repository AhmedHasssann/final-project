import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart, increaseQty, decreaseQty } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="container mt-4">
      <h2>Cart</h2>

      {cart.map(item => (
        <div key={item.id} className="border p-3 mb-2 d-flex justify-content-between align-items-center">
          
          <div>
            <h5>{item.name}</h5>
            <p>{item.price} EGP</p>
          </div>

          <div>
            <button className="btn btn-sm btn-secondary" onClick={() => decreaseQty(item.id)}>-</button>
            <span className="mx-2">{item.qty}</span>
            <button className="btn btn-sm btn-secondary" onClick={() => increaseQty(item.id)}>+</button>
          </div>

          <button className="btn btn-danger btn-sm" onClick={() => removeFromCart(item.id)}>
            Remove
          </button>
        </div>
      ))}

      <h4 className="mt-3">Total: {total} EGP</h4>
    </div>
  );
}

export default Cart;