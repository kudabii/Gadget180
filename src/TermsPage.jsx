import { Link } from "react-router-dom";
import {
  FileText,
  UserRound,
  ShoppingBag,
  CreditCard,
  Truck,
  RotateCcw,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

export default function TermsPage() {
  return (
    <div className="category-page info-page terms-page">

      {/* PAGE INTRODUCTION */}

      <div className="info-hero">
        <span className="info-eyebrow">TERMS OF SERVICE</span>

        <h1>Terms and conditions</h1>

        <p>
          Please review the following terms before
          using the Gadget180° platform.
        </p>
      </div>

      <div className="info-container">

        {/* INTRODUCTION */}

        <section className="info-card policy-intro">

          <FileText size={36} />

          <div>
            <h2>Introduction</h2>

            <p>
              Gadget180° is a demonstration e-commerce
              platform created to showcase an online
              gadget shopping experience.
            </p>

            <p>
              These terms describe the intended use
              of the platform and its available features.
            </p>
          </div>

        </section>

        {/* USER ACCOUNTS */}

        <section className="info-card">

          <h2 className="policy-section-title">
            <UserRound size={24} />
            User accounts
          </h2>

          <p>
            Users may create an account or continue
            shopping as a guest.
          </p>

          <ul className="info-list">
            <li>
              Use fictional personal information
              when creating a demonstration account.
            </li>

            <li>
              Keep your login credentials private.
            </li>

            <li>
              Avoid using passwords associated with
              your real online accounts.
            </li>

            <li>
              Account information is stored locally
              and is not synchronised across devices.
            </li>

            <li>
              Registered users can access their locally
              saved order history.
            </li>
          </ul>

        </section>

        {/* PRODUCTS AND PRICING */}

        <section className="info-card">

          <h2 className="policy-section-title">
            <ShoppingBag size={24} />
            Products and pricing
          </h2>

          <p>
            Product images, descriptions, specifications
            and prices are displayed for demonstration
            purposes.
          </p>

          <ul className="info-list">
            <li>
              All product prices are displayed in
              Nigerian Naira (NGN).
            </li>

            <li>
              Promotional prices and discounts are
              illustrative.
            </li>

            <li>
              Product listings do not represent
              confirmed physical inventory.
            </li>

            <li>
              Product information and prices may
              change as the project is updated.
            </li>
          </ul>

        </section>

        {/* ORDERS AND PAYMENTS */}

        <section className="info-card">

          <h2 className="policy-section-title">
            <CreditCard size={24} />
            Orders and payments
          </h2>

          <p>
            Gadget180° uses Paystack in test mode
            to demonstrate online payment processing.
          </p>

          <ul className="info-list">
            <li>
              No real financial transactions are
              intended to take place.
            </li>

            <li>
              Users should only enter test payment details.
            </li>

            <li>
              Successful test transactions generate
              demonstration order confirmations and receipts.
            </li>

            <li>
              Guest customers should download their
              receipts before leaving the confirmation page.
            </li>
          </ul>

        </section>

        {/* SHIPPING AND DELIVERY */}

        <section className="info-card">

          <h2 className="policy-section-title">
            <Truck size={24} />
            Shipping and delivery
          </h2>

          <p>
            The platform demonstrates nationwide
            delivery across Nigeria and free store
            pickup in Abuja.
          </p>

          <p>
            Delivery charges are calculated according
            to the selected state and included in
            the checkout total.
          </p>

          <p>
            No physical products are dispatched or
            made available for collection.
          </p>

          <Link to="/delivery" className="info-text-link">
            View delivery information
          </Link>

        </section>

        {/* RETURNS AND REFUNDS */}

        <section className="info-card">

          <h2 className="policy-section-title">
            <RotateCcw size={24} />
            Returns and refunds
          </h2>

          <p>
            Gadget180° provides an illustrative
            7-day return policy to demonstrate how
            an online store might handle eligible returns.
          </p>

          <p>
            As no real purchases are processed,
            physical returns, replacements and
            financial refunds are not available.
          </p>

          <Link to="/returns" className="info-text-link">
            View returns and refunds policy
          </Link>

        </section>

        {/* PRIVACY */}

        <section className="info-card">

          <h2 className="policy-section-title">
            <ShieldCheck size={24} />
            Privacy and data storage
          </h2>

          <p>
            Account information, shopping preferences
            and order details are stored locally
            within your browser.
          </p>

          <p>
            Clearing browser storage may remove
            your saved accounts, orders, cart
            and wishlist information.
          </p>

          <Link to="/privacy" className="info-text-link">
            View privacy policy
          </Link>

        </section>

        {/* PLATFORM LIMITATIONS */}

        <section className="info-card">

          <h2 className="policy-section-title">
            <AlertCircle size={24} />
            Platform limitations
          </h2>

          <p>
            Gadget180° is an educational and portfolio
            project rather than an operational retail store.
          </p>

          <ul className="info-list">
            <li>
              The platform does not provide
              production-level authentication.
            </li>

            <li>
              Locally stored information may be lost
              when browser data is cleared.
            </li>

            <li>
              Features may change or become unavailable
              during development.
            </li>

            <li>
              The platform should not be relied upon
              for real commercial transactions.
            </li>
          </ul>

        </section>

        {/* ACCEPTABLE USE */}

        <section className="info-card">

          <h2>Acceptable use</h2>

          <p>
            Users are encouraged to explore and test
            the available shopping features responsibly.
          </p>

          <p>
            Do not submit sensitive personal information,
            real payment credentials or malicious content
            through the platform.
          </p>

        </section>

        {/* CHANGES TO TERMS */}

        <section className="info-card">

          <h2>Changes to these terms</h2>

          <p>
            These demonstration terms may be updated
            as new features are introduced or existing
            functionality is improved.
          </p>

        </section>

        {/* CALL TO ACTION */}

        <section className="info-cta">

          <h2>Have any questions?</h2>

          <p>
            Explore our frequently asked questions
            or visit our contact page.
          </p>

          <div className="policy-cta-actions">

            <Link to="/contact" className="info-cta-btn">
              Contact us
            </Link>

            <Link to="/faq" className="info-secondary-btn">
              View FAQs
            </Link>

          </div>

        </section>

        <p className="info-demo-notice">
          These terms are provided for a demonstration
          e-commerce project and are not intended as
          production-ready commercial terms.
        </p>

      </div>
    </div>
  );
}