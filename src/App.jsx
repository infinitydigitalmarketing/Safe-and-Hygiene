
import React from "react";
import {
  Search,
  ShoppingCart,
  ChevronDown,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Home,
  Crown,
  Leaf,
  Star
} from "lucide-react";

import "./App.css";

const products = [
  {
    name: "Rose",
    image: "/images/rose.webp",
    className: "rose"
  },
  {
    name: "Jasmine",
    image: "/images/jasmine.webp",
    className: "jasmine"
  },
  {
    name: "Lemon",
    image: "/images/lemon.webp",
    className: "lemon"
  }
];

function App() {
  return (
    <main>

      {/* HEADER - KEEP SAME */}
      <header className="navbar">

        <div className="brand">
          <img
            src="/images/om-enterprises-logo.png"
            alt="Om Enterprises"
            className="company-logo"
          />
        </div>

        <div className="brand-divider"></div>

        <img
          src="/images/safe-hygiene-logo.png"
          alt="Safe and Hygiene"
          className="hygiene-logo-img"
        />

        <nav className="navigation">
          <a className="active" href="#home">Home</a>
          <a href="#shop">Shop <ChevronDown size={13} /></a>
          <a href="#offers">Combos & Offers <ChevronDown size={13} /></a>
          <a href="#about">About Us</a>
          <a href="#faqs">FAQs</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="search-box">
          <input type="text" placeholder="Search products..." />
          <Search size={19} />
        </div>

        <button className="cart-button" aria-label="Shopping cart">
          <ShoppingCart size={25} />
          <span>0</span>
        </button>

      </header>

      {/* PREMIUM HERO SECTION */}
      <section className="hero" id="home">

        {/* BACKGROUND DECORATION */}
        <div className="hero-bg">
          <div className="bg-circle circle-one"></div>
          <div className="bg-circle circle-two"></div>
          <div className="bg-circle circle-three"></div>
          <div className="bg-glow"></div>
          <div className="floor-line"></div>
        </div>

        {/* LEFT CONTENT */}
        <div className="hero-content">

          <div className="hero-eyebrow">
            <span className="eyebrow-line"></span>
            <Leaf size={15} />
            PREMIUM HOME CARE COLLECTION
          </div>

          <h1>
            A Cleaner Home.
            <br />
            <span>A Fresher Life.</span>
          </h1>

          <p className="hero-description">
            Experience the perfect blend of powerful cleaning
            and refreshing fragrances with Safe & Hygiene
            Floor Cleaner.
          </p>

          {/* BENEFITS */}
          <div className="hero-features">

            <div className="hero-feature">
              <div className="feature-icon">
                <Sparkles size={21} />
              </div>
              <div>
                <strong>Deep Cleaning</strong>
                <small>Everyday freshness</small>
              </div>
            </div>

            <div className="hero-feature">
              <div className="feature-icon">
                <ShieldCheck size={21} />
              </div>
              <div>
                <strong>Easy to Use</strong>
                <small>Simple floor care</small>
              </div>
            </div>

            <div className="hero-feature">
              <div className="feature-icon">
                <Home size={21} />
              </div>
              <div>
                <strong>Fresh Fragrance</strong>
                <small>For your home</small>
              </div>
            </div>

          </div>

          {/* REAL CLICKABLE BUTTON */}
          <div className="hero-actions">

            <a href="#shop" className="hero-shop-button">
              Shop Now
              <ArrowRight size={19} />
            </a>

            <div className="hero-trust">
              <div className="trust-stars">
                <Star fill="currentColor" size={13} />
                <Star fill="currentColor" size={13} />
                <Star fill="currentColor" size={13} />
                <Star fill="currentColor" size={13} />
                <Star fill="currentColor" size={13} />
              </div>
              <span>Made for Everyday Cleaning</span>
            </div>

          </div>

        </div>

        {/* RIGHT PRODUCT DISPLAY */}
        <div className="hero-products">

          <div className="product-glow"></div>

          {/* PREMIUM BADGE */}
          <div className="premium-badge">
            <Crown size={27} />
            <strong>PREMIUM</strong>
            <span>QUALITY</span>
            <div className="badge-stars">★★★★★</div>
          </div>

          {/* BOTTLES */}
          <div className="bottle-stage">

            {products.map((product, index) => (
              <div
                className={`hero-bottle ${product.className}`}
                key={product.name}
              >
                <img
                  src={product.image}
                  alt={`${product.name} Safe and Hygiene Floor Cleaner`}
                />

                <span className="bottle-name">
                  {product.name}
                </span>
              </div>
            ))}

          </div>

          {/* DECORATIVE FLOOR */}
          <div className="product-floor"></div>

          <div className="fresh-note">
            <Sparkles size={17} />
            <span>
              A Fresher Home
              <strong>Starts Here</strong>
            </span>
          </div>

        </div>

      </section>

    </main>
  );
}

export default App;
