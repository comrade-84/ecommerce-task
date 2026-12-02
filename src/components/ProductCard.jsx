import React from "react";

export default function ProductCard({ product, onView, onAdd }) {
  const isDiscounted = product.originalPrice && product.originalPrice > product.price;

  return (
    <article className="product-card">
      <button className="product-image-button" type="button" onClick={() => onView(product)} aria-label={`View ${product.name}`}>
        <img className="product-image" src={product.image} alt={product.imageAlt} loading="lazy" />
        {product.label && <span className="product-label">{product.label}</span>}
        {isDiscounted && <span className="sale-label">Save {Math.round((1 - product.price / product.originalPrice) * 100)}%</span>}
        <span className="quick-view">Quick view <span aria-hidden="true">↗</span></span>
      </button>
      <div className="product-info">
        <div className="product-info-main">
          <button className="product-name" type="button" onClick={() => onView(product)}>{product.name}</button>
          <span className="product-category">{product.category}</span>
        </div>
        <div className="product-pricing">
          <strong>${product.price}</strong>
          {isDiscounted && <del>${product.originalPrice}</del>}
        </div>
      </div>
      <div className="product-card-bottom">
        <span className="rating"><span aria-hidden="true">★</span> {product.rating} <span className="review-count">({product.reviews})</span></span>
        <button className="add-small" type="button" onClick={() => onAdd(product)} aria-label={`Add ${product.name} to cart`}>+</button>
      </div>
    </article>
  );
}
