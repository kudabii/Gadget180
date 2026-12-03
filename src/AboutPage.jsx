import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Truck,
  ShieldCheck,
  Headphones,
  Smartphone,
  Laptop,
  Watch,
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="category-page info-page about-page">

      {/* PAGE INTRODUCTION */}

      <div className="info-hero">
        <span className="info-eyebrow">ABOUT US</span>

        <h1>Get to know Gadget180°</h1>

        <p>
          Your destination for everyday technology,
          innovative gadgets and essential accessories.
        </p>
      </div>

      <div className="info-container">

        {/* WHO WE ARE */}

        <section className="info-card">
          <h2>Who we are</h2>

          <p>
            Gadget180° is an online gadget store concept
            designed to make shopping for technology
            simple, convenient and accessible.
          </p>

          <p>
            From smartphones and laptops to audio devices,
            smartwatches and accessories, our platform
            brings everyday technology together in one place.
          </p>
        </section>

        {/* OUR MISSION */}

        <section className="info-card">
          <h2>Our mission</h2>

          <p>
            Our mission is to provide a straightforward
            shopping experience that helps customers
            discover and compare gadgets that suit their
            needs, preferences and budgets.
          </p>
        </section>

        {/* WHY SHOP WITH US */}

        <section className="info-section">
          <h2>Why shop with Gadget180°?</h2>

          <div className="about-features-grid">

            <div className="about-feature-card">
              <ShoppingBag size={30} />

              <h3>Wide product selection</h3>

              <p>
                Explore a variety of gadgets and accessories
                across multiple categories.
              </p>
            </div>

            <div className="about-feature-card">
              <Truck size={30} />

              <h3>Nationwide delivery</h3>

              <p>
                Explore delivery options across all 36
                Nigerian states and the FCT.
              </p>
            </div>

            <div className="about-feature-card">
              <ShieldCheck size={30} />

              <h3>Convenient checkout</h3>

              <p>
                Experience a simple checkout process
                with Paystack test-mode payments.
              </p>
            </div>

            <div className="about-feature-card">
              <Headphones size={30} />

              <h3>Customer-focused experience</h3>

              <p>
                Easily access delivery information,
                frequently asked questions and order details.
              </p>
            </div>

          </div>
        </section>

        {/* PRODUCT CATEGORIES */}

        <section className="info-section">
          <h2>Discover our products</h2>

          <div className="about-categories-grid">

            <Link
              to="/category/phones"
              className="about-category-card"
            >
              <Smartphone size={30} />
              <h3>Phones</h3>
            </Link>

            <Link
              to="/category/laptops"
              className="about-category-card"
            >
              <Laptop size={30} />
              <h3>Laptops</h3>
            </Link>

            <Link
              to="/category/audio"
              className="about-category-card"
            >
              <Headphones size={30} />
              <h3>Audio</h3>
            </Link>

            <Link
              to="/category/smartwatches"
              className="about-category-card"
            >
              <Watch size={30} />
              <h3>Smartwatches</h3>
            </Link>

          </div>
        </section>

        {/* CALL TO ACTION */}

        <section className="info-cta">
          <h2>Find your next favourite gadget</h2>

          <p>
            Explore our collection and discover technology
            that fits your lifestyle.
          </p>

          <Link to="/shop" className="info-cta-btn">
            Explore products
          </Link>
        </section>

        <p className="info-demo-notice">
          Gadget180° is a demonstration e-commerce project.
          Products, payments and fulfilment are for
          demonstration purposes.
        </p>

      </div>
    </div>
  );
}