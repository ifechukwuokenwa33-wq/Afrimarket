import React, { useState, useEffect } from "react";
import { api } from "../../services/api";

const Dashboard = () => {
  const [stats, setStats] = useState({ products: 0, available: 0, users: 0, categories: 0 });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        const [products, users] = await Promise.all([api.getProducts(), api.getUsers()]);
        setStats({
          products: products.length,
          available: products.filter((product) => product.status === "available").length,
          users: users.length,
          categories: new Set(products.map((product) => product.category).filter(Boolean)).size,
        });
      } catch (requestError) {
        setError(requestError.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  return (
    <div>
      <h2>Marketplace Dashboard</h2>
      {error && <p className="form-error" role="alert">Unable to load dashboard: {error}</p>}
      {loading ? (
        <p className="page-state">Loading dashboard stats…</p>
      ) : (
        <div className="stats-grid">
          <div className="stat-card"><strong>{stats.products}</strong><span>Total Products</span></div>
          <div className="stat-card"><strong>{stats.available}</strong><span>Available Products</span></div>
          <div className="stat-card"><strong>{stats.users}</strong><span>Users</span></div>
          <div className="stat-card"><strong>{stats.categories}</strong><span>Categories</span></div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
