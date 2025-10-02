import React from "react";

const CartItem = ({ item, updateQuantity }) => {
  return (
    <div style={{ borderBottom: "1px solid #ddd", padding: "10px" }}>
      <h4>{item.name}</h4>
      <p>${item.price}</p>
      <input
        type="number"
        value={item.quantity}
        min="1"
        onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
      />
    </div>
  );
};

export default CartItem;
