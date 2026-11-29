import { Smartphone, Headphones, Laptop, Watch, Cable } from "lucide-react";

function Categories() {
  const categories = [
    { name: "Phones", icon: Smartphone },
    { name: "Audio", icon: Headphones },
    { name: "Laptops", icon: Laptop },
    { name: "Smartwatches", icon: Watch },
    { name: "Accessories", icon: Cable },
  ];

  return (
    <section className="categories">
      <h2 className="section-title">Shop by category</h2>

      <p className="section-description">
        Find the perfect gadget for your lifestyle.
      </p>

      <div className="categories-grid">
        {categories.map(({ name, icon: Icon }) => (
          <button className="category-card" key={name}>
            <Icon size={36} strokeWidth={1.5} />
            <span>{name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default Categories;
