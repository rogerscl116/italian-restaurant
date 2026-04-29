import { useState } from "react";
import { useMenu } from "./hooks/useMenu";
import MenuView from "./components/MenuView";
import ManagerPanel from "./components/ManagerPanel";
import "./App.css";

function App() {
  const [view, setView] = useState("menu");
  const { menu, addItem, updateItem, deleteItem, resetToDefaults } = useMenu();

  return (
    <div className="app">
      <nav className="top-nav">
        <div className="nav-brand">
          <span className="nav-logo">🍝</span>
          <span className="nav-name">Trattoria La Bella Roma</span>
        </div>
        <div className="nav-tabs">
          <button
            className={`nav-tab ${view === "menu" ? "active" : ""}`}
            onClick={() => setView("menu")}
          >
            Menu
          </button>
          <button
            className={`nav-tab ${view === "manager" ? "active" : ""}`}
            onClick={() => setView("manager")}
          >
            Manager
          </button>
        </div>
      </nav>

      <main className="main-content">
        {view === "menu" ? (
          <MenuView menu={menu} />
        ) : (
          <ManagerPanel
            menu={menu}
            onAdd={addItem}
            onUpdate={updateItem}
            onDelete={deleteItem}
            onReset={resetToDefaults}
          />
        )}
      </main>
    </div>
  );
}

export default App;
