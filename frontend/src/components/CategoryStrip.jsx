import { Link } from "react-router-dom";
import "../components/category.css";

const categories = [
  { name: "Televisions", icon: "📺", slug: "televisions" },
  { name: "Washing Machines", icon: "🧺", slug: "washing-machines" },
  { name: "Tablets", icon: "📱", slug: "tablets" },
  { name: "Mobiles", icon: "📞", slug: "mobiles" },
  { name: "Audio", icon: "🎧", slug: "audio" },
  { name: "Home Appliances", icon: "🧊", slug: "home appliances" },
  { name: "Laptops", icon: "💻", slug: "laptops" },
  { name: "Wearables", icon: "⌚", slug: "wearables" }
];

export default function CategoryStrip() {
  return (
    <div className="rd-category-strip">
      {categories.map(c => (
        <Link
          to={`/products/${c.slug}`}
          key={c.slug}
          className="rd-category-item"
        >
          <div className="icon">{c.icon}</div>
          <span>{c.name}</span>
        </Link>
      ))}
    </div>
  );
}
