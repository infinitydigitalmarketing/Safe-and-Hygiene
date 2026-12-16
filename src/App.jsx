
import { useState } from 'react'
import {
  ShoppingBag, Search, Menu, X, Plus, ArrowRight,
  Truck, ShieldCheck, Sparkles, CheckCircle, Trash2
} from 'lucide-react'

const offers = [
  { qty: 1, price: 175, old: 175, name: 'Starter Pack', tag: 'Try Us' },
  { qty: 2, price: 299, old: 350, name: 'Duo Pack', tag: 'Save ₹51' },
  { qty: 3, price: 449, old: 525, name: 'Family Pack', tag: 'Popular' },
  { qty: 5, price: 725, old: 875, name: 'Value Pack', tag: 'Save ₹150' },
  { qty: 10, price: 1399, old: 1750, name: 'Mega Pack', tag: 'Best Value' }
]

const products = [
  {
    name: 'Rose',
    desc: 'Refreshing floral fragrance',
    image: '/images/rose.webp',
    light: '#fff0f5'
  },
  {
    name: 'Jasmine',
    desc: 'Fresh & calming fragrance',
    image: '/images/jasmine.webp',
    light: '#eaf8ef'
  },
  {
    name: 'Lemon',
    desc: 'Energising citrus fragrance',
    image: '/images/lemon.webp',
    light: '#fff8df'
  }
]

function Bottle({ name, className = '' }) {
  const images = {
    Rose: '/images/rose.webp',
    Jasmine: '/images/jasmine.webp',
    Lemon: '/images/lemon.webp'
  }

  return (
    <img
      className={`real-bottle ${className}`}
      src={images[name]}
      alt={`Safe & Hygiene ${name} Floor Cleaner 1 Litre`}
    />
  )
}

