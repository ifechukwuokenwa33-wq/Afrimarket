import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../services/api";

const FALLBACK_IMAGE = "https://placehold.co/1000x700/111111/ffffff?text=Afrimarket";

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await api.getProduct(id);
        setProduct(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!product) return <div>Product not found</div>;

  return (
    <div className="product-detail">
      <img
        src={product.imageUrl || FALLBACK_IMAGE}
        alt={product.name}
        onError={(event) => {
          event.currentTarget.src = FALLBACK_IMAGE;
        }}
      />
      <div className="product-detail-content">
        <p className="eyebrow">{product.category} / {product.condition}</p>
        <h1>{product.name}</h1>
        <div className="product-detail-price">₦{Number(product.price).toLocaleString()}</div>
        <p className="product-detail-description">{product.description}</p>
        <div className="product-facts">
          <span><strong>Seller</strong>{product.seller}</span>
          <span><strong>Location</strong>{product.location}</span>
          <span><strong>Availability</strong>{product.stock > 0 ? `${product.stock} in stock` : "Sold out"}</span>
        </div>
        {product.sellerEmail ? (
          <a className="btn" href={`mailto:${product.sellerEmail}?subject=${encodeURIComponent(`Afrimarket enquiry: ${product.name}`)}`}>Contact Seller</a>
        ) : (
          <Link className="btn" to={`/contact?product=${encodeURIComponent(product.name)}`}>Contact Seller</Link>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
