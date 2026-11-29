import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <div className="hero">
      <div className="hero-text">
        <h1 className="hero-title">
          Gadgets for <span className="hero-highlight">every</span> need
        </h1>

        <p className="hero-description">
          Shop the latest phones, headphones, laptops and accessories in one
          place.
        </p>

        <div className="hero-buttons">
          <button
            className="hero-btn-primary"
            type="button"
            onClick={() => navigate("/shop")}
          >
            Shop now
          </button>

          <button
            className="hero-btn-secondary"
            type="button"
            onClick={() => navigate("/deals")}
          >
            Explore deals
          </button>
        </div>

        <ul className="hero-points">
          <li className="hero-point">Latest gadgets</li>
          <li className="hero-point">Fast delivery</li>
          <li className="hero-point">Quality products</li>
        </ul>
      </div>

      <div className="hero-images">
        <div className="hero-glow"></div>

        <img
        className="hero-image"
        src={`${import.meta.env.BASE_URL}hero-gadgets.png`}
        alt="Premium gadget collection"
      />
      </div>
    </div>
  );
}