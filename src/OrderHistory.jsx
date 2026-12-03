import { Link } from "react-router-dom";
import {
  Package,
  CheckCircle,
  ChevronDown,
  Download,
  Truck,
  Store,
  CreditCard,
  UserRound,
} from "lucide-react";
import { useStore } from "./StoreContext";
import { useEffect, useState } from "react";
import { downloadReceipt } from "./downloadReceipt";

export default function OrderHistory() {
  const { orders } = useStore();

  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // TOGGLE ORDER DETAILS

  function toggleOrderDetails(orderId) {
    setExpandedOrder((previousOrder) =>
      previousOrder === orderId ? null : orderId
    );
  }

  return (
    <div className="category-page order-history-page">
      <div className="category-header">
        <h2 className="category-title">Order History</h2>

        <Link className="see-all-btn" to="/">
          ← Continue shopping
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="order-empty">
          <Package size={56} strokeWidth={1.5} />

          <h3>No orders yet</h3>

          <p>Your completed purchases will appear here.</p>

          <Link className="see-all-btn" to="/shop">
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="order-history-list">
          <p className="order-history-count">
            {orders.length}{" "}
            {orders.length === 1 ? "order" : "orders"}
          </p>

          {orders.map((order) => {
            const isExpanded = expandedOrder === order.id;

            const isDelivery =
              order.deliveryMethod === "delivery";

            const isPickup =
              order.deliveryMethod === "pickup";

            const deliveryFee = order.deliveryFee ?? 0;

            const subtotal =
              order.subtotal ??
              order.items.reduce(
                (sum, item) =>
                  sum + item.price * item.quantity,
                0
              );

            const hasReceiptDetails =
              order.customer &&
              ((isDelivery && order.deliveryAddress) ||
                (isPickup && order.pickupLocation));

            return (
              <div className="order-card" key={order.id}>

                {/* ORDER HEADER */}

                <div className="order-card-header">
                  <div className="order-card-info">
                    <h3 className="order-id">
                      Order #{order.id}
                    </h3>

                    <p className="order-date">
                      {new Date(order.date).toLocaleDateString(
                        "en-GB",
                        {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        }
                      )}
                    </p>
                  </div>

                  <span className="order-status">
                    <CheckCircle size={16} />
                    {order.status}
                  </span>
                </div>

                {/* DELIVERY METHOD */}

                {(isDelivery || isPickup) && (
                  <div className="order-fulfilment">
                    {isDelivery ? (
                      <Truck size={17} />
                    ) : (
                      <Store size={17} />
                    )}

                    <span>
                      {isDelivery
                        ? "Home delivery"
                        : "Store pickup"}
                    </span>
                  </div>
                )}

                {/* PURCHASED PRODUCTS */}

                <div className="order-items">
                  {order.items.map((item) => (
                    <div className="order-item" key={item.id}>
                      <img
                        className="order-item-image"
                        src={item.image}
                        alt={item.name}
                      />

                      <div className="order-item-info">
                        <h4 className="order-item-name">
                          {item.name}
                        </h4>

                        <p className="order-item-quantity">
                          Quantity: {item.quantity}
                        </p>

                        <p className="order-unit-price">
                          ₦{item.price.toLocaleString()} each
                        </p>
                      </div>

                      <p className="order-item-price">
                        ₦
                        {(
                          item.price * item.quantity
                        ).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>

                {/* PRICE BREAKDOWN */}

                <div className="order-price-breakdown">
                  <div className="order-price-row">
                    <span>Subtotal</span>

                    <strong>
                      ₦{subtotal.toLocaleString()}
                    </strong>
                  </div>

                  {(isDelivery || isPickup) && (
                    <div className="order-price-row">
                      <span>
                        {isPickup
                          ? "Store pickup"
                          : "Delivery fee"}
                      </span>

                      <strong
                        className={
                          deliveryFee === 0
                            ? "delivery-free"
                            : ""
                        }
                      >
                        {deliveryFee === 0
                          ? "Free"
                          : `₦${deliveryFee.toLocaleString()}`}
                      </strong>
                    </div>
                  )}
                </div>

                <div className="order-card-footer">
                  <span>Total paid</span>

                  <strong className="order-total">
                    ₦{order.total.toLocaleString()}
                  </strong>
                </div>

                {/* EXPANDED ORDER DETAILS */}

                {isExpanded && (
                  <div
                    className="order-expanded-details"
                    id={`details-${order.id}`}
                  >
                    <div className="order-details-grid">

                      {/* CONTACT INFORMATION */}

                      {order.customer && (
                        <div className="order-detail-section">
                          <h4>
                            <UserRound size={18} />
                            Contact information
                          </h4>

                          <p>{order.customer.name}</p>

                          <p>{order.customer.email}</p>

                          <p>{order.customer.phone}</p>
                        </div>
                      )}

                      {/* DELIVERY INFORMATION */}

                      {isDelivery && order.deliveryAddress && (
                        <div className="order-detail-section">
                          <h4>
                            <Truck size={18} />
                            Delivery information
                          </h4>

                          <p>
                            {order.deliveryAddress.address}
                          </p>

                          <p>
                            {order.deliveryAddress.city},{" "}
                            {order.deliveryAddress.state}
                          </p>

                          {order.deliveryAddress.landmark && (
                            <p>
                              Landmark:{" "}
                              {order.deliveryAddress.landmark}
                            </p>
                          )}

                          {order.deliveryAddress.instructions && (
                            <p>
                              Instructions:{" "}
                              {
                                order.deliveryAddress
                                  .instructions
                              }
                            </p>
                          )}
                        </div>
                      )}

                      {/* PICKUP INFORMATION */}

                      {isPickup && (
                        <div className="order-detail-section">
                          <h4>
                            <Store size={18} />
                            Pickup information
                          </h4>

                          <p>Gadget180° Pickup Store</p>

                          <p>{order.pickupLocation}</p>

                          <span className="delivery-free">
                            Free pickup
                          </span>
                        </div>
                      )}
                    </div>

                    {/* PAYMENT INFORMATION */}

                    <div className="order-detail-section order-payment-details">
                      <h4>
                        <CreditCard size={18} />
                        Payment information
                      </h4>

                      <p>Payment method: Paystack</p>

                      <p>Payment status: {order.status}</p>

                      <p>
                        Payment reference:{" "}
                        {order.paymentReference ||
                          "Not available"}
                      </p>

                      <p className="order-test-notice">
                        Test-mode transaction
                      </p>
                    </div>
                  </div>
                )}

                {/* ORDER ACTIONS */}

                <div className="order-card-actions">
                  <button
                    type="button"
                    className="order-details-btn"
                    aria-expanded={isExpanded}
                    aria-controls={
                      isExpanded
                        ? `details-${order.id}`
                        : undefined
                    }
                    onClick={() =>
                      toggleOrderDetails(order.id)
                    }
                  >
                    {isExpanded
                      ? "Hide order details"
                      : "View order details"}

                    <ChevronDown
                      size={17}
                      className={`order-details-chevron ${
                        isExpanded
                          ? "order-details-chevron-open"
                          : ""
                      }`}
                    />
                  </button>

                  {hasReceiptDetails && (
                    <button
                      type="button"
                      className="order-receipt-btn"
                      onClick={() => downloadReceipt(order)}
                    >
                      <Download size={17} />
                      Download receipt
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}