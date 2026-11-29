import { useState, useEffect } from "react";import { Link } from "react-router-dom";
import { useStore } from "./StoreContext";
import { Check, X } from "lucide-react";

export default function CheckoutPage() {
  const { cart, saveOrder } = useStore();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const [form, setForm] = useState({
    name: "",
    email: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const [status, setStatus] = useState("form");
  const [orderNumber, setOrderNumber] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
      window.scrollTo({
        top: 0,
        behavior: "instant",
      });
    }, [status]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const card = form.cardNumber.replace(/\s/g, "");

    if (!form.name || !form.email || !card || !form.expiry || !form.cvv) {
      setError("Please fill in all the fields.");
      return;
    }

    if (cart.length === 0) return;

    setStatus("processing");

    setTimeout(() => {
      if (card === "0123456789012345") {
        const newOrderNumber = saveOrder(cart);

        setOrderNumber(newOrderNumber);

        setForm((previousForm) => ({
          ...previousForm,
          cardNumber: "",
          expiry: "",
          cvv: "",
        }));

        setStatus("success");
      } else {
        setStatus("failed");
      }
    }, 2000);
  }

  if (status === "processing") {
    return (
      <div className="category-page">
        <div className="status-box">
          <h2 className="status-title">Processing payment...</h2>

          <p className="status-text">
            Please don't close or refresh this page.
          </p>
        </div>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div className="category-page">
        <div className="status-box">
          <div className="status-icon status-icon-success">
            <Check size={32} />
          </div>

          <h2 className="status-title">Payment successful</h2>

          <p className="status-text">
            Thank you, {form.name}. Your order has been placed
            successfully.
          </p>

          <p className="order-reference">
            Order number: <strong>{orderNumber}</strong>
          </p>

          <p className="status-text">
            You can view your purchase in your order history.
          </p>

          <div className="order-success-actions">
            <Link className="checkout-btn status-btn" to="/orders">
              View order history
            </Link>

            <Link className="see-all-btn" to="/">
              Continue shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (status === "failed") {
    return (
      <div className="category-page">
        <div className="status-box">
          <div className="status-icon status-icon-failed">
            <X size={32} />
          </div>

          <h2 className="status-title">Payment failed</h2>

          <p className="status-text">
            Your card was declined. You have not been charged,
            and your cart is still saved.
          </p>

          <button
            className="checkout-btn status-btn"
            type="button"
            onClick={() => setStatus("form")}
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="category-page">
        <p className="empty-message">
          Your cart is empty, so there is nothing to pay for.
        </p>

        <Link className="see-all-btn" to="/">
          ← Back to shop
        </Link>
      </div>
    );
  }

  return (
    <div className="category-page">
      <div className="category-header">
        <h2 className="category-title">Checkout</h2>

        <Link className="see-all-btn" to="/cart">
          ← Back to cart
        </Link>
      </div>

      <div className="cart-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>

          <p className="checkout-demo-notice">
            This is a simulated checkout. Do not enter real card details.
          </p>

          <label className="form-label">Full name</label>
          <input
            className="form-input"
            name="name"
            value={form.name}
            onChange={handleChange}
          />

          <label className="form-label">Email</label>
          <input
            className="form-input"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
          />

          <label className="form-label">Card number</label>
          <input
            className="form-input"
            name="cardNumber"
            value={form.cardNumber}
            onChange={handleChange}
            autoComplete="off"
          />

          <div className="form-row">
            <div>
              <label className="form-label">Expiry</label>
              <input
                className="form-input"
                name="expiry"
                value={form.expiry}
                onChange={handleChange}
                placeholder="MM/YY"
                autoComplete="off"
              />
            </div>

            <div>
              <label className="form-label">CVV</label>
              <input
                className="form-input"
                name="cvv"
                value={form.cvv}
                onChange={handleChange}
                placeholder="123"
                autoComplete="off"
              />
            </div>
          </div>

          {error && <p className="form-error">{error}</p>}

          <button className="checkout-btn pay-btn" type="submit">
            Pay ₦{total.toLocaleString()}
          </button>
        </form>

        <div className="cart-summary">
          <h3 className="cart-summary-title">Order summary</h3>

          {cart.map((item) => (
            <div className="cart-summary-row" key={item.id}>
              <span>{item.name} × {item.quantity}</span>

              <span>
                ₦{(item.price * item.quantity).toLocaleString()}
              </span>
            </div>
          ))}

          <div className="cart-summary-row">
            <span>Total</span>

            <span className="cart-total">
              ₦{total.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}