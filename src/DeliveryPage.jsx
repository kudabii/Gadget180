import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Truck,
  Store,
  MapPin,
  ShoppingCart,
  CreditCard,
  PackageCheck,
  Info,
} from "lucide-react";
import {
  deliveryRates,
  pickupLocation,
} from "./deliveryRates";
import StateDropdown from "./StateDropdown";

export default function DeliveryPage() {
  const [selectedState, setSelectedState] = useState("");

  const deliveryFee = deliveryRates[selectedState] || 0;

  return (
    <div className="category-page info-page delivery-page">

      {/* PAGE INTRODUCTION */}

      <div className="info-hero">
        <span className="info-eyebrow">SHIPPING & DELIVERY</span>

        <h1>Delivered to your doorstep</h1>

        <p>
          Explore our nationwide delivery options
          or choose free store pickup in Abuja.
        </p>
      </div>

      <div className="info-container">

        {/* DELIVERY OPTIONS */}

        <section className="info-section">
          <h2>Our delivery options</h2>

          <div className="delivery-info-grid">

            <div className="info-card delivery-info-card">
              <Truck size={32} />

              <h3>Nationwide delivery</h3>

              <p>
                Our demonstration store supports delivery
                across all 36 Nigerian states and the
                Federal Capital Territory.
              </p>

              <p>
                Delivery fees vary depending on your
                selected state and are calculated at checkout.
              </p>
            </div>

            <div className="info-card delivery-info-card">
              <Store size={32} />

              <h3>Store pickup</h3>

              <p>
                Choose store pickup at checkout and
                collect your order at our demonstration
                pickup location.
              </p>

              <div className="delivery-location">
                <MapPin size={18} />
                <span>{pickupLocation.location}</span>
              </div>

              <span className="delivery-free">
                Free pickup
              </span>
            </div>

          </div>
        </section>

        {/* DELIVERY FEE CALCULATOR */}

        <section className="info-card delivery-calculator">

          <h2>Calculate your delivery fee</h2>

          <p>
            Select your state to see how much
            delivery would cost.
          </p>

          <div className="delivery-calculator-layout">

            <div className="delivery-calculator-field">

              <label className="form-label" htmlFor="state">
                Select your state
              </label>

              <StateDropdown
                value={selectedState}
                onChange={setSelectedState}
              />

            </div>

            <div className="delivery-calculator-result">
              <Truck size={26} />

              <div>
                <span>Delivery fee</span>

                <strong>
                  {selectedState
                    ? `₦${deliveryFee.toLocaleString()}`
                    : "Select a state"}
                </strong>
              </div>
            </div>

          </div>

          <div className="delivery-calculator-notice">
            <Info size={18} />

            <p>
              The delivery fee is added to your order
              subtotal at checkout. Store pickup is free.
            </p>
          </div>

        </section>

        {/* HOW DELIVERY WORKS */}

        <section className="info-section">

          <h2>How it works</h2>

          <div className="delivery-steps-grid">

            <div className="info-card delivery-step">
              <span className="delivery-step-number">01</span>

              <ShoppingCart size={28} />

              <h3>Place your order</h3>

              <p>
                Add your favourite gadgets to your cart
                and proceed to checkout.
              </p>
            </div>

            <div className="info-card delivery-step">
              <span className="delivery-step-number">02</span>

              <MapPin size={28} />

              <h3>Choose delivery</h3>

              <p>
                Enter your delivery address or select
                free store pickup in Abuja.
              </p>
            </div>

            <div className="info-card delivery-step">
              <span className="delivery-step-number">03</span>

              <CreditCard size={28} />

              <h3>Complete payment</h3>

              <p>
                Review your order total and complete
                your payment using Paystack test mode.
              </p>
            </div>

            <div className="info-card delivery-step">
              <span className="delivery-step-number">04</span>

              <PackageCheck size={28} />

              <h3>Order confirmation</h3>

              <p>
                View your order confirmation and
                download a copy of your receipt.
              </p>
            </div>

          </div>
        </section>

        {/* ADDITIONAL INFORMATION */}

        <section className="info-card">

          <h2>Important delivery information</h2>

          <ul className="info-list">
            <li>
              Ensure your delivery address and contact
              information are correct before checkout.
            </li>

            <li>
              Delivery fees depend on your selected state.
            </li>

            <li>
              Store pickup is available at our
              demonstration location in Abuja.
            </li>

            <li>
              Keep your order reference and receipt
              for future reference.
            </li>

            <li>
              Registered customers can access their
              previous orders through order history
              on the same browser.
            </li>
          </ul>

        </section>

        {/* CALL TO ACTION */}

        <section className="info-cta">

          <h2>Ready to start shopping?</h2>

          <p>
            Discover your favourite gadgets and choose
            the delivery option that suits you.
          </p>

          <Link to="/shop" className="info-cta-btn">
            Explore products
          </Link>

        </section>

        <p className="info-demo-notice">
          Gadget180° is a demonstration e-commerce project.
          Delivery fees are illustrative, and no physical
          deliveries or collections are carried out.
        </p>

      </div>
    </div>
  );
}