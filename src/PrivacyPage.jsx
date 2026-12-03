import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Database,
  UserRound,
  CreditCard,
  HardDrive,
  Trash2,
  Lock,
  Info,
} from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="category-page info-page privacy-page">

      {/* PAGE INTRODUCTION */}

      <div className="info-hero">
        <span className="info-eyebrow">PRIVACY POLICY</span>

        <h1>Your privacy matters</h1>

        <p>
          Understand how information is collected,
          stored and used when you interact with Gadget180°.
        </p>
      </div>

      <div className="info-container">

        <section className="info-card policy-intro">

          <ShieldCheck size={36} />

          <div>
            <h2>Our commitment to privacy</h2>

            <p>
              Gadget180° is a frontend-only demonstration
              e-commerce project. Account and shopping
              information is stored locally in your browser
              rather than in a central store database.
            </p>
          </div>

        </section>

        {/* INFORMATION COLLECTED */}

        <section className="info-card">

          <h2 className="policy-section-title">
            <UserRound size={24} />
            Information we collect
          </h2>

          <p>
            Depending on how you use Gadget180°,
            you may provide the following information:
          </p>

          <ul className="info-list">
            <li>Full name and email address.</li>
            <li>Account registration details.</li>
            <li>Phone number and delivery address.</li>
            <li>Shopping cart and wishlist preferences.</li>
            <li>Order details and payment references.</li>
          </ul>

        </section>

        {/* INFORMATION USAGE */}

        <section className="info-card">

          <h2 className="policy-section-title">
            <Database size={24} />
            How information is used
          </h2>

          <p>
            Information provided within the application
            is used to support its demonstration features,
            including:
          </p>

          <ul className="info-list">
            <li>Creating and accessing local accounts.</li>
            <li>Saving shopping cart and wishlist items.</li>
            <li>Calculating delivery fees.</li>
            <li>Completing simulated checkout transactions.</li>
            <li>Generating order confirmations and receipts.</li>
            <li>Displaying order history for registered users.</li>
          </ul>

        </section>

        {/* BROWSER STORAGE */}

        <section className="info-card">

          <h2 className="policy-section-title">
            <HardDrive size={24} />
            Browser storage
          </h2>

          <p>
            Gadget180° uses localStorage and sessionStorage
            to maintain information within your browser.
          </p>

          <h3>Local storage</h3>

          <p>
            Local storage saves account information,
            shopping cart items, wishlist items and order
            history between browser visits.
          </p>

          <h3>Session storage</h3>

          <p>
            Session storage maintains your login session
            when the Remember Me option is not selected.
          </p>

          <h3>Remember Me</h3>

          <p>
            Selecting Remember Me allows your login session
            and email address to remain saved in the same
            browser after closing and reopening it.
          </p>

          <p>
            Information stored locally is not automatically
            synchronised across browsers or devices.
          </p>

        </section>

        {/* PAYMENT INFORMATION */}

        <section className="info-card">

          <h2 className="policy-section-title">
            <CreditCard size={24} />
            Payment information
          </h2>

          <p>
            Gadget180° uses Paystack in test mode to
            demonstrate the checkout and payment process.
          </p>

          <p>
            Payment information entered into the Paystack
            interface is handled by Paystack. Gadget180°
            does not directly store card numbers or
            card security codes.
          </p>

          <p>
            Order amounts and transaction references
            may be saved locally as part of your
            demonstration order history.
          </p>

          <div className="delivery-calculator-notice">
            <Info size={18} />

            <p>
              Always use test payment details.
              Do not enter real card information.
            </p>
          </div>

        </section>

        {/* ACCOUNT SECURITY */}

        <section className="info-card">

          <h2 className="policy-section-title">
            <Lock size={24} />
            Account security
          </h2>

          <p>
            Account passwords are hashed before being
            stored locally in the browser.
          </p>

          <p>
            However, this authentication system is intended
            for demonstration purposes and does not provide
            production-level account security.
          </p>

          <p>
            Anyone with access to your browser storage
            may be able to inspect or modify locally
            stored information.
          </p>

          <p>
            Please use fictional personal information
            and passwords that you do not use elsewhere.
          </p>

        </section>

        {/* DATA REMOVAL */}

        <section className="info-card">

          <h2 className="policy-section-title">
            <Trash2 size={24} />
            Managing your information
          </h2>

          <p>
            You can manage locally stored information
            through your browser settings.
          </p>

          <ul className="info-list">
            <li>Log out to end your current login session.</li>
            <li>Remove unwanted items from your shopping cart.</li>
            <li>Remove saved products from your wishlist.</li>
            <li>
              Clear the website's browser storage to remove
              locally saved accounts, orders and preferences.
            </li>
          </ul>

          <p>
            Clearing browser storage may permanently
            remove your saved demonstration data.
            Download any receipts you wish to keep beforehand.
          </p>

        </section>

        {/* THIRD-PARTY SERVICES */}

        <section className="info-card">

          <h2>Third-party services</h2>

          <p>
            Gadget180° integrates Paystack to demonstrate
            payment processing. Information handled by
            third-party services may be subject to their
            own privacy policies.
          </p>

          <a
            href="https://paystack.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="info-text-link"
          >
            View Paystack privacy policy
          </a>

        </section>

        {/* CALL TO ACTION */}

        <section className="info-cta">

          <h2>Have a privacy question?</h2>

          <p>
            Visit our contact page or review our
            terms of service for more information.
          </p>

          <div className="policy-cta-actions">

            <Link to="/contact" className="info-cta-btn">
              Contact us
            </Link>

            <Link to="/terms" className="info-secondary-btn">
              Terms of service
            </Link>

          </div>

        </section>

        <p className="info-demo-notice">
          This privacy policy describes the intended
          behaviour of a demonstration e-commerce project
          and is not a production-ready legal policy.
        </p>

      </div>
    </div>
  );
}