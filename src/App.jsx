
import React from "react";
import {
  Search,
  ShoppingCart,
  ChevronDown,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Home,
  Crown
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

      {/* HEADER - PRESERVED */}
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
          <a href="#shop">
            Shop <ChevronDown size={13} />
          </a>
          <a href="#offers">
            Combos & Offers <ChevronDown size={13} />
          </a>
          <a href="#about">About Us</a>
          <a href="#faqs">FAQs</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search products..."
          />
          <Search size={19} />
        </div>

        <button className="cart-button" aria-label="Shopping cart">
          <ShoppingCart size={25} />
          <span>0</span>
        </button>
      </header>

      {/* HERO SECTION */}
      <section className="hero" id="home">

        <div className="hero-room"></div>
        <div className="hero-overlay"></div>

        {/* LEFT CONTENT */}
        <div className="hero-content">

          <div className="eyebrow">
            <span></span>
            CLEANER HOME. HEALTHIER FAMILY.
            <span></span>
          </div>

          <h1>
            Safe & Hygiene
            <br />
            Floor Cleaner
          </h1>

          <p className="hero-subtitle">
            Powerful Cleaning. Long-Lasting Freshness.
          </p>

          {/* FEATURES */}
          <div className="features">

            <div className="feature">
              <div className="feature-icon">
                <Sparkles />
              </div>
              <span>
                Deep
                <br />
                Clean
              </span>
            </div>

            <div className="feature">
              <div className="feature-icon">
                <ShieldCheck />
              </div>
              <span>
                Safe for
                <br />
                Family
              </span>
            </div>

            <div className="feature">
              <div className="feature-icon">
                <Home />
              </div>
              <span>
                Long-Lasting
                <br />
                Fragrance
              </span>
            </div>

          </div>

          {/* REAL CLICKABLE BUTTON */}
          <a href="#shop" className="shop-button">
            Shop Now
            <ArrowRight size={23} strokeWidth={2.8} />
          </a>

        </div>

        {/* PRODUCT BOTTLES */}
        <div className="hero-products">

          <div className="bottle-stage">

            {products.map((product) => (
              <div
                className={`hero-bottle ${product.className}`}
                key={product.name}
              >
                <img
                  src={product.image}
                  alt={`${product.name} Floor Cleaner`}
                />
              </div>
            ))}

          </div>

        </div>

        {/* PREMIUM BADGE */}
        <div className="premium-badge">

          <div className="badge-inner">
            <Crown size={32} />

            <strong>
              Premium
              <br />
              Quality
            </strong>

            <div className="stars">
              ★★★★★
            </div>
          </div>

        </div>

        {/* RIGHT SIDE MESSAGE */}
        <div className="fresh-tag">
          <span>
            A Fresher Home
            <br />
            Starts Here...
          </span>
          <i></i>
        </div>

        {/* DECORATIVE FLOWERS */}
        <div className="flower-decoration rose-flower">
          🌹
        </div>

        <div className="flower-decoration white-flower">
          ✿
        </div>

        <div className="flower-decoration lemon-fruit">
          🍋
        </div>

      </section>

      {/* OTHER WEBSITE SECTIONS WILL COME BELOW */}

      <section id="shop" className="shop-placeholder">
        <h2>Explore Our Products</h2>
        <p>Choose your favourite fragrance.</p>
      </section>

    </main>
  );
}

export default App;
