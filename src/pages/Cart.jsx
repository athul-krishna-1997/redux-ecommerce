import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

export default function Cart() {
  const { cartItems, removeFromCart, updateQty, clearCart } = useContext(CartContext);

  const total = cartItems.reduce((s, i) => s + i.price * (i.qty || 1), 0).toFixed(2);

  if (cartItems.length === 0) {
    return <div className="container my-4"><h3>Your cart is empty</h3></div>;
  }

  return (
    <div className="container my-4">
      <h2>Your Cart</h2>
      {cartItems.map(item => (
        <div className="d-flex align-items-center border rounded p-2 mb-2" key={item.id}>
          <img src={item.image} alt={item.title} style={{ height: 80, objectFit: 'contain' }} />
          <div className="ms-3 flex-grow-1">
            <h6>{item.title}</h6>
            <p className="mb-1">${item.price} x {item.qty}</p>
            <div className="d-flex align-items-center gap-2">
              <input type="number" value={item.qty} min="1" style={{ width: 70 }}
                onChange={(e) => updateQty(item.id, Math.max(1, Number(e.target.value)))} />
              <button className="btn btn-sm btn-danger" onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          </div>
        </div>
      ))}

      <div className="mt-3 d-flex justify-content-between align-items-center">
        <h4>Total: ${total}</h4>
        <div>
          <button className="btn btn-outline-secondary me-2" onClick={clearCart}>Clear</button>
          <button className="btn btn-primary">Proceed to Checkout</button>
        </div>
      </div>
    </div>
  );
}
