import React from "react";
import { useNavigate } from "react-router-dom";
import UserForm from "./UserForm";
import { api } from "../../services/api";

const AddUser = () => {
  const navigate = useNavigate();
  const handleSubmit = async (user) => {
    await api.createUser(user);
    navigate("/admin/manage-users");
  };

  return (
    <div>
      <h2>Add Marketplace User</h2>
      <UserForm onSubmit={handleSubmit} submitLabel="Add User" />
    </div>
  );
};

export default AddUser;

      