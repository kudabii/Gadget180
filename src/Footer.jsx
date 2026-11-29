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

        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            Gadget180°
          </Link>

          <p>
            Your destination for phones, laptops,
            audio devices and everyday tech accessories.
          </p>

          <div className="footer-socials">
            <Globe size={20} />
            <Mail size={20} />
            <MessageCircle size={20} />
          </div>
        </div>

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

        <div className="footer-column">
          <h3>Quick links</h3>

          <Link to="/shop">All products</Link>
          <Link to="/new-arrivals">New arrivals</Link>
          <Link to="/deals">Special offers</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/cart">Shopping cart</Link>
          <Link to="/orders">Order history</Link>
        </div>

        <div className="footer-column">
          <h3>Customer support</h3>

          <span>Contact us</span>
          <span>Delivery information</span>
          <span>Returns and refunds</span>
          <span>FAQs</span>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Gadget180°.
          All rights reserved.
        </p>

        <div className="footer-legal">
          <span>Privacy policy</span>
          <span>Terms of service</span>
        </div>
      </div>
    </footer>
  );
}