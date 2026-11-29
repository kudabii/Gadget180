import { Link } from "react-router-dom";
import { Plus, Minus, Trash2 } from "lucide-react";
import { useStore } from "./StoreContext";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, clearCart } = useStore();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="category-page">
      <div className="category-header">
        <h2 className="category-title">Your Cart</h2>

        <div className="page-header-actions">
          {cart.length > 0 && (
            <button
              className="clear-items-btn"
              type="button"
              onClick={clearCart}
            >
              <Trash2 size={16} />
              Clear cart
            </button>
          )}

          <Link className="see-all-btn" to="/">
            ← Continue shopping
          </Link>
        </div>
      </div>

      {cart.length === 0 ? (
        <p className="empty-message">
          Your cart is empty. Add something you like.
        </p>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img
                  className="cart-item-image"
                  src={item.image}
                  alt={item.name}
                />

                <div className="cart-item-info">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-item-price">
                    ₦{item.price.toLocaleString()}
                  </p>
                </div>

                <div className="cart-qty">
                  <button
                    className="qty-btn"
                    type="button"
                    onClick={() => updateQuantity(item.id, -1)}
                  >
                    <Minus size={14} />
                  </button>

                  <span className="qty-number">
                    {item.quantity}
                  </span>

                  <button
                    className="qty-btn"
                    type="button"
                    onClick={() => updateQuantity(item.id, 1)}
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <button
                  className="cart-remove"
                  type="button"
                  onClick={() => removeFromCart(item.id)}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3 className="cart-summary-title">Order summary</h3>

            <div className="cart-summary-row">
              <span>Total</span>
              <span className="cart-total">
                ₦{total.toLocaleString()}
              </span>
            </div>

            <Link className="checkout-btn" to="/checkout">
              Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}