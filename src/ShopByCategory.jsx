import { Link } from "react-router-dom";
import {
  Smartphone,
  Headphones,
  Laptop,
  Watch,
  Cable,
} from "lucide-react";

const categories = [
  { name: "Phones", icon: Smartphone },
  { name: "Audio", icon: Headphones },
  { name: "Laptops", icon: Laptop },
  { name: "Smartwatches", icon: Watch },
  { name: "Accessories", icon: Cable },
];

export default function ShopByCategory() {
  return (
    <section className="shop-by-category">
      <h2 className="shop-category-title">
        Shop by Category
      </h2>

      <p className="shop-category-description">
        Find the perfect gadget for your needs.
      </p>

      <div className="shop-category-grid">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <Link
              key={category.name}
              to={`/category/${category.name.toLowerCase()}`}
              className="shop-category-card"
            >
              <div className="shop-category-icon">
                <Icon size={36} strokeWidth={1.5} />
              </div>

              <h3>{category.name}</h3>
            </Link>
          );
        })}
      </div>
    </section>
  );
}