import { useState } from "react";
import { categories } from "../data/menuData";
import ItemModal from "./ItemModal";

export default function ManagerPanel({ menu, onAdd, onUpdate, onDelete, onReset }) {
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [editingItem, setEditingItem] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const filtered = menu.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = filterCategory === "All" || item.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const grouped = (filterCategory === "All" ? categories : [filterCategory]).reduce((acc, cat) => {
    const items = filtered.filter((i) => i.category === cat);
    if (items.length > 0) acc[cat] = items;
    return acc;
  }, {});

  const uncategorized = filtered.filter((item) => !categories.includes(item.category));
  if (uncategorized.length > 0) {
    uncategorized.forEach((item) => {
      if (!grouped[item.category]) grouped[item.category] = [];
      grouped[item.category].push(item);
    });
  }

  const handleSaveNew = (data) => {
    onAdd(data);
    setShowAddModal(false);
    showToast(`"${data.name}" added to the menu`);
  };

  const handleSaveEdit = (data) => {
    onUpdate(editingItem.id, data);
    setEditingItem(null);
    showToast(`"${data.name}" updated successfully`);
  };

  const handleDelete = (id) => {
    const item = menu.find((i) => i.id === id);
    onDelete(id);
    setConfirmDeleteId(null);
    showToast(`"${item?.name}" removed from the menu`, "info");
  };

  const handleReset = () => {
    if (window.confirm("Reset the menu to default items? All your changes will be lost.")) {
      onReset();
      showToast("Menu reset to defaults", "info");
    }
  };

  return (
    <div className="manager-panel">
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          {toast.type === "success" ? "✓" : "ℹ"} {toast.message}
        </div>
      )}

      <div className="manager-header">
        <div>
          <h1>Menu Manager</h1>
          <p className="manager-subtitle">Trattoria La Bella Roma · {menu.length} items on menu</p>
        </div>
        <div className="header-actions">
          <button className="btn-outline" onClick={handleReset}>
            Reset Defaults
          </button>
          <button className="btn-primary" onClick={() => setShowAddModal(true)}>
            + Add Item
          </button>
        </div>
      </div>

      <div className="manager-filters">
        <input
          type="text"
          className="search-input"
          placeholder="Search items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="category-filters">
          {["All", ...categories].map((cat) => (
            <button
              key={cat}
              className={`filter-chip ${filterCategory === cat ? "active" : ""}`}
              onClick={() => setFilterCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <span>🍽</span>
          <p>No items match your search.</p>
        </div>
      ) : (
        <div className="manager-sections">
          {Object.entries(grouped).map(([category, items]) => (
            <div key={category} className="manager-section">
              <div className="section-header">
                <h3>{category}</h3>
                <span className="item-count">{items.length} item{items.length !== 1 ? "s" : ""}</span>
              </div>
              <div className="items-table">
                <div className="table-head">
                  <span>Name</span>
                  <span>Description</span>
                  <span>Price</span>
                  <span>Actions</span>
                </div>
                {items.map((item) => (
                  <div key={item.id} className="table-row">
                    <span className="col-name">{item.name}</span>
                    <span className="col-desc">{item.description}</span>
                    <span className="col-price">${item.price.toFixed(2)}</span>
                    <span className="col-actions">
                      <button
                        className="btn-edit"
                        onClick={() => setEditingItem(item)}
                        title="Edit item"
                      >
                        Edit
                      </button>
                      {confirmDeleteId === item.id ? (
                        <span className="confirm-delete">
                          <button className="btn-confirm-del" onClick={() => handleDelete(item.id)}>
                            Confirm
                          </button>
                          <button className="btn-cancel-del" onClick={() => setConfirmDeleteId(null)}>
                            Cancel
                          </button>
                        </span>
                      ) : (
                        <button
                          className="btn-delete"
                          onClick={() => setConfirmDeleteId(item.id)}
                          title="Delete item"
                        >
                          Delete
                        </button>
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {showAddModal && (
        <ItemModal item={null} onSave={handleSaveNew} onClose={() => setShowAddModal(false)} />
      )}
      {editingItem && (
        <ItemModal item={editingItem} onSave={handleSaveEdit} onClose={() => setEditingItem(null)} />
      )}
    </div>
  );
}
