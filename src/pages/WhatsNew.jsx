import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { api } from "../services/api";

const updates = [
  {
    date: "August 2026",
    label: "Marketplace",
    title: "A bigger, better local marketplace",
    description: "Afrimarket now has more products across fashion, furniture, electronics, home, and food, making it easier to find something useful nearby.",
  },
  {
    date: "August 2026",
    label: "Discovery",
    title: "Find products your way",
    description: "Search by product name and narrow results by category, location, or condition with the new marketplace filters.",
  },
  {
    date: "July 2026",
    label: "For sellers",
    title: "A clearer listing workflow",
    description: "Sellers can now include pricing, stock, condition, location, and availability so buyers get the information they need upfront.",
  },
];

const WhatsNew = () => {
  const [featured, setFeatured] = useState([]);
  const [counts, setCounts] = useState({ products: 0, categories: 0, users: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [products, users] = await Promise.all([api.getProducts(), api.getUsers()]);
        const sortedByRecent = [...products]
          .filter((product) => product.name && product.description)
          .sort((a, b) => new Date(b.dateAdded || 0) - new Date(a.dateAdded || 0));
        setFeatured(sortedByRecent.slice(0, 6));
        setCounts({
          products: products.length,
          categories: new Set(products.map((product) => product.category).filter(Boolean)).size,
          users: users.length,
        });
      } catch (requestError) {
        setError(requestError.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="info-page updates-page">
      <section className="info-hero updates-hero">
        <p className="eyebrow">WHAT'S NEW AT MARKETHUB</p>
        <h1>Good things are happening close to home.</h1>
        <p>New tools, better listings, and more ways to discover the people and products shaping your local market.</p>
      </section>

      <section className="updates-section">
        <div className="section-heading">
          <p className="eyebrow">LATEST UPDATES</p>
          <h2>The latest from the marketplace.</h2>
        </div>
        <div className="updates-list">
          {updates.map((update) => (
            <article className="update-item" key={`${update.date}-${update.title}`}>
              <div className="update-date">{update.date}</div>
              <div className="update-content">
                <span className="update-label">{update.label}</span>
                <h3>{update.title}</h3>
                <p>{update.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="whats-new-editorial">
        <div>
          <p className="eyebrow">A NOTE FROM AFRIMARKET</p>
          <h2>More useful details. More confident decisions.</h2>
        </div>
        <div className="whats-new-editorial-copy">
          <p>We are continuing to shape Afrimarket around the everyday experience of local shopping. That means better product information, easier discovery, and a clearer path from "I like this" to "I know who to contact."</p>
          <p>Our growing catalog brings together independent makers, second-hand sellers, food producers, and practical local businesses. Every new listing is another way to keep value moving through the community.</p>
        </div>
      </section>

      {error && <p className="form-error" role="alert">Unable to load latest products: {error}</p>}
      {!loading && featured.length > 0 && (
        <section className="best-selling-section">
          <div className="section-heading">
            <p className="eyebrow">POPULAR RIGHT NOW</p>
            <h2>Featured Products</h2>
            <p>Fresh community listings getting attention from buyers this season.</p>
          </div>
          <div className="product-grid best-selling-grid">
            {featured.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
          <Link to="/marketplace" className="text-link dark-link best-selling-link">View all products <span aria-hidden="true">↗</span></Link>
        </section>
      )}

      <section className="feature-strip">
        <div><span className="feature-number">{counts.products}</span><span>Products to explore</span></div>
        <div><span className="feature-number">{counts.categories}</span><span>Local categories</span></div>
        <div><span className="feature-number">{counts.users}</span><span>Marketplace members</span></div>
      </section>

      <section className="info-cta">
        <h2>See what is waiting nearby.</h2>
        <Link to="/marketplace" className="btn">Explore the Marketplace</Link>
      </section>
    </div>
  );
};

export default WhatsNew;
