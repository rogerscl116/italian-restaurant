import { categories } from "../data/menuData";

export default function MenuView({ menu }) {
  const grouped = categories.reduce((acc, cat) => {
    const items = menu.filter((item) => item.category === cat);
    if (items.length > 0) acc[cat] = items;
    return acc;
  }, {});

  const uncategorized = menu.filter((item) => !categories.includes(item.category));
  if (uncategorized.length > 0) {
    uncategorized.forEach((item) => {
      if (!grouped[item.category]) grouped[item.category] = [];
      grouped[item.category].push(item);
    });
  }

  return (
    <div className="menu-view">
      <div className="menu-hero">
        <div className="hero-ornament">❧</div>
        <h1 className="restaurant-title">Trattoria La Bella Roma</h1>
        <p className="restaurant-subtitle">Cucina Italiana Autentica dal 1987</p>
        <div className="hero-divider">
          <span>✦</span>
          <span>✦</span>
          <span>✦</span>
        </div>
        <p className="menu-note">
          All dishes are prepared with the finest seasonal ingredients. Please inform your server of any allergies.
        </p>
      </div>

      <div className="menu-sections">
        {Object.entries(grouped).map(([category, items]) => (
          <section key={category} className="menu-section">
            <h2 className="category-title">{category}</h2>
            <div className="category-divider" />
            <div className="menu-items">
              {items.map((item) => (
                <div key={item.id} className="menu-item">
                  <div className="item-header">
                    <span className="item-name">{item.name}</span>
                    <span className="item-dots" />
                    <span className="item-price">${item.price.toFixed(2)}</span>
                  </div>
                  <p className="item-description">{item.description}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="menu-footer">
        <p>Grazie mille — Thank you for dining with us</p>
        <p>Via della Bella Roma, 42 · Roma, Italia · +39 06 555 0187</p>
      </div>
    </div>
  );
}
