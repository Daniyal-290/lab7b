import React, { useState } from "react";
import ShoppingList from "./ShoppingList";
import ShoppingInput from "./ShoppingInput";
import "./App.css";

function App() {
  // Task 2: Use useState to store and manage items
  const [items, setItems] = useState([]);

  // Task 3: Add a new item function
  const addItem = (name, category) => {
    const newItem = {
      id: Date.now(), // Unique ID based on time
      name: name,
      category: category,
      purchased: false,
    };
    // Task 2: Updating state correctly (spread operator)
    setItems([...items, newItem]);
  };

  // Task 2 & 3: Mark item as purchased
  const togglePurchased = (id) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, purchased: !item.purchased } : item
      )
    );
  };

  // Task 2 & 3: Remove an item function
  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="app-container">
      <h1>My Shopping List</h1>
      {/* Pass the addItem function to the input component */}
      <ShoppingInput onAdd={addItem} />
      
      {/* Pass the items and handler functions to the list component */}
      <ShoppingList
        items={items}
        onToggle={togglePurchased}
        onDelete={deleteItem}
      />
    </div>
  );
}

export default App;