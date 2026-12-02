import React, { useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import ProductCard from "./components/ProductCard.jsx";
import ProductDialog from "./components/ProductDialog.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import { categories, products } from "./data/products.js";
import { useCart } from "./context/CartContext.jsx";

export default function App() {
  const { items, itemCount, subtotal, addItem, changeQuantity, removeItem, clearCart } = useCart();
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartStage, setCartStage] = useState("cart");
  const [toast, setToast] = useState("");

  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const filtered = products.filter(product => {
      const matchesCategory = activeCategory === "All" || product.category === activeCategory;
      const matchesQuery = !normalizedQuery ||
        `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });

    if (sortBy === "price-low") return [...filtered].sort((a, b) => a.price - b.price);
    if (sortBy === "price-high") return [...filtered].sort((a, b) => b.price - a.price);
    if (sortBy === "rating") return [...filtered].sort((a, b) => b.rating - a.rating);
    return filtered;
  }, [activeCategory, query, sortBy]);

  function addProduct(product) {
    addItem(product.id);
    setToast(`${product.name} added to your cart`);
    window.setTimeout(() => setToast(""), 2400);
  }

  function openCart() {
    setCartStage("cart");
    setCartOpen(true);
  }

  function placeOrder() {
    clearCart();
    setCartStage("success");
  }

  return (
    <>
      <div className="announcement">A little more considered. Complimentary shipping on orders over $100. <span>✳</span></div>
      <Header
        query={query}
        onQueryChange={setQuery}
        onCartClick={openCart}
        cartCount={itemCount}
      />

      <main>
        <section className="hero" id="story">
          <img
            className="hero-image"
            src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=2200&q=90"
            alt=""
          />
          <div className="hero-shade" />
          <div className="hero-content">
            <span className="hero-kicker">THE EVERYDAY EDIT · NO. 04</span>
            <h1>Good things,<br /><em>well chosen.</em></h1>
            <p>Useful, beautiful objects for the way you live now. Thoughtfully made, and made to be kept.</p>
            <a className="hero-link" href="#products">Shop the collection <span>↘</span></a>
          </div>
          <span className="hero-caption">OBJECTS FOR A LIFE WELL LIVED — EST. 2024</span>
        </section>

        <section className="shop-section" id="products">
          <div className="shop-intro">
            <div>
              <span className="eyebrow">THE GOOD THINGS</span>
              <h2>Everyday, considered.</h2>
            </div>
            <p>Fewer things. Better things. A collection of small upgrades for the everyday.</p>
          </div>

          <div className="catalog-toolbar">
            <div className="category-list" role="group" aria-label="Filter products by category">
              {categories.map(category => (
                <button
                  type="button"
                  className={`category-button ${activeCategory === category ? "selected" : ""}`}
                  key={category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <label className="sort-control">
              <span>Sort by</span>
              <select value={sortBy} onChange={event => setSortBy(event.target.value)} aria-label="Sort products">
                <option value="featured">Featured</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
                <option value="rating">Top rated</option>
              </select>
            </label>
          </div>

          <div className="results-line" aria-live="polite">
            <span>{visibleProducts.length} thoughtfully chosen {visibleProducts.length === 1 ? "thing" : "things"}</span>
            {query && <button type="button" onClick={() => setQuery("")}>Clear search ×</button>}
          </div>

          {visibleProducts.length ? (
            <div className="product-grid">
              {visibleProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onView={setSelectedProduct}
                  onAdd={addProduct}
                />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <span>Nothing here just yet.</span>
              <p>Try a different search or browse another category.</p>
              <button type="button" onClick={() => { setQuery(""); setActiveCategory("All"); }}>Show all products</button>
            </div>
          )}
        </section>

        <section className="story-strip">
          <span className="story-spark">✳</span>
          <p>Buy less, choose well, make it last.</p>
          <span>Thoughtful design, everyday value.</span>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#"><span className="wordmark-mark">c.</span><span>COMMON GOODS</span></a>
        <span>Made for everyday. Chosen with care.</span>
        <span>© 2026 Common Goods</span>
      </footer>

      {toast && <div className="toast" role="status">{toast}</div>}
      <ProductDialog
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAdd={product => { addProduct(product); setSelectedProduct(null); }}
      />
      <CartDrawer
        isOpen={cartOpen}
        stage={cartStage}
        items={items}
        itemCount={itemCount}
        subtotal={subtotal}
        onClose={() => setCartOpen(false)}
        onChangeQuantity={changeQuantity}
        onRemove={removeItem}
        onCheckout={() => setCartStage(current => current === "checkout" ? "cart" : "checkout")}
        onPlaceOrder={placeOrder}
      />
    </>
  );
}
