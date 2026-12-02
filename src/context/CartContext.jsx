import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { products } from "../data/products.js";

const CartContext = createContext(null);
const STORAGE_KEY = "common-goods-cart";

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter(item =>
      item &&
      products.some(product => product.id === item.productId) &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (productId, quantity = 1) => {
    setItems(current => {
      const existing = current.find(item => item.productId === productId);
      if (existing) {
        return current.map(item => item.productId === productId
          ? { ...item, quantity: item.quantity + quantity }
          : item
        );
      }
      return [...current, { productId, quantity }];
    });
  };

  const changeQuantity = (productId, quantity) => {
    if (quantity < 1) return;
    setItems(current => current.map(item => item.productId === productId
      ? { ...item, quantity }
      : item
    ));
  };

  const removeItem = productId => {
    setItems(current => current.filter(item => item.productId !== productId));
  };

  const clearCart = () => setItems([]);

  const cartItems = useMemo(() => items.map(item => ({
    ...item,
    product: products.find(product => product.id === item.productId)
  })), [items]);
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0);

  const value = {
    items: cartItems,
    itemCount,
    subtotal,
    addItem,
    changeQuantity,
    removeItem,
    clearCart
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
}
