import { MENU_SECTIONS, formatPrice } from "@/data/menu";

export default function MenuSection({ onAddItem }) {
  return (
    <div id="menu" className="menu">
      <h2>Daily Menu</h2>

      {MENU_SECTIONS.map((section) => (
        <div key={section.title}>
          <h3>{section.title}</h3>
          {section.items.map((item) => (
            <div className="item" key={item.name}>
              <div className="item-info">
                <b>{item.name}</b>
                <small>{item.description}</small>
              </div>
              <span className="price">{formatPrice(item.price)}</span>
              <button
                type="button"
                className="add-btn"
                onClick={() => onAddItem(item.name, item.price)}
              >
                Add
              </button>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
