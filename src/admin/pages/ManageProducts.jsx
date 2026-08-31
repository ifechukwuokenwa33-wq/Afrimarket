import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../../services/api";

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.getProducts().then(setProducts).catch((requestError) => setError(requestError.message)).finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await api.deleteProduct(id);
        setProducts((current) => current.filter((product) => product.id !== id));
      } catch (requestError) {
        setError(requestError.message);
      }
    }
  };

  return (
    <div>
      <div className="admin-heading">
        <h2>Manage Products</h2>
        <Link to="/admin/add-product" className="btn">Add New Product</Link>
      </div>
      <div className="admin-panel">
        {error && <p className="form-error" role="alert">{error}</p>}
        {loading && <p className="page-state">Loading products…</p>}
        {products.map((product) => (
          <div key={product.id} className="admin-row">
            <div>
              <h3>{product.name}</h3>
              <p>₦{Number(product.price).toLocaleString()} · {product.category} · {product.location}</p>
            </div>
            <div className="admin-actions">
              <button
                onClick={() => navigate(`/admin/edit-product/${product.id}`)}
              >
                Edit Product
              </button>
              <button onClick={() => handleDelete(product.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageProducts;
