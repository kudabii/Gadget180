import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function PromoBanner({
  title,
  description,
  image,
  buttonText,
  destination,
  variant = "dark",
}) {
  return (
    <section className={`promo-banner ${variant}`}>
      <div className="promo-content">
        <h2 className="promo-title">{title}</h2>

        <p className="promo-description">
          {description}
        </p>

        <Link to={destination} className="promo-button">
          {buttonText}
          <ArrowRight size={18} />
        </Link>
      </div>

      <img
        src={image}
        alt={title}
        className="promo-image"
      />
    </section>
  );
}