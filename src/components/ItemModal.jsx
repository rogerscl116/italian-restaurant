import { useState, useEffect } from "react";
import { categories } from "../data/menuData";

const EMPTY_FORM = { name: "", category: categories[0], description: "", price: "" };

export default function ItemModal({ item, onSave, onClose }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (item) {
      setForm({ ...item, price: String(item.price) });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [item]);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.description.trim()) errs.description = "Description is required";
    const price = parseFloat(form.price);
    if (!form.price || isNaN(price) || price <= 0) errs.price = "Enter a valid price";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onSave({ ...form, price: parseFloat(parseFloat(form.price).toFixed(2)) });
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{item ? "Edit Menu Item" : "Add New Menu Item"}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label>Item Name</label>
            <input
              type="text"
              value={form.name}
              onChange={handleChange("name")}
              placeholder="e.g. Spaghetti Carbonara"
              className={errors.name ? "input-error" : ""}
            />
            {errors.name && <span className="error-msg">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label>Category</label>
            <select value={form.category} onChange={handleChange("category")}>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              value={form.description}
              onChange={handleChange("description")}
              placeholder="Describe the dish, key ingredients, preparation..."
              rows={3}
              className={errors.description ? "input-error" : ""}
            />
            {errors.description && <span className="error-msg">{errors.description}</span>}
          </div>

          <div className="form-group">
            <label>Price (USD)</label>
            <div className="price-input-wrapper">
              <span className="price-symbol">$</span>
              <input
                type="number"
                step="0.01"
                min="0.01"
                value={form.price}
                onChange={handleChange("price")}
                placeholder="0.00"
                className={errors.price ? "input-error" : ""}
              />
            </div>
            {errors.price && <span className="error-msg">{errors.price}</span>}
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {item ? "Save Changes" : "Add Item"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
