import React, { useState } from "react";

export default function UserForm({ initialValues = { name: "", email: "" }, onSubmit, submitLabel }) {
  const [values, setValues] = useState(initialValues);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const update = (event) => setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await onSubmit(values);
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="form-field"><label htmlFor="user-name">Name</label><input id="user-name" name="name" value={values.name} onChange={update} required /></div>
      <div className="form-field"><label htmlFor="user-email">Email</label><input id="user-email" name="email" type="email" value={values.email} onChange={update} required /></div>
      <button type="submit" disabled={submitting}>{submitting ? "Saving…" : submitLabel}</button>
    </form>
  );
}