import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="info-page">
      <section className="info-hero about-hero">
        <p className="eyebrow">THE AFRIMARKET STORY</p>
        <h1>Local commerce should feel personal again.</h1>
        <p>Afrimarket brings trusted local sellers and curious buyers together in one clear, community-first marketplace.</p>
      </section>

      <section className="story-section">
        <div>
          <p className="eyebrow">WHY WE EXIST</p>
          <h2>Better finds start closer to home.</h2>
        </div>
        <div className="story-copy">
          <p>Big marketplaces can make local shopping feel anonymous. Afrimarket is built for the opposite experience: discover useful products, understand where they come from, and connect with the person selling them.</p>
          <p>From handmade pieces to everyday essentials, every listing helps local businesses and independent sellers reach people nearby.</p>
        </div>
      </section>

      <section className="steps-section">
        <div className="section-heading">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>A simpler way to shop locally.</h2>
        </div>
        <div className="steps-grid">
          <div className="step-item"><span>01</span><h3>Discover</h3><p>Search products by name, category, condition, or location.</p></div>
          <div className="step-item"><span>02</span><h3>Compare</h3><p>Review the price, description, availability, and seller details.</p></div>
          <div className="step-item"><span>03</span><h3>Connect</h3><p>Contact the seller directly and arrange the next step with confidence.</p></div>
        </div>
      </section>

      <section className="values-section">
        <div className="section-heading">
          <p className="eyebrow">OUR PROMISE</p>
          <h2>Built around trust.</h2>
        </div>
        <div className="values-list">
          <div><h3>Clear listings</h3><p>Useful product details help buyers make informed decisions.</p></div>
          <div><h3>Local first</h3><p>Every connection supports sellers and communities close to you.</p></div>
          <div><h3>Human contact</h3><p>Real seller information keeps the marketplace personal and accountable.</p></div>
        </div>
      </section>

      <section className="info-cta">
        <h2>Ready to find your next favorite thing?</h2>
        <Link to="/" className="btn">Browse Products</Link>
      </section>
    </div>
  );
};

export default About;
