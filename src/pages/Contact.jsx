import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { apiRequest } from "../services/api";

const Contact = () => {
  const [searchParams] = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", topic: "general", message: "" });

  useEffect(() => {
    const productRef = searchParams.get("product");
    if (productRef) {
      setFormData((prev) => ({ ...prev, message: `Hi, I'm enquiring about "${productRef}".\n\n${prev.message}` }));
    }
  }, [searchParams]);

  const update = (event) => setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await apiRequest("/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, submittedAt: new Date().toISOString() }),
      });
      setSubmitted(true);
    } catch (submitError) {
      setError(submitError.message);
      setSubmitting(false);
    }
  };

  return (
    <div className="info-page contact-page">
      <section className="info-hero contact-hero">
        <p className="eyebrow">WE ARE HERE TO HELP</p>
        <h1>Questions, ideas, or a great product to share?</h1>
        <p>Reach out to the MarketHub team. We read every message and aim to reply within one business day.</p>
      </section>

      <section className="contact-layout">
        <div className="contact-details">
          <p className="eyebrow">GET IN TOUCH</p>
          <h2>Let's make local shopping better.</h2>
          <p>Whether you need help with a listing, want to report a concern, or have an idea for the marketplace, our team is ready to listen.</p>
          <dl>
            <div><dt>Email</dt><dd>hello@afrimarket.local</dd></div>
            <div><dt>Response time</dt><dd>Within one business day</dd></div>
            <div><dt>Community hours</dt><dd>Monday - Friday, 9:00 - 17:00</dd></div>
          </dl>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          {submitted ? (
            <div className="form-success" role="status">
              <p className="eyebrow">MESSAGE RECEIVED</p>
              <h2>Thanks for reaching out.</h2>
              <p>We have your message and will get back to you soon.</p>
              <button type="button" onClick={() => setSubmitted(false)}>Send another message</button>
            </div>
          ) : (
            <>
              {error && <p className="form-error" role="alert">{error}</p>}
              <div className="form-field">
                <label htmlFor="contact-name">Your name</label>
                <input id="contact-name" name="name" type="text" value={formData.name} onChange={update} required />
              </div>
              <div className="form-field">
                <label htmlFor="contact-email">Email address</label>
                <input id="contact-email" name="email" type="email" value={formData.email} onChange={update} required />
              </div>
              <div className="form-field">
                <label htmlFor="contact-topic">What can we help with?</label>
                <select id="contact-topic" name="topic" value={formData.topic} onChange={update}>
                  <option value="general">General question</option>
                  <option value="listing">Product listing</option>
                  <option value="report">Report a concern</option>
                  <option value="partnership">Partnership</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="contact-message">Your message</label>
                <textarea id="contact-message" name="message" value={formData.message} onChange={update} required />
              </div>
              <button type="submit" disabled={submitting}>{submitting ? "Sending…" : "Send Message"}</button>
            </>
          )}
        </form>
      </section>

      <section className="contact-faq">
        <p className="eyebrow">QUICK ANSWERS</p>
        <h2>Before you write</h2>
        <div className="faq-list">
          <div><h3>How do I become a seller?</h3><p>Use the seller tools in the admin area to create and manage product listings.</p></div>
          <div><h3>Can I buy directly on Afrimarket?</h3><p>Afrimarket helps you discover products and contact sellers. Payment and handoff details are arranged directly with each seller.</p></div>
          <div><h3>How do I report a listing?</h3><p>Send us the product name and a short explanation using the form above so our team can review it.</p></div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