export default function App() {
  const [cart, setCart] = useState([])
  const [drawer, setDrawer] = useState(false)
  const [mobile, setMobile] = useState(false)

  const count = cart.reduce((s, i) => s + i.qty, 0)
  const total = cart.reduce((s, i) => s + i.price, 0)

  function add(item) {
    setCart(old => {
      const found = old.find(x => x.id === item.id)

      return found
        ? old.map(x =>
            x.id === item.id
              ? { ...x, qty: x.qty + 1 }
              : x
          )
        : [...old, { ...item, qty: 1 }]
    })

    setDrawer(true)
  }

  function remove(id) {
    setCart(old => old.filter(x => x.id !== id))
  }

  function checkout() {
    if (!cart.length) return

    const message = `Hello Safe & Hygiene! I want to order:\n${cart
      .map(i => `${i.name} x ${i.qty} - ₹${i.price * i.qty}`)
      .join('\n')}\nTotal: ₹${total}\nPlease confirm my order.`

    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      '_blank'
    )
  }

  return (
    <div className="site">

      <div className="top-strip">
        ✨ PREMIUM FLOOR CARE • FREE DELIVERY ON ORDERS ₹499+
      </div>

      <header className="navbar">

        <a href="#" className="brand">
          <span className="brand-mark">S<span>&</span>H</span>
          <span>
            <b>SAFE & HYGIENE</b>
            <small>PREMIUM FLOOR CARE</small>
          </span>
        </a>

        <nav className={mobile ? 'nav-links open' : 'nav-links'}>
          <a href="#">Home</a>
          <a href="#products">Our Products</a>
          <a href="#offers">Combo Offers</a>
          <a href="#about">About Us</a>
        </nav>

        <div className="nav-actions">
          <button
            className="icon-btn"
            aria-label="Search products"
            onClick={() =>
              document.querySelector('#products').scrollIntoView({
                behavior: 'smooth'
              })
            }
          >
            <Search />
          </button>

          <button className="cart-btn" onClick={() => setDrawer(true)}>
            <ShoppingBag />
            <span>Cart</span>
            <b>{count}</b>
          </button>

          <button
            className="icon-btn mobile-menu"
            onClick={() => setMobile(!mobile)}
            aria-label="Toggle menu"
          >
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>

        {/* HERO SECTION */}

        <section className="hero">

          <div className="hero-copy">

            <div className="eyebrow">
              <Sparkles size={15} />
              A FRESHER KIND OF CLEAN
            </div>

            <h1>
              Make Every Step
              <br />
              Feel <em>Beautiful.</em>
            </h1>

            <p>
              Bring home the freshness of a beautifully clean floor
              with Safe & Hygiene premium floor cleaner.
            </p>

            <div className="hero-buttons">
              <a href="#products" className="primary-btn">
                Explore Products <ArrowRight size={17} />
              </a>

              <a href="#offers" className="text-btn">
                View Offers
              </a>
            </div>

            <div className="hero-trust">
              <span><ShieldCheck /> Everyday floor care</span>
              <span><Truck /> Pan India delivery</span>
            </div>

          </div>

          <div className="hero-art">

            <div className="hero-circle"></div>

            <div className="hero-sparkle s1">✦</div>
            <div className="hero-sparkle s2">✧</div>

            <div className="hero-bottles">

              <div className="hero-product back">
                <Bottle name="Jasmine" />
              </div>

              <div className="hero-product front">
                <Bottle name="Rose" />
              </div>

              <div className="hero-product back right">
                <Bottle name="Lemon" />
              </div>

            </div>

            <div className="hero-stamp">
              FRESHNESS
              <br />
              <b>EVERY DAY</b>
            </div>

          </div>
        </section>

        {/* BENEFITS */}

        <div className="benefits">

          <div>
            <ShieldCheck />
            <span>
              <b>Everyday Care</b>
              <small>For your floors</small>
            </span>
          </div>

          <div>
            <Sparkles />
            <span>
              <b>Fresh Fragrances</b>
              <small>Three lovely variants</small>
            </span>
          </div>

          <div>
            <Truck />
            <span>
              <b>Free Delivery</b>
              <small>On orders ₹499+</small>
            </span>
          </div>

          <div>
            <CheckCircle />
            <span>
              <b>Easy Ordering</b>
              <small>WhatsApp checkout</small>
            </span>
          </div>

        </div>

        {/* PRODUCTS */}

        <section className="section products-section" id="products">

          <div className="section-heading">
            <div>
              <span className="eyebrow">DISCOVER YOUR FAVOURITE</span>
              <h2>Freshness in Every <em>Bottle.</em></h2>
            </div>

            <p>
              Choose your favourite fragrance and bring a fresh
              feeling to your home.
            </p>
          </div>

          <div className="product-grid">

            {products.map(p => (
              <article className="product-card" key={p.name}>

                <div
                  className="product-visual"
                  style={{ background: p.light }}
                >
                  <span className="product-tag">1 LITRE</span>
                  <Bottle name={p.name} />
                </div>

                <div className="product-info">

                  <span className="product-category">
                    SAFE & HYGIENE
                  </span>

                  <h3>{p.name} Floor Cleaner</h3>
                  <p>{p.desc}</p>

                  <div className="product-bottom">
                    <strong>₹175</strong>

                    <button
                      onClick={() =>
                        add({
                          id: p.name,
                          name: p.name + ' Floor Cleaner',
                          price: 175
                        })
                      }
                    >
                      Add to Cart <Plus size={16} />
                    </button>
                  </div>

                </div>
              </article>
            ))}

          </div>
        </section>

        {/* COMBO OFFERS */}

        <section className="offer-section" id="offers">

          <div className="section-heading offer-heading">
            <div>
              <span className="eyebrow">MORE BOTTLES, MORE SAVINGS</span>
              <h2>Offers Worth <em>Grabbing.</em></h2>
            </div>

            <p>
              Stock up on freshness and save more with our
              special combo packs.
            </p>
          </div>

          <div className="offer-grid">

            {offers.map(o => (
              <article
                className={`offer-card ${o.qty === 3 ? 'popular' : ''}`}
                key={o.qty}
              >

                {o.qty === 3 && (
                  <div className="popular-label">MOST POPULAR</div>
                )}

                <span className="offer-tag">{o.tag}</span>

                <div className="offer-count">
                  {o.qty}
                  <small> BOTTLES</small>
                </div>

                <div className="offer-bottles">
                  {(o.qty === 1
                    ? ['Rose']
                    : o.qty === 2
                    ? ['Rose', 'Jasmine']
                    : o.qty === 3
                    ? ['Rose', 'Jasmine', 'Lemon']
                    : ['Rose', 'Jasmine', 'Lemon']
                  ).map((name, index) => (
                    <Bottle
                      key={name}
                      name={name}
                      className="mini-bottle"
                    />
                  ))}
                  {o.qty > 3 && (
                    <span className="extra-bottles">+{o.qty - 3}</span>
                  )}
                </div>

                <h3>{o.name}</h3>

                <div className="offer-price">₹{o.price.toLocaleString('en-IN')}</div>

                <del>₹{o.old.toLocaleString('en-IN')}</del>

                <p>
                  {o.qty === 1
                    ? 'Perfect to get started'
                    : `Save ₹${o.old - o.price}`}
                </p>

                <button
                  onClick={() =>
                    add({
                      id: 'combo-' + o.qty,
                      name: o.name + ' (' + o.qty + ' bottles)',
                      price: o.price
                    })
                  }
                >
                  Add Offer to Cart <ArrowRight size={16} />
                </button>

              </article>
            ))}

          </div>

          <p className="delivery-note">
            <Truck size={17} />
            Free delivery on orders of ₹499 and above.
          </p>

        </section>

        {/* ABOUT */}

        <section className="about-section" id="about">

          <div className="about-art">
            <div className="about-orbit"></div>
            <div className="about-symbol">S<span>&</span>H</div>
            <span className="about-caption">
              A FRESHER HOME STARTS HERE
            </span>
          </div>

          <div className="about-copy">

            <span className="eyebrow">
              THE SAFE & HYGIENE PROMISE
            </span>

            <h2>
              Thoughtful Care.
              <br />
              <em>Everyday Freshness.</em>
            </h2>

            <p>
              We believe a clean home starts with the little things.
              Safe & Hygiene brings you delightful fragrances and
              everyday floor care, made for the moments that matter.
            </p>

            <a href="#products" className="primary-btn">
              Explore Our Range <ArrowRight size={17} />
            </a>

          </div>
        </section>

        {/* REVIEWS */}

        <section className="review-section">

          <span className="eyebrow">
            A LITTLE LOVE FOR CLEAN HOMES
          </span>

          <h2>
            Fresh Floors. <em>Happy Homes.</em>
          </h2>

          <div className="review-stars">★★★★★</div>

          <p>
            Discover your favourite fragrance and make everyday
            cleaning feel a little more special.
          </p>

        </section>

      </main>

      {/* FOOTER */}

      <footer className="footer">

        <div className="footer-main">

          <div className="brand footer-brand">
            <span className="brand-mark">S<span>&</span>H</span>
            <span>
              <b>SAFE & HYGIENE</b>
              <small>PREMIUM FLOOR CARE</small>
            </span>
          </div>

          <p>A fresher feeling for every corner of your home.</p>

          <span className="footer-maker">
            Manufactured by Om Enterprises
          </span>

        </div>

        <div className="footer-bottom">
          <span>© 2026 Safe & Hygiene. All rights reserved.</span>
          <a href="#products">Shop Products ↑</a>
        </div>

      </footer>

      {/* CART DRAWER */}

      {drawer && (
        <div className="overlay" onClick={() => setDrawer(false)}>

          <aside
            className="cart-drawer"
            onClick={e => e.stopPropagation()}
          >

            <div className="drawer-head">
              <h2>Your Shopping Bag ({count})</h2>
              <button onClick={() => setDrawer(false)}>
                <X />
              </button>
            </div>

            {cart.length === 0 ? (

              <div className="empty-cart">
                <ShoppingBag size={48} />
                <h3>Your bag is waiting</h3>
                <p>Add your favourite products and combo offers.</p>
                <button onClick={() => setDrawer(false)}>
                  Continue Shopping
                </button>
              </div>

            ) : (

              <>
                <div className="cart-items">

                  {cart.map(i => (
                    <div className="cart-item" key={i.id}>

                      <div>
                        <b>{i.name}</b>
                        <small>Quantity: {i.qty}</small>
                      </div>

                      <strong>
                        ₹{(i.price * i.qty).toLocaleString('en-IN')}
                      </strong>

                      <button
                        onClick={() => remove(i.id)}
                        aria-label="Remove item"
                      >
                        <Trash2 size={17} />
                      </button>

                    </div>
                  ))}

                </div>

                <div className="cart-total">
                  <span>Subtotal</span>
                  <b>₹{total.toLocaleString('en-IN')}</b>
                </div>

                <div className="shipping-note">
                  {total >= 499
                    ? '🎉 You qualify for free delivery!'
                    : `Add ₹${499 - total} more for free delivery.`}
                </div>

                <button className="checkout-btn" onClick={checkout}>
                  Order on WhatsApp <ArrowRight />
                </button>

                <p className="checkout-hint">
                  Your order details will open in WhatsApp.
                  Confirm your delivery address there.
                </p>
              </>

            )}

          </aside>

        </div>
      )}

    </div>
  )
}
