import React from "react";
import { useNavigate } from "react-router-dom";
import ProductForm from "./ProductForm";
import { api } from "../../services/api";

const AddProduct = () => {
  const navigate = useNavigate();
  const handleSubmit = async (product) => {
    await api.createProduct({ ...product, dateAdded: new Date().toISOString() });
    navigate("/admin/manage-products");
  };

  return (
    <div>
      <h2>Add New Product</h2>
      <ProductForm onSubmit={handleSubmit} submitLabel="Add Product" />
    </div>
  );
};

export default AddProduct;
