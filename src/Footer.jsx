import { Link } from "react-router-dom";
import { Globe, Mail, MessageCircle } from "lucide-react";

export default function Footer() {
  const categories = [
    "Phones",
    "Audio",
    "Laptops",
    "Smartwatches",
    "Accessories",
  ];

  return (
    <footer className="footer">
      <div className="footer-grid">

        {/* BRAND INFORMATION */}

        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            Gadget180°
          </Link>

          <p>
            Your destination for phones, laptops,
            audio devices and everyday tech accessories.
          </p>

          <div className="footer-socials">

            <Link
              to="/about"
              aria-label="About Gadget180"
              title="About us"
            >
              <Globe size={20} />
            </Link>

            <Link
              to="/contact"
              aria-label="Contact Gadget180"
              title="Contact us"
            >
              <Mail size={20} />
            </Link>

            <Link
              to="/faq"
              aria-label="Frequently asked questions"
              title="Help centre"
            >
              <MessageCircle size={20} />
            </Link>

          </div>
        </div>

        {/* SHOP CATEGORIES */}

        <div className="footer-column">
          <h3>Shop</h3>

          {categories.map((category) => (
            <Link
              key={category}
              to={`/category/${category.toLowerCase()}`}
            >
              {category}
            </Link>
          ))}
        </div>

        {/* QUICK LINKS */}

        <div className="footer-column">
          <h3>Quick links</h3>

          <Link to="/shop">All products</Link>
          <Link to="/new-arrivals">New arrivals</Link>
          <Link to="/deals">Special offers</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/cart">Shopping cart</Link>
          <Link to="/orders">Order history</Link>
        </div>

        {/* CUSTOMER SUPPORT */}

        <div className="footer-column">
          <h3>Customer support</h3>

          <Link to="/about">About us</Link>
          <Link to="/contact">Contact us</Link>
          <Link to="/delivery">Delivery information</Link>
          <Link to="/returns">Returns and refunds</Link>
          <Link to="/faq">FAQs</Link>
        </div>

      </div>

      {/* FOOTER BOTTOM */}

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Gadget180°.
          All rights reserved.
        </p>

        <div className="footer-legal">
          <Link to="/privacy">Privacy policy</Link>
          <Link to="/terms">Terms of service</Link>
        </div>
      </div>
    </footer>
  );
}