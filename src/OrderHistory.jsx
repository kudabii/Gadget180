import { Link } from "react-router-dom";
import { Package, CheckCircle } from "lucide-react";
import { useStore } from "./StoreContext";
import { useEffect } from "react";

export default function OrderHistory() {
  const { orders } = useStore();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="category-page">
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
            {orders.length} {orders.length === 1 ? "order" : "orders"}
          </p>

          {orders.map((order) => (
            <div className="order-card" key={order.id}>

              <div className="order-card-header">
                <div className="order-card-info">
                  <h3 className="order-id">
                    Order #{order.id}
                  </h3>

                  <p className="order-date">
                    {new Date(order.date).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>

                <span className="order-status">
                  <CheckCircle size={16} />
                  {order.status}
                </span>
              </div>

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
                    </div>

                    <p className="order-item-price">
                      ₦{(item.price * item.quantity).toLocaleString()}
                    </p>

                  </div>
                ))}
              </div>

              <div className="order-card-footer">
                <span>Order total</span>

                <strong className="order-total">
                  ₦{order.total.toLocaleString()}
                </strong>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}