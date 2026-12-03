
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useStore } from "./StoreContext";
import { useAuth } from "./AuthContext";
import { deliveryRates, pickupLocation } from "./deliveryRates";
import StateDropdown from "./StateDropdown";
import CityDropdown from "./CityDropdown";
import OrderConfirmation from "./OrderConfirmation";
import { sendOrderReceipt } from "./sendOrderReceipt";
import {
  Check,
  X,
  Truck,
  Store,
  MapPin,
  CreditCard,
  ShieldCheck,
} from "lucide-react";
import Paystack from "@paystack/inline-js";

export default function CheckoutPage() {
  const { cart, saveOrder } = useStore();
  const { user } = useAuth();

  const publicKey = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY;

  const [deliveryMethod, setDeliveryMethod] = useState("delivery");

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    state: "",
    city: "",
    otherCity: "",
    address: "",
    landmark: "",
    instructions: "",
  });

  const [status, setStatus] = useState("form");
  const [completedOrder, setCompletedOrder] = useState(null);
  const [error, setError] = useState("");
  const [emailStatus, setEmailStatus] = useState("idle");

  // PREFILL LOGGED-IN USER DETAILS

  useEffect(() => {
    setForm((previousForm) => ({
      ...previousForm,
      name: user?.name || "",
      email: user?.email || "",
    }));
  }, [user?.id, user?.name, user?.email]);

  // CALCULATE ORDER TOTAL

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const deliveryFee =
    deliveryMethod === "pickup"
      ? pickupLocation.fee
      : deliveryRates[form.state] || 0;

  const total = subtotal + deliveryFee;

  const hasDeliveryFee =
    deliveryMethod === "pickup" || Boolean(form.state);

  const selectedCity =
    form.city === "Other"
      ? form.otherCity.trim()
      : form.city;

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [status]);

  // UPDATE FORM FIELDS

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));

    setError("");
  }

  // RESTRICT PHONE NUMBER INPUT

  function handlePhoneChange(e) {
    const rawValue = e.target.value;

    let phone = rawValue.replace(/\D/g, "");

    if (rawValue.startsWith("+")) {
      phone = "+" + phone;
    }

    if (phone.startsWith("+234")) {
      phone = phone.slice(0, 14);
    } else if (phone.startsWith("234")) {
      phone = phone.slice(0, 13);
    } else if (phone.startsWith("+")) {
      phone = phone.slice(0, 14);
    } else {
      phone = phone.slice(0, 11);
    }

    setForm((previousForm) => ({
      ...previousForm,
      phone,
    }));

    setError("");
  }

  // CHANGE STATE AND RESET CITY

  function handleStateChange(state) {
    setForm((previousForm) => ({
      ...previousForm,
      state,
      city: "",
      otherCity: "",
    }));

    setError("");
  }

  // CHANGE CITY

  function handleCityChange(city) {
    setForm((previousForm) => ({
      ...previousForm,
      city,
      otherCity: "",
    }));

    setError("");
  }

  // CHANGE DELIVERY METHOD

  function handleDeliveryMethod(method) {
    setDeliveryMethod(method);
    setError("");
  }

  // VALIDATE CHECKOUT FORM

  function validateForm() {
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.phone.trim()
    ) {
      return "Please complete your contact information.";
    }

    if (!/^(?:\+234|234|0)[789]\d{9}$/.test(form.phone)) {
      return "Please enter a valid Nigerian phone number.";
    }

    if (deliveryMethod === "delivery") {
      if (!form.state || !deliveryRates[form.state]) {
        return "Please select your delivery state.";
      }

      if (!selectedCity) {
        return "Please select or enter your city or area.";
      }

      if (!form.address.trim()) {
        return "Please complete your delivery address.";
      }
    }

    return "";
  }

  // PROCESS PAYMENT

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    if (cart.length === 0 || total <= 0) return;

    if (status === "processing") return;

    if (!publicKey || !publicKey.startsWith("pk_test_")) {
      setError("Paystack test public key is not configured.");
      return;
    }

    setStatus("processing");

    try {
      const popup = new Paystack();

      popup.newTransaction({
        key: publicKey,
        email: form.email.trim(),
        amount: Math.round(total * 100),
        currency: "NGN",

        onSuccess: async function (transaction) {
          const newOrder = saveOrder(cart, {
            customer: {
              name: form.name.trim(),
              email: form.email.trim(),
              phone: form.phone.trim(),
            },

            deliveryMethod,

            deliveryAddress:
              deliveryMethod === "delivery"
                ? {
                    state: form.state,
                    city: selectedCity,
                    address: form.address.trim(),
                    landmark: form.landmark.trim(),
                    instructions: form.instructions.trim(),
                  }
                : null,

            pickupLocation:
              deliveryMethod === "pickup"
                ? pickupLocation.location
                : null,

            subtotal,
            deliveryFee,
            total,
            paymentReference: transaction.reference,
          });

          setCompletedOrder(newOrder);
          setEmailStatus("sending");
          setStatus("success");

          // SEND ORDER RECEIPT

          try {
            await sendOrderReceipt(newOrder);
            setEmailStatus("sent");
          } catch (error) {
            console.error("Receipt email failed:", error);
            setEmailStatus("failed");
          }
        },

        onCancel: function () {
          setStatus("form");
          setError("Payment cancelled. You can try again.");
        },

        onError: function () {
          setError(
            "Unable to load the payment gateway. Please try again."
          );
          setStatus("failed");
        },
      });
    } catch (error) {
      setError("Unable to start payment. Please try again.");
      setStatus("failed");
    }
  }

  // PROCESSING SCREEN

  if (status === "processing") {
    return (
      <div className="category-page">
        <div className="status-box">
          <h2 className="status-title">
            Awaiting payment...
          </h2>

          <p className="status-text">
            Complete your payment in the Paystack popup.
            Please don't close or refresh this page.
          </p>
        </div>
      </div>
    );
  }

  // ORDER CONFIRMATION SCREEN

  if (status === "success" && completedOrder) {
    return (
      <OrderConfirmation
        order={completedOrder}
        emailStatus={emailStatus}
      />
    );
  }

  // PAYMENT FAILED SCREEN

  if (status === "failed") {
    return (
      <div className="category-page">
        <div className="status-box">
          <div className="status-icon status-icon-failed">
            <X size={32} />
          </div>

          <h2 className="status-title">
            Payment unsuccessful
          </h2>

          <p className="status-text">
            {error || "Your payment could not be completed."}
            {" "}Your cart is still saved.
          </p>

          <button
            className="checkout-btn status-btn"
            type="button"
            onClick={() => {
              setError("");
              setStatus("form");
            }}
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  // EMPTY CART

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

  // CHECKOUT PAGE

  return (
    <div className="category-page checkout-page">
      <div className="category-header">
        <h2 className="category-title">Checkout</h2>

        <Link className="see-all-btn" to="/cart">
          ← Back to cart
        </Link>
      </div>

      <form
        className="checkout-layout"
        onSubmit={handleSubmit}
      >
        <div className="checkout-sections">

          {/* CONTACT INFORMATION */}

          <section className="checkout-section">
            <h3 className="checkout-section-title">
              Contact information
            </h3>

            <p className="checkout-section-description">
              Enter your contact details for this order.
              Your receipt will be sent to the email address
              provided below.
            </p>

            <div className="checkout-field">
              <label className="form-label" htmlFor="name">
                Full name
              </label>

              <input
                className="form-input"
                id="name"
                name="name"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                autoComplete="name"
                required
              />
            </div>

            <div className="form-row">
              <div className="checkout-field">
                <label className="form-label" htmlFor="email">
                  Email address
                </label>

                <input
                  className="form-input"
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="checkout-field">
                <label className="form-label" htmlFor="phone">
                  Phone number
                </label>

                <input
                  className="form-input"
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  placeholder="08012345678"
                  value={form.phone}
                  onChange={handlePhoneChange}
                  autoComplete="tel"
                  required
                />
              </div>
            </div>
          </section>

          {/* DELIVERY METHOD */}

          <section className="checkout-section">
            <h3 className="checkout-section-title">
              Delivery method
            </h3>

            <p className="checkout-section-description">
              Choose how you would like to receive your order.
            </p>

            <div className="delivery-options">
              <label
                className={`delivery-option ${
                  deliveryMethod === "delivery"
                    ? "delivery-option-active"
                    : ""
                }`}
              >
                <input
                  type="radio"
                  name="deliveryMethod"
                  value="delivery"
                  checked={deliveryMethod === "delivery"}
                  onChange={() =>
                    handleDeliveryMethod("delivery")
                  }
                />

                <Truck size={24} />

                <div className="delivery-option-info">
                  <strong>Home delivery</strong>

                  <span>
                    Delivered directly to your address
                  </span>
                </div>
              </label>

              <label
                className={`delivery-option ${
                  deliveryMethod === "pickup"
                    ? "delivery-option-active"
                    : ""
                }`}
              >
                <input
                  type="radio"
                  name="deliveryMethod"
                  value="pickup"
                  checked={deliveryMethod === "pickup"}
                  onChange={() =>
                    handleDeliveryMethod("pickup")
                  }
                />

                <Store size={24} />

                <div className="delivery-option-info">
                  <strong>Store pickup</strong>

                  <span>Collect your order in Abuja</span>
                </div>

                <span className="delivery-free">Free</span>
              </label>
            </div>

            {/* DELIVERY ADDRESS */}

            {deliveryMethod === "delivery" && (
              <div className="delivery-details">
                <h4 className="delivery-details-title">
                  Delivery address
                </h4>

                <div className="form-row">
                  <div className="checkout-field">
                    <label
                      className="form-label"
                      htmlFor="state"
                    >
                      State
                    </label>

                    <StateDropdown
                      value={form.state}
                      onChange={handleStateChange}
                    />
                  </div>

                  <div className="checkout-field">
                    <label
                      className="form-label"
                      htmlFor="city"
                    >
                      City / Area
                    </label>

                    <CityDropdown
                      key={form.state}
                      state={form.state}
                      value={form.city}
                      onChange={handleCityChange}
                    />
                  </div>
                </div>

                {form.city === "Other" && (
                  <div className="checkout-field">
                    <label
                      className="form-label"
                      htmlFor="otherCity"
                    >
                      Enter your city or area
                    </label>

                    <input
                      className="form-input"
                      id="otherCity"
                      name="otherCity"
                      placeholder={`Enter an area in ${form.state}`}
                      value={form.otherCity}
                      onChange={handleChange}
                      required
                    />
                  </div>
                )}

                <div className="checkout-field">
                  <label
                    className="form-label"
                    htmlFor="address"
                  >
                    Street address
                  </label>

                  <input
                    className="form-input"
                    id="address"
                    name="address"
                    placeholder="House number and street name"
                    value={form.address}
                    onChange={handleChange}
                    autoComplete="street-address"
                    required
                  />
                </div>

                <div className="checkout-field">
                  <label
                    className="form-label"
                    htmlFor="landmark"
                  >
                    Landmark (optional)
                  </label>

                  <input
                    className="form-input"
                    id="landmark"
                    name="landmark"
                    placeholder="Nearby landmark"
                    value={form.landmark}
                    onChange={handleChange}
                  />
                </div>

                <div className="checkout-field">
                  <label
                    className="form-label"
                    htmlFor="instructions"
                  >
                    Delivery instructions (optional)
                  </label>

                  <textarea
                    className="form-input checkout-textarea"
                    id="instructions"
                    name="instructions"
                    placeholder="Any additional delivery instructions"
                    value={form.instructions}
                    onChange={handleChange}
                    rows={3}
                  />
                </div>

                {form.state && (
                  <div className="delivery-fee-notice">
                    <Truck size={18} />

                    <span>
                      Delivery to {form.state}:{" "}
                      <strong>
                        ₦{deliveryFee.toLocaleString()}
                      </strong>
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* STORE PICKUP DETAILS */}

            {deliveryMethod === "pickup" && (
              <div className="pickup-details">
                <MapPin size={24} />

                <div className="pickup-info">
                  <h4>{pickupLocation.name}</h4>

                  <p>{pickupLocation.location}</p>

                  <span className="delivery-free">
                    Free pickup
                  </span>

                  <p>
                    Keep your order reference for collection.
                    This is a demonstration pickup location.
                  </p>
                </div>
              </div>
            )}
          </section>

          {/* PAYMENT METHOD */}

          <section className="checkout-section">
            <h3 className="checkout-section-title">
              Payment method
            </h3>

            <p className="checkout-section-description">
              Complete your payment using Paystack.
            </p>

            <div className="checkout-payment-option">
              <CreditCard size={26} />

              <div className="checkout-payment-info">
                <strong>Pay with Paystack</strong>

                <span>
                  Card, bank transfer and other supported
                  payment options.
                </span>
              </div>

              <Check size={20} />
            </div>

            <p className="checkout-demo-notice">
              Payments are handled by Paystack in test mode.
              Do not enter real card details.
            </p>
          </section>
        </div>

        {/* ORDER SUMMARY */}

        <aside className="checkout-summary">
          <h3 className="cart-summary-title">
            Order summary
          </h3>

          <div className="checkout-summary-items">
            {cart.map((item) => (
              <div
                className="checkout-summary-item"
                key={item.id}
              >
                <div className="checkout-item-image-wrapper">
                  <img
                    className="checkout-item-image"
                    src={item.image}
                    alt={item.name}
                  />

                  <span className="checkout-item-quantity">
                    {item.quantity}
                  </span>
                </div>

                <div className="checkout-item-info">
                  <h4>{item.name}</h4>

                  <p>Quantity: {item.quantity}</p>

                  <strong>
                    ₦{(item.price * item.quantity).toLocaleString()}
                  </strong>
                </div>
              </div>
            ))}
          </div>

          <div className="checkout-cost-breakdown">
            <div className="checkout-cost-row">
              <span>Subtotal</span>

              <span>₦{subtotal.toLocaleString()}</span>
            </div>

            <div className="checkout-cost-row">
              <span>
                {deliveryMethod === "pickup"
                  ? "Store pickup"
                  : "Delivery fee"}
              </span>

              <span
                className={
                  deliveryMethod === "pickup"
                    ? "delivery-free"
                    : ""
                }
              >
                {deliveryMethod === "pickup"
                  ? "Free"
                  : form.state
                    ? `₦${deliveryFee.toLocaleString()}`
                    : "Select state"}
              </span>
            </div>
          </div>

          <div className="checkout-grand-total">
            <span>
              {hasDeliveryFee ? "Total" : "Estimated total"}
            </span>

            <strong>₦{total.toLocaleString()}</strong>
          </div>

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <button
            className="checkout-btn pay-btn"
            type="submit"
            disabled={!hasDeliveryFee}
          >
            {hasDeliveryFee
              ? `Pay ₦${total.toLocaleString()} with Paystack`
              : "Select delivery state"}
          </button>

          <div className="checkout-secure-notice">
            <ShieldCheck size={18} />
            <span>Payment handled by Paystack</span>
          </div>
        </aside>
      </form>
    </div>
  );
}
