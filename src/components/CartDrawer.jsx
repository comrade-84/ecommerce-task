import React, { useState } from "react";

const money = amount => new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2
}).format(amount);

export default function CartDrawer({
  isOpen,
  stage,
  items,
  itemCount,
  subtotal,
  onClose,
  onChangeQuantity,
  onRemove,
  onCheckout,
  onPlaceOrder
}) {
  const [orderNumber, setOrderNumber] = useState("");

  if (!isOpen) return null;
  const shipping = subtotal === 0 || subtotal >= 100 ? 0 : 8;

  function submitOrder(event) {
    event.preventDefault();
    const number = `CG-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    setOrderNumber(number);
    onPlaceOrder();
  }

  return (
    <div className="drawer-backdrop" onMouseDown={event => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <header className="drawer-header">
          <div>
            <span className="eyebrow">YOUR SELECTION</span>
            <h2 id="cart-title">{stage === "checkout" ? "Checkout" : stage === "success" ? "Order placed" : `Your cart (${itemCount})`}</h2>
          </div>
          <button className="modal-close" type="button" onClick={onClose} aria-label="Close cart">×</button>
        </header>

        {stage === "success" ? (
          <div className="order-success">
            <span className="success-check">✓</span>
            <p className="eyebrow">THANK YOU</p>
            <h3>Your order is confirmed.</h3>
            <p>We've prepared your order <strong>{orderNumber}</strong>. This is a demo checkout; no payment was taken.</p>
            <button className="button button-dark" type="button" onClick={onClose}>Continue browsing</button>
          </div>
        ) : stage === "checkout" ? (
          <form className="checkout-form" onSubmit={submitOrder}>
            <button className="back-to-cart" type="button" onClick={onCheckout}>← Back to cart</button>
            <p className="checkout-heading">Shipping details</p>
            <label>Full name<input name="name" autoComplete="name" required placeholder="Your name" /></label>
            <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
            <label>Street address<input name="address" autoComplete="street-address" required placeholder="123 Main Street" /></label>
            <div className="checkout-fields">
              <label>City<input name="city" autoComplete="address-level2" required /></label>
              <label>ZIP code<input name="zip" autoComplete="postal-code" required /></label>
            </div>
            <div className="drawer-total checkout-total">
              <span>Total</span><strong>{money(subtotal + shipping)}</strong>
            </div>
            <button className="button button-dark checkout-button" type="submit">Place demo order <span>→</span></button>
            <p className="demo-note">Demo checkout only — no payment will be collected.</p>
          </form>
        ) : (
          <>
            <div className="shipping-progress">
              <p>{subtotal >= 100 ? "You've unlocked complimentary shipping." : `You're ${money(100 - subtotal)} away from complimentary shipping.`}</p>
              <div><span style={{ width: `${Math.min(100, (subtotal / 100) * 100)}%` }} /></div>
            </div>
            <div className="cart-items">
              {items.length ? items.map(({ product, quantity }) => (
                <article className="cart-item" key={product.id}>
                  <img src={product.image} alt={product.imageAlt} />
                  <div className="cart-item-info">
                    <div className="cart-item-heading">
                      <div><strong>{product.name}</strong><span>{product.color}</span></div>
                      <strong>{money(product.price * quantity)}</strong>
                    </div>
                    <div className="cart-item-controls">
                      <div className="quantity-control" aria-label={`Quantity for ${product.name}`}>
                        <button type="button" onClick={() => onChangeQuantity(product.id, quantity - 1)} aria-label="Decrease quantity">−</button>
                        <span>{quantity}</span>
                        <button type="button" onClick={() => onChangeQuantity(product.id, quantity + 1)} aria-label="Increase quantity">+</button>
                      </div>
                      <button className="remove-item" type="button" onClick={() => onRemove(product.id)}>Remove</button>
                    </div>
                  </div>
                </article>
              )) : (
                <div className="empty-cart">
                  <svg className="empty-cart-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L21.5 8H6" />
                    <circle cx="10" cy="20" r="1" />
                    <circle cx="18" cy="20" r="1" />
                  </svg>
                  <h3>Your cart is empty.</h3>
                  <p>Add a few everyday favorites and they’ll show up here.</p>
                  <button className="button button-dark" type="button" onClick={onClose}>Explore the collection</button>
                </div>
              )}
            </div>
            {items.length > 0 && (
              <footer className="cart-footer">
                <div className="subtotal-line"><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
                <div className="subtotal-line shipping-line"><span>Shipping</span><span>{shipping === 0 ? "Complimentary" : money(shipping)}</span></div>
                <div className="drawer-total"><span>Total</span><strong>{money(subtotal + shipping)}</strong></div>
                <button className="button button-dark checkout-button" type="button" onClick={onCheckout}>Continue to checkout <span>→</span></button>
                <p className="demo-note">Secure checkout · Easy 30-day returns</p>
              </footer>
            )}
          </>
        )}
      </aside>
    </div>
  );
}
