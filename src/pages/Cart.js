import { useSelector, useDispatch } from "react-redux";
import { selectCart, removeFromCart } from "../redux/slices/cartSlice";
import "../styles/Cart.css";

function Cart() {
  const { cartItems, totalAmount } = useSelector(selectCart);
  const dispatch = useDispatch();

  return (
    <div className="cart-container">
      <h2>Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cartItems.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.title} />
            <div className="cart-item-details">
              <h3>{item.title}</h3>
              <p>Price: ₹{item.price}</p>
              <p>Quantity: {item.quantity}</p>
              <p>Total: ₹{(item.price * item.quantity).toFixed(2)}</p>
            </div>
            <button onClick={() => dispatch(removeFromCart(item.id))}>
              Remove
            </button>
          </div>
        ))
      )}
      <h3 className="cart-total">Cart Total: ₹{totalAmount.toFixed(2)}</h3>
    </div>
  );
}

export default Cart;
