import React from "react";

function ShoppingItem({ item, onToggle, onDelete }) {
  return (
    // Task 4: Highlight purchased items with dynamic class
    <li className={`shopping-item ${item.purchased ? "purchased" : ""}`}>
      <div className="item-info">
        <span className="item-name">{item.name}</span>
        <span className="item-category">({item.category})</span>
      </div>
      
      <div className="item-actions">
        {/* Task 3: Event handlers for buttons */}
        <button 
          onClick={() => onToggle(item.id)} 
          className="check-btn"
        >
          {item.purchased ? "Undo" : "Purchased"}
        </button>
        
        <button 
          onClick={() => onDelete(item.id)} 
          className="delete-btn"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default ShoppingItem;