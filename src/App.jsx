import { useEffect, useState } from 'react'
import { DotLottieReact } from '@lottiefiles/dotlottie-react'
import '@lottiefiles/dotlottie-wc'
import './index.css'
import './App.css'

const services = [
  {
    title: 'Custom Brick Fabrication',
    detail: 'Precision-molded clay bricks tailored to your project specs and timelines.',
  },
  {
    title: 'Bulk Supply Logistics',
    detail: 'On-time delivery with tracked loads and site-friendly drop-off windows.',
  },
  {
    title: 'Structural Consulting',
    detail: 'Material mixes, compressive strength guidance, and sample test batches.',
  },
]

const products = [
  { name: 'Classic Red Solid', spec: '12 MPa · 9x4x3 in', price: 'From $0.42/brick' },
  { name: 'Load-Bearing Hollow', spec: '10 MPa · 16x8x6 in', price: 'From $0.58/brick' },
  { name: 'ThermalMax Insulated', spec: '14 MPa · 16x8x6 in', price: 'From $0.76/brick' },
  { name: 'Paver Series Terra', spec: '8 MPa · 8x4x2 in', price: 'From $0.33/brick' },
]

const testimonials = [
  {
    quote: 'Their pavers leveled fast, zero breakage on-site, and the finish matched our renders perfectly.',
    name: 'Rashid Khan',
    role: 'Project Director, Horizon Builders',
  },
  {
    quote: 'Samples were delivered in 24 hours. Compressive strength reports were transparent and on-point.',
    name: 'Anita George',
    role: 'Lead Engineer, NorthBridge Infra',
  },
  {
    quote: 'We cut 2 days off schedule thanks to their tracked deliveries and pre-palletized packs.',
    name: 'Liam Patel',
    role: 'Site Manager, Axis Developments',
  },
]

function App() {
  const [navOpen, setNavOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 900)
    return () => clearTimeout(timer)
  }, [])

  const triggerToast = (message) => {
    setToast(message)
    setTimeout(() => setToast(''), 2600)
  }

  const handleQuote = () => {
    triggerToast('Quote request received — our team will follow up within 1 business day.')
  }

  return (
    <div className="page">
      <Navbar navOpen={navOpen} setNavOpen={setNavOpen} onQuote={handleQuote} />
      <main>
        <Hero onQuote={handleQuote} />
        <Stats />
        <Services />
        <Products loading={loading} onQuote={handleQuote} />
        <Testimonials />
        <ContactCTA onQuote={handleQuote} />
      </main>
      <Footer />
      <Toast message={toast} />
    </div>
  )
}

function Navbar({ navOpen, setNavOpen, onQuote }) {
  const closeMenu = () => setNavOpen(false)

  return (
    <header className="navbar">
      <div className="brand">Al Ameen Bricks</div>
      <nav className={`nav-links ${navOpen ? 'open' : ''}`}>
        <a href="#services" onClick={closeMenu}>Services</a>
        <a href="#products" onClick={closeMenu}>Products</a>
        <a href="#testimonials" onClick={closeMenu}>Testimonials</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
        <button className="ghost" onClick={() => { onQuote(); closeMenu() }}>
          Request Quote
        </button>
      </nav>
      <button className="menu-btn" aria-label="Toggle menu" onClick={() => setNavOpen(!navOpen)}>
        <span />
        <span />
        <span />
      </button>
      {navOpen && <div className="nav-overlay" onClick={() => setNavOpen(false)} />}
    </header>
  )
}

function Hero({ onQuote }) {
  return (
    <section className="hero">
      <div className="hero-text">
        <p className="eyebrow">Modern brick manufacturing</p>
        <h1>
          Durable bricks, <span>delivered right</span>
        </h1>
        <p className="lede">
          We produce high-strength, precision-molded bricks with zero-compromise quality control and
          scheduled deliveries you can trust.
        </p>
        <div className="actions">
          <button className="primary" onClick={onQuote}>
            Get a quote
          </button>
          <a className="link" href="#products">
            Browse products
          </a>
        </div>
        <div className="badges">
          <span>ISO-certified kilns</span>
          <span>Strength tested weekly</span>
          <span>Tracked logistics</span>
        </div>
      </div>
      <div className="hero-card">
        <div className="hero-metric">
          <div className="metric-number">18,000</div>
          <div className="metric-label">bricks fired per batch</div>
        </div>
        <div className="progress">
          <div className="progress-bar" style={{ width: '84%' }} />
        </div>
        <div className="hero-info">
          <span>Avg. compressive strength</span>
          <strong>12.4 MPa</strong>
        </div>
        <div className="hero-info">
          <span>Dispatch punctuality</span>
          <strong>98.2%</strong>
        </div>
      </div>
    </section>
  )
}

function Stats() {
  return (
    <section className="stats">
      <div className="stat">
        <div className="stat-number">24 hrs</div>
        <p className="stat-label">Sample batch turnaround</p>
      </div>
      <div className="stat">
        <div className="stat-number">+2.5M</div>
        <p className="stat-label">Bricks supplied last year</p>
      </div>
      <div className="stat">
        <div className="stat-number">3-stage</div>
        <p className="stat-label">Moisture and strength checks</p>
      </div>
      <div className="stat">
        <div className="stat-number">6 depots</div>
        <p className="stat-label">For leaner last-mile delivery</p>
      </div>
    </section>
  )
}

function Services() {
  const lottieSrc = `${import.meta.env.BASE_URL}building-bundle.lottie`

  return (
    <section id="services" className="section">
      <SectionHeader eyebrow="What we do" title="Purpose-built brick services" />
      <div className="services-layout">
        <div className="services-stack">
          {services.map((service) => (
            <article key={service.title} className="card service-card">
              <div className="pill">Dedicated team</div>
              <h3>{service.title}</h3>
              <p>{service.detail}</p>
              <button className="text-btn">Talk with operations →</button>
            </article>
          ))}
        </div>
        <div className="lottie-shell" aria-label="Manufacturing animation">
          <DotLottieReact src={lottieSrc} loop autoplay style={{ width: '100%', height: '100%' }} />
        </div>
      </div>
    </section>
  )
}

function Products({ loading, onQuote }) {
  return (
    <section id="products" className="section">
      <SectionHeader eyebrow="Brick lineup" title="Engineered for modern builds" />
      <div className="grid products">
        {loading
          ? Array.from({ length: 4 }).map((_, idx) => <SkeletonCard key={idx} />)
          : products.map((product) => (
              <article key={product.name} className="card product-card">
                <div className="pill pill-amber">In stock</div>
                <h3>{product.name}</h3>
                <p className="muted">{product.spec}</p>
                <div className="product-footer">
                  <span className="price">{product.price}</span>
                  <button className="ghost" onClick={onQuote}>
                    Request quote
                  </button>
                </div>
              </article>
            ))}
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <SectionHeader eyebrow="Trusted by builders" title="Feedback from the field" />
      <div className="grid testimonials">
        {testimonials.map((item) => (
          <blockquote key={item.name} className="card quote">
            <p>“{item.quote}”</p>
            <footer>
              <strong>{item.name}</strong>
              <span>{item.role}</span>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  )
}

function ContactCTA({ onQuote }) {
  return (
    <section id="contact" className="cta">
      <div>
        <p className="eyebrow">Ready to build</p>
        <h2>Let&apos;s schedule your next delivery</h2>
        <p className="lede">
          Share your quantities and site schedule. We will prepare a tailored material plan with delivery
          windows that keep your crews moving.
        </p>
      </div>
      <div className="cta-actions">
        <button className="primary" onClick={onQuote}>
          Request a quote
        </button>
        <button className="ghost" onClick={onQuote}>
          Call me back
        </button>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div>
        <div className="brand">Al Ameen Bricks</div>
        <p className="muted">Industrial-grade brick manufacturing with dependable logistics.</p>
      </div>
      <div className="footer-links">
        <a href="mailto:sales@alameen.brick">sales@alameen.brick</a>
        <span>+91 8080 123 222</span>
        <span>Mon–Sat · 8:00–18:00</span>
      </div>
    </footer>
  )
}

function SectionHeader({ eyebrow, title }) {
  return (
    <header className="section-header">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
    </header>
  )
}

function SkeletonCard() {
  return (
    <article className="card skeleton-card">
      <div className="skeleton pill" />
      <div className="skeleton title" />
      <div className="skeleton line" />
      <div className="skeleton footer" />
    </article>
  )
}

function Toast({ message }) {
  if (!message) return null
  return <div className="toast">{message}</div>
}

export default App
