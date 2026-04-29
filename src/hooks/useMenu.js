import { useState, useEffect } from "react";
import { initialMenu } from "../data/menuData";

const STORAGE_KEY = "trattoria_menu";

export function useMenu() {
  const [menu, setMenu] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : initialMenu;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(menu));
  }, [menu]);

  const addItem = (item) => {
    const newItem = { ...item, id: Date.now() };
    setMenu((prev) => [...prev, newItem]);
    return newItem;
  };

  const updateItem = (id, updates) => {
    setMenu((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  };

  const deleteItem = (id) => {
    setMenu((prev) => prev.filter((item) => item.id !== id));
  };

  const resetToDefaults = () => {
    setMenu(initialMenu);
  };

  return { menu, addItem, updateItem, deleteItem, resetToDefaults };
}
