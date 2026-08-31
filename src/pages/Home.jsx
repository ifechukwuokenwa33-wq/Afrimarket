import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="home-hero-copy">
          <p className="eyebrow">LOCAL GOODS. REAL PEOPLE.</p>
          <h1>Good things are closer than you think.</h1>
          <p className="home-lead">Afrimarket is where your neighborhood meets its next great find. Discover thoughtfully listed products from sellers in your community.</p>
          <div className="home-actions">
            <Link to="/marketplace" className="btn">Explore Marketplace</Link>
            <Link to="/about" className="text-link">Our story <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <div className="home-hero-note">
          <span>01</span>
          <p>Discover products with a story, a place, and a person behind them.</p>
        </div>
      </section>

      <section className="home-local-note">
        <div className="home-local-copy">
          <p className="eyebrow">THE LOCAL DIFFERENCE</p>
          <h2>Every purchase can strengthen a neighborhood.</h2>
          <p>Afrimarket gives independent sellers a clear place to show what they make, restore, grow, and collect. It gives buyers a more thoughtful way to shop: closer to home, closer to the story, and closer to the people who made it possible.</p>
          <p className="home-local-signature">Small businesses. Useful objects. More meaningful connections.</p>
        </div>
        <div className="home-local-image">
          <img
            src="https://images.unsplash.com/photo-1481437156560-3205f6a55735?auto=format&fit=crop&w=1000&q=85"
            alt="A seller arranging fresh goods at a local market"
          />
        </div>
      </section>

      <section className="home-intro">
        <p className="eyebrow">A BETTER WAY TO SHOP LOCAL</p>
        <h2>Less scrolling. More finding.</h2>
        <p>Afrimarket makes local commerce clear and human. Browse what is available nearby, understand the details, and connect directly with the seller.</p>
      </section>

      <section className="home-pillars">
        <div className="home-pillar"><span>01</span><h3>Made nearby</h3><p>Find handmade goods, everyday essentials, and second-hand treasures from local sellers.</p></div>
        <div className="home-pillar"><span>02</span><h3>Details first</h3><p>Clear prices, conditions, locations, and availability help you shop with confidence.</p></div>
        <div className="home-pillar"><span>03</span><h3>People matter</h3><p>Meet the independent sellers and small businesses that make your community distinct.</p></div>
      </section>

      <section className="home-discover">
        <div className="home-discover-image">
          <img
            src="https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=1000&q=85"
            alt="Handmade goods arranged on a market table"
          />
        </div>
        <div className="home-discover-copy">
          <p className="eyebrow">A LITTLE OF EVERYTHING</p>
          <h2>Find pieces that make everyday life better.</h2>
          <p>Explore handmade fashion, practical electronics, furniture for your next space, home goods, fresh food, and well-loved pieces ready for a new home.</p>
          <ul>
            <li>Handmade and independent brands</li>
            <li>Pre-loved products worth a second look</li>
            <li>Useful goods from sellers near you</li>
          </ul>
          <Link to="/marketplace" className="text-link dark-link">Browse all categories <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="home-community-feature">
        <img
          src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=1600&q=85"
          alt="Fresh produce arranged at a local market"
        />
        <div className="home-community-overlay">
          <p className="eyebrow">FROM OUR COMMUNITY</p>
          <h2>Local has a look, a feel, and a flavor.</h2>
          <p>Afrimarket is a living collection of the things people around you are proud to make, sell, and share.</p>
        </div>
      </section>

      <section className="home-feature">
        <div>
          <p className="eyebrow">FOR CURIOUS BUYERS</p>
          <h2>Start with what is around you.</h2>
        </div>
        <div>
          <p>From a handwoven tote in Yaba to a reading desk in Ikeja, the best discoveries do not always need to travel far.</p>
          <Link to="/marketplace" className="btn">See Local Listings</Link>
        </div>
      </section>

      <section className="home-seller-cta">
        <p className="eyebrow">FOR LOCAL SELLERS</p>
        <h2>Have something worth sharing?</h2>
        <p>Put your products in front of people who value local businesses and thoughtful finds.</p>
        <Link to="/admin/add-product" className="btn">List a Product</Link>
      </section>
    </div>
  );
};

export default Home;
