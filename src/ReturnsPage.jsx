import { Link } from "react-router-dom";
import {
  RotateCcw,
  CheckCircle,
  XCircle,
  Package,
  CreditCard,
  MessageCircle,
  ClipboardList,
  Info,
} from "lucide-react";

export default function ReturnsPage() {
  return (
    <div className="category-page info-page returns-page">

      {/* PAGE INTRODUCTION */}

      <div className="info-hero">
        <span className="info-eyebrow">RETURNS & REFUNDS</span>

        <h1>Shop with confidence</h1>

        <p>
          Find out how returns and refunds work
          at Gadget180°.
        </p>
      </div>

      <div className="info-container">

        {/* RETURN POLICY */}

        <section className="info-card return-policy-banner">

          <RotateCcw size={36} />

          <div>
            <h2>7-day return policy</h2>

            <p>
              Eligible products may be returned within
              7 days of receiving your order, subject
              to the conditions outlined below.
            </p>
          </div>

        </section>

        {/* RETURN ELIGIBILITY */}

        <div className="returns-eligibility-grid">

          <section className="info-card">

            <h2 className="returns-eligible-title">
              <CheckCircle size={24} />
              Eligible for returns
            </h2>

            <ul className="info-list">
              <li>Damaged or defective products.</li>
              <li>Incorrect products received.</li>
              <li>Products with missing components.</li>
              <li>
                Unused products in their original
                condition and packaging.
              </li>
              <li>
                Products with a valid order reference
                or proof of purchase.
              </li>
            </ul>

          </section>

          <section className="info-card">

            <h2 className="returns-ineligible-title">
              <XCircle size={24} />
              Not eligible for standard returns
            </h2>

            <ul className="info-list">
              <li>Products damaged through misuse.</li>
              <li>Products with unauthorised modifications.</li>
              <li>
                Opened personal-use accessories returned
                solely due to a change of mind.
              </li>
              <li>
                Change-of-mind requests outside the
                return period.
              </li>
            </ul>

          </section>

        </div>

        {/* RETURN PROCESS */}

        <section className="info-section">

          <h2>How to request a return</h2>

          <div className="delivery-steps-grid">

            <div className="info-card delivery-step">
              <span className="delivery-step-number">01</span>

              <ClipboardList size={28} />

              <h3>Find your order</h3>

              <p>
                Locate your order reference and
                downloaded receipt.
              </p>
            </div>

            <div className="info-card delivery-step">
              <span className="delivery-step-number">02</span>

              <MessageCircle size={28} />

              <h3>Contact support</h3>

              <p>
                Explain the reason for your return
                and provide your order details.
              </p>
            </div>

            <div className="info-card delivery-step">
              <span className="delivery-step-number">03</span>

              <Package size={28} />

              <h3>Prepare your product</h3>

              <p>
                Keep the product, original packaging
                and included accessories together.
              </p>
            </div>

            <div className="info-card delivery-step">
              <span className="delivery-step-number">04</span>

              <CreditCard size={28} />

              <h3>Receive your refund</h3>

              <p>
                Approved returns may qualify for
                a replacement or refund.
              </p>
            </div>

          </div>

        </section>

        {/* REFUND INFORMATION */}

        <section className="info-card">

          <h2>Refund information</h2>

          <p>
            Refund requests would be reviewed based on
            the reason for the return and the condition
            of the returned product.
          </p>

          <ul className="info-list">
            <li>
              Approved refunds would normally be issued
              through the original payment method.
            </li>

            <li>
              Refund processing times would depend on
              the payment provider and financial institution.
            </li>

            <li>
              Delivery fee refunds would depend on
              the circumstances of the return.
            </li>
          </ul>

          <div className="delivery-calculator-notice">
            <Info size={18} />

            <p>
              All payments on Gadget180° are currently
              processed in Paystack test mode.
              No real refunds are issued.
            </p>
          </div>

        </section>

        {/* PROOF OF PURCHASE */}

        <section className="info-card">

          <h2>Proof of purchase</h2>

          <p>
            Registered customers can access their
            receipts through the order history page
            on the same browser.
          </p>

          <p>
            Guest customers should download and keep
            their receipts after completing checkout,
            as guest orders cannot be accessed through
            order history.
          </p>

          <Link to="/orders" className="info-text-link">
            View order history
          </Link>

        </section>

        {/* CALL TO ACTION */}

        <section className="info-cta">

          <h2>Need help with a return?</h2>

          <p>
            Visit our contact page for assistance
            with returns and refund enquiries.
          </p>

          <Link to="/contact" className="info-cta-btn">
            Contact support
          </Link>

        </section>

        <p className="info-demo-notice">
          This is an illustrative return policy for a
          demonstration e-commerce project. No physical
          returns, replacements or refunds are processed.
        </p>

      </div>
    </div>
  );
}