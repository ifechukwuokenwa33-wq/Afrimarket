import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../../services/api";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.getUsers().then(setUsers).catch((requestError) => setError(requestError.message)).finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await api.deleteUser(id);
        setUsers((current) => current.filter((user) => user.id !== id));
      } catch (requestError) {
        setError(requestError.message);
      }
    }
  };

  return (
    <div>
      <div className="admin-heading">
        <h2>Manage Sellers &amp; Customers</h2>
        <Link to="/admin/add-user" className="btn">Add Marketplace User</Link>
      </div>
      <div className="admin-panel">
        {error && <p className="form-error" role="alert">{error}</p>}
        {loading && <p className="page-state">Loading users…</p>}
        {users.map((user) => (
          <div key={user.id} className="admin-row">
            <div>
              <h3>{user.name}</h3>
              <p>{user.email}</p>
            </div>
            <div className="admin-actions">
              <button
                onClick={() => navigate(`/admin/edit-user/${user.id}`)}
              >
                Edit
              </button>
              <button onClick={() => handleDelete(user.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageUsers;
