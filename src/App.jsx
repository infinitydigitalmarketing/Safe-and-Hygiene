
import React from "react";
import {
  Search,
  ShoppingCart,
  ChevronDown
} from "lucide-react";
import "./App.css";

function App() {
  return (
    <main>
      {/* HEADER */}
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

      {/* HERO BANNER */}
      <section className="hero" id="home">

        <img
          src="/images/hero-banner.png"
          alt="Safe and Hygiene Floor Cleaner"
          className="hero-banner-image"
          fetchPriority="high"
        />

        {/* CLICKABLE SHOP NOW OVERLAY */}
        <a
          href="#shop"
          className="hero-shop-click"
          aria-label="Shop Now"
          title="Shop Now"
        ></a>

      </section>
    </main>
  );
}

export default App;
