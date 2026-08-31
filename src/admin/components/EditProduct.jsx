import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ProductForm from "./ProductForm";
import { api } from "../../services/api";

const EditProduct = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    api.getProduct(id).then(setProduct).catch((requestError) => setError(requestError.message));
  }, [id]);

  const handleSubmit = async (changes) => {
    await api.updateProduct(id, { ...changes, updatedAt: new Date().toISOString() });
    navigate("/admin/manage-products");
  };

  if (error) return <p className="form-error" role="alert">Unable to load product: {error}</p>;
  if (!product) return <p className="page-state">Loading product…</p>;

  return (
    <div>
      <h2>Edit Product</h2>
      <ProductForm initialValues={product} onSubmit={handleSubmit} submitLabel="Update Product" />
    </div>
  );
};

export default EditProduct;
