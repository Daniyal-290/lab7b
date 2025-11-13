import React, { useState } from "react";

function ShoppingInput({ onAdd }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");

  // Task 3: Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    
    if (name && category) {
      onAdd(name, category); // Send data back to App.js
      setName(""); // Clear input
      setCategory(""); // Clear input
    } else {
      alert("Please enter both a name and a category");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="input-form">
      <input
        type="text"
        placeholder="Item Name (e.g., Milk)"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Category (e.g., Dairy)"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      <button type="submit" className="add-btn">Add Item</button>
    </form>
  );
}

export default ShoppingInput;