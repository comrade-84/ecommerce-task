import React, { useEffect } from "react";

export default function ProductDialog({ product, onClose, onAdd }) {
  useEffect(() => {
    if (!product) return undefined;
    const onKeyDown = event => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [product, onClose]);

  if (!product) return null;
  const isDiscounted = product.originalPrice && product.originalPrice > product.price;

  return (
    <div className="modal-backdrop" onMouseDown={event => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-modal-title">
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close product details">×</button>
        <div className="modal-image-wrap">
          <img src={product.image} alt={product.imageAlt} />
          {product.label && <span className="product-label">{product.label}</span>}
        </div>
        <div className="modal-product-info">
          <span className="eyebrow">{product.category} / COMMON GOODS</span>
          <h2 id="product-modal-title">{product.name}</h2>
          <div className="modal-rating"><span aria-hidden="true">★</span> {product.rating} <span>({product.reviews} reviews)</span></div>
          <p className="modal-description">{product.description}</p>
          <div className="modal-color"><span>Color</span><strong>{product.color}</strong></div>
          <div className="modal-price"><strong>${product.price}</strong>{isDiscounted && <del>${product.originalPrice}</del>}</div>
          <button className="button button-dark add-to-cart" type="button" onClick={() => onAdd(product)}>
            Add to cart <span>${product.price}</span>
          </button>
          <p className="shipping-note">Complimentary shipping on orders over $100.</p>
        </div>
      </section>
    </div>
  );
}
