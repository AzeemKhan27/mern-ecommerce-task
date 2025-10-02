import React, { useState } from "react";
import { placeOrder } from "../api";
import CartItem from "../components/CartItem";

const CartPage = ({ cart, setCart }) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [message, setMessage] = useState("");

  const updateQuantity = (id, quantity) => {
    setCart(cart.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const handlePlaceOrder = async () => {
    try {
      const res = await placeOrder({ firstName, lastName, address, cart });
      setMessage(res.data.message);
      setCart([]);
    } catch (err) {
      setMessage(err.response?.data?.message || "Error placing order");
    }
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div>
      {cart.map(item => (
        <CartItem key={item.id} item={item} updateQuantity={updateQuantity} />
      ))}
      <h3>Total: ${total}</h3>

      <input placeholder="First Name" value={firstName} onChange={e => setFirstName(e.target.value)} />
      <input placeholder="Last Name" value={lastName} onChange={e => setLastName(e.target.value)} />
      <input placeholder="Address" value={address} onChange={e => setAddress(e.target.value)} />
      <button onClick={handlePlaceOrder}>Place Order</button>
      {message && <p>{message}</p>}
    </div>
  );
};

export default CartPage;
