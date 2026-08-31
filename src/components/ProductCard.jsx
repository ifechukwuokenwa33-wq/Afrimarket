
import React from 'react';
import { Link } from 'react-router-dom';

const FALLBACK_IMAGE = 'https://placehold.co/800x600/111111/ffffff?text=Afrimarket';

const FALLBACK_DESCRIPTION = "No description available for this product.";

const ProductCard = ({ product }) => {
  const safeDescription = product.description ?? FALLBACK_DESCRIPTION;
  const excerpt = safeDescription.length > 100
    ? `${safeDescription.substring(0, 100)}...`
    : safeDescription;

  return (
    <article className="product-card">
      <img
        src={product.imageUrl || FALLBACK_IMAGE}
        alt={product.name}
        onError={(event) => {
          event.currentTarget.src = FALLBACK_IMAGE;
        }}
      />
      <div className="product-card-content">
        <div className="product-card-meta">
          <span>{product.category}</span>
          <span>{product.condition}</span>
        </div>
        <h2>{product.name}</h2>
        <p>{excerpt}</p>
        <div className="product-card-footer">
          <strong>₦{Number(product.price).toLocaleString()}</strong>
          <span>{product.location}</span>
        </div>
        <Link to={`/product/${product.id}`} className="btn">View Product</Link>
      </div>
    </article>
  );
};

export default ProductCard;
