import React from "react";
import ShoppingItem from "./ShoppingItem";

function ShoppingList({ items, onToggle, onDelete }) {
  return (
    <ul className="shopping-list">
      {items.length === 0 ? (
        <p className="empty-msg">Your list is empty!</p>
      ) : (
        items.map((item) => (
          <ShoppingItem
            key={item.id}
            item={item}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))
      )}
    </ul>
  );
}

export default ShoppingList;