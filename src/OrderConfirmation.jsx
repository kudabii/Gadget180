import { Link } from "react-router-dom";
import {
  CheckCircle,
  Download,
  Truck,
  Store,
  CreditCard,
  ShoppingBag,
  Mail,
  Phone,
  UserRound,
} from "lucide-react";
import { useAuth } from "./AuthContext";
import { downloadReceipt } from "./downloadReceipt";

export default function OrderConfirmation({
  order,
  emailStatus = "idle",
}) {
  const { isAuthenticated } = useAuth();

  const isDelivery = order.deliveryMethod === "delivery";

  const formattedDate = new Date(order.date).toLocaleDateString(
    "en-GB",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <div className="category-page confirmation-page">
      <div className="confirmation-container">

        {/* SUCCESS HEADER */}

        <div className="confirmation-header">
          <div className="confirmation-success-icon">
            <CheckCircle size={42} strokeWidth={1.8} />
          </div>

          <h1>Order placed successfully!</h1>

          <p>
            Thank you, {order.customer.name}, for shopping
            with Gadget180°.
          </p>

          <span className="confirmation-paid-badge">
            <CheckCircle size={15} />
            Payment successful
          </span>
        </div>

        {/* RECEIPT EMAIL STATUS */}

        {emailStatus !== "idle" && (
          <div
            className={`receipt-email-notice receipt-email-${emailStatus}`}
            role="status"
          >
            <Mail size={22} />

            <div>
              {emailStatus === "sending" && (
                <>
                  <strong>Sending your receipt...</strong>
                  <p>Please keep this page open.</p>
                </>
              )}

              {emailStatus === "sent" && (
                <>
                  <strong>Receipt sent</strong>

                  <p>
                    Your order receipt has been sent to{" "}
                    {order.customer.email}.
                    Please check your inbox or spam folder.
                  </p>
                </>
              )}

              {emailStatus === "failed" && (
                <>
                  <strong>Unable to send receipt</strong>

                  <p>
                    Your order was successful. You can still
                    download your receipt below.
                  </p>
                </>
              )}
            </div>
          </div>
        )}

        {/* ORDER REFERENCE */}

        <section className="confirmation-card">
          <div className="confirmation-reference-grid">
            <div>
              <span>Order number</span>
              <strong>{order.id}</strong>
            </div>

            <div>
              <span>Order date</span>
              <strong>{formattedDate}</strong>
            </div>

            <div>
              <span>Payment reference</span>
              <strong>{order.paymentReference}</strong>
            </div>
          </div>
        </section>

        {/* ORDERED PRODUCTS */}

        <section className="confirmation-card">
          <h2 className="confirmation-card-title">
            <ShoppingBag size={21} />
            Your order
          </h2>

          <div className="confirmation-items">
            {order.items.map((item) => (
              <div
                className="confirmation-item"
                key={item.id}
              >
                <img
                  className="confirmation-item-image"
                  src={item.image}
                  alt={item.name}
                />

                <div className="confirmation-item-info">
                  <h3>{item.name}</h3>

                  <p>Quantity: {item.quantity}</p>

                  <span>
                    ₦{item.price.toLocaleString()} each
                  </span>
                </div>

                <strong className="confirmation-item-price">
                  ₦
                  {(item.price * item.quantity).toLocaleString()}
                </strong>
              </div>
            ))}
          </div>

          {/* PRICE BREAKDOWN */}

          <div className="confirmation-costs">
            <div className="confirmation-cost-row">
              <span>Subtotal</span>

              <strong>
                ₦{order.subtotal.toLocaleString()}
              </strong>
            </div>

            <div className="confirmation-cost-row">
              <span>
                {isDelivery ? "Delivery fee" : "Store pickup"}
              </span>

              <strong
                className={
                  order.deliveryFee === 0
                    ? "delivery-free"
                    : ""
                }
              >
                {order.deliveryFee === 0
                  ? "Free"
                  : `₦${order.deliveryFee.toLocaleString()}`}
              </strong>
            </div>
          </div>

          <div className="confirmation-total">
            <span>Total paid</span>

            <strong>
              ₦{order.total.toLocaleString()}
            </strong>
          </div>
        </section>

        {/* CUSTOMER AND DELIVERY INFORMATION */}

        <div className="confirmation-details-grid">
          <section className="confirmation-card">
            <h2 className="confirmation-card-title">
              <UserRound size={21} />
              Contact information
            </h2>

            <div className="confirmation-detail">
              <UserRound size={17} />
              <span>{order.customer.name}</span>
            </div>

            <div className="confirmation-detail">
              <Mail size={17} />
              <span>{order.customer.email}</span>
            </div>

            <div className="confirmation-detail">
              <Phone size={17} />
              <span>{order.customer.phone}</span>
            </div>
          </section>

          <section className="confirmation-card">
            <h2 className="confirmation-card-title">
              {isDelivery ? (
                <Truck size={21} />
              ) : (
                <Store size={21} />
              )}

              {isDelivery
                ? "Delivery information"
                : "Pickup information"}
            </h2>

            {isDelivery ? (
              <div className="confirmation-address">
                <strong>Home delivery</strong>

                <p>{order.deliveryAddress.address}</p>

                <p>
                  {order.deliveryAddress.city},{" "}
                  {order.deliveryAddress.state}
                </p>

                {order.deliveryAddress.landmark && (
                  <p>
                    Landmark: {order.deliveryAddress.landmark}
                  </p>
                )}

                {order.deliveryAddress.instructions && (
                  <p>
                    Instructions:{" "}
                    {order.deliveryAddress.instructions}
                  </p>
                )}
              </div>
            ) : (
              <div className="confirmation-address">
                <strong>Gadget180° Pickup Store</strong>

                <p>{order.pickupLocation}</p>

                <span className="delivery-free">
                  Free pickup
                </span>

                <p>
                  Keep your order reference for collection.
                </p>
              </div>
            )}
          </section>
        </div>

        {/* PAYMENT INFORMATION */}

        <section className="confirmation-card">
          <h2 className="confirmation-card-title">
            <CreditCard size={21} />
            Payment information
          </h2>

          <div className="confirmation-payment-row">
            <div>
              <strong>Paid via Paystack</strong>
              <p>Test-mode transaction</p>
            </div>

            <span className="confirmation-paid-badge">
              <CheckCircle size={15} />
              Paid
            </span>
          </div>
        </section>

        {/* GUEST NOTICE */}

        {!isAuthenticated && (
          <div className="confirmation-guest-notice">
            <strong>Keep a copy of your receipt</strong>

            <p>
              You checked out as a guest and will not have
              access to order history. We recommend downloading
              a copy of your receipt before leaving this page.
            </p>
          </div>
        )}

        {/* ACTION BUTTONS */}

        <div className="confirmation-actions">
          <button
            type="button"
            className="confirmation-download-btn"
            onClick={() => downloadReceipt(order)}
          >
            <Download size={18} />
            Download receipt
          </button>

          {isAuthenticated && (
            <Link
              className="confirmation-history-btn"
              to="/orders"
            >
              View order history
            </Link>
          )}

          <Link
            className="confirmation-shop-btn"
            to="/"
          >
            Continue shopping
          </Link>
        </div>

        <p className="confirmation-demo-notice">
          This is a demonstration order. No real payment
          has been processed.
        </p>
      </div>
    </div>
  );
}