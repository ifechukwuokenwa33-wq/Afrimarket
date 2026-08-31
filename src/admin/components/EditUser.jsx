import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import UserForm from "./UserForm";
import { api } from "../../services/api";

const EditUser = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    api.getUser(id).then(setUser).catch((requestError) => setError(requestError.message));
  }, [id]);

  const handleSubmit = async (changes) => {
    await api.updateUser(id, changes);
    navigate("/admin/manage-users");
  };

  if (error) return <p className="form-error" role="alert">Unable to load user: {error}</p>;
  if (!user) return <p className="page-state">Loading user…</p>;

  return (
    <div>
      <h2>Edit User</h2>
      <UserForm initialValues={user} onSubmit={handleSubmit} submitLabel="Update User" />
    </div>
  );
};

export default EditUser;
