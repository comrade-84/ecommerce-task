import React, { useState } from "react";

export default function Header({ query, onQueryChange, onCartClick, cartCount }) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="wordmark" href="#" aria-label="Common Goods home">
        <span className="wordmark-mark">c.</span>
        <span>COMMON GOODS</span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="#products">Shop all</a>
        <a href="#products" onClick={() => onQueryChange("audio")}>Audio</a>
        <a href="#story">Our approach</a>
      </nav>
      <div className="header-actions">
        <label className={`header-search ${searchOpen ? "is-open" : ""}`}>
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={query}
            onChange={event => onQueryChange(event.target.value)}
            placeholder="Search products"
            aria-label="Search products"
          />
        </label>
        <button
          className="header-icon search-toggle"
          type="button"
          aria-label="Toggle search"
          onClick={() => setSearchOpen(open => !open)}
        >
          ⌕
        </button>
        <button className="cart-button" type="button" onClick={onCartClick}>
          <span>Bag</span><span className="cart-count">{cartCount}</span>
        </button>
      </div>
    </header>
  );
}
