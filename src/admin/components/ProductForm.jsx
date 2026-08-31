import React, { useState } from "react";

const defaultValues = {
  name: "", description: "", price: "", imageUrl: "", seller: "",
  sellerEmail: "", category: "", location: "", condition: "New",
  stock: "1", status: "available",
};

const fields = [
  ["name", "Product Name", "text", true],
  ["imageUrl", "Image URL", "url", false],
  ["price", "Price (NGN)", "number", true],
  ["seller", "Seller", "text", true],
  ["sellerEmail", "Seller Email", "email", true],
  ["category", "Category", "text", true],
  ["location", "Location", "text", true],
  ["stock", "Available Quantity", "number", true],
];

export default function ProductForm({ initialValues = defaultValues, onSubmit, submitLabel }) {
  const [values, setValues] = useState({ ...defaultValues, ...initialValues });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const update = (event) => setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await onSubmit({ ...values, price: Number(values.price), stock: Number(values.stock) });
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <p className="form-error" role="alert">{error}</p>}
      {fields.slice(0, 1).map(([name, label, type, required]) => (
        <div className="form-field" key={name}><label htmlFor={`product-${name}`}>{label}</label><input id={`product-${name}`} name={name} type={type} value={values[name]} onChange={update} required={required} min={type === "number" ? 0 : undefined} /></div>
      ))}
      <div className="form-field"><label htmlFor="product-description">Description</label><textarea id="product-description" name="description" value={values.description} onChange={update} required /></div>
      {fields.slice(1).map(([name, label, type, required]) => (
        <div className="form-field" key={name}><label htmlFor={`product-${name}`}>{label}</label><input id={`product-${name}`} name={name} type={type} value={values[name]} onChange={update} required={required} min={type === "number" ? 0 : undefined} /></div>
      ))}
      <div className="form-field"><label htmlFor="product-condition">Condition</label><select id="product-condition" name="condition" value={values.condition} onChange={update}><option value="New">New</option><option value="Like New">Like New</option><option value="Used">Used</option></select></div>
      <div className="form-field"><label htmlFor="product-status">Status</label><select id="product-status" name="status" value={values.status} onChange={update}><option value="available">Available</option><option value="sold out">Sold out</option><option value="hidden">Hidden</option></select></div>
      <button type="submit" disabled={submitting}>{submitting ? "Saving…" : submitLabel}</button>
    </form>
  );
}