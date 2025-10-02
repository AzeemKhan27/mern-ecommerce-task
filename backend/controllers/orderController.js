exports.placeOrder = (req, res) => {
  const { firstName, lastName, address, cart } = req.body;
  if (!firstName || !lastName || !address || !cart || cart.length === 0) {
    return res.status(400).json({ message: "All fields are required" });
  }
  console.log("Order received:", { firstName, lastName, address, cart });
  res.json({ message: "Order placed successfully!" });
};
