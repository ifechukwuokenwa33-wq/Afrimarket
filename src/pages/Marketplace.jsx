import React, { useState, useEffect } from "react";
import ProductGrid from "../components/ProductGrid";
import { api } from "../services/api";

const Marketplace = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [location, setLocation] = useState("all");
  const [condition, setCondition] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await api.getProducts();
        setProducts(data.filter((product) => product.name && product.description));
      } catch (fetchError) {
        setError(fetchError.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <div className="page-state">Loading marketplace...</div>;
  if (error) return <div className="page-state">Unable to load marketplace: {error}</div>;

  const categories = [...new Set(products.map((product) => product.category).filter(Boolean))];
  const locations = [...new Set(products.map((product) => product.location).filter(Boolean))];
  const conditions = [...new Set(products.map((product) => product.condition).filter(Boolean))];
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "all" || product.category === category;
    const matchesLocation = location === "all" || product.location === location;
    const matchesCondition = condition === "all" || product.condition === condition;
    return matchesSearch && matchesCategory && matchesLocation && matchesCondition;
  });

  return (
    <div className="marketplace-page">
      <section className="marketplace-hero">
        <p className="eyebrow">THE MARKETPLACE</p>
        <h1>Find something worth taking home.</h1>
        <p>Shop products from sellers in your community, all in one place.</p>
        <input
          className="marketplace-search"
          type="search"
          placeholder="Search products..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </section>

      <section className="marketplace-toolbar" aria-label="Product filters">
        <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="all">All categories</option>
          {categories.map((value) => <option key={value} value={value}>{value}</option>)}
        </select>
        <select value={location} onChange={(event) => setLocation(event.target.value)}>
          <option value="all">All locations</option>
          {locations.map((value) => <option key={value} value={value}>{value}</option>)}
        </select>
        <select value={condition} onChange={(event) => setCondition(event.target.value)}>
          <option value="all">Any condition</option>
          {conditions.map((value) => <option key={value} value={value}>{value}</option>)}
        </select>
        <span className="results-count">{filteredProducts.length} products</span>
      </section>

      {filteredProducts.length > 0 ? (
        <ProductGrid products={filteredProducts} />
      ) : (
        <div className="empty-state">
          <h2>No products found</h2>
          <p>Try another search or clear one of the filters.</p>
        </div>
      )}
    </div>
  );
};

export default Marketplace;
