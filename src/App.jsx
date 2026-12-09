import { useState } from "react";
import {
  ArrowRight, BadgeCheck, BarChart3, Camera, Check, ChevronDown,
  Clock3, Globe2, Instagram, MapPin, Menu, MessageCircle, Package,
  ShoppingBag, Smartphone, Store, X
} from "lucide-react";

const WHATSAPP_NUMBER = "919876543210"; // Replace with your WhatsApp number

const services = [
  {
    icon: Globe2,
    title: "A simple website",
    text: "A clean online home for your shop, products, timings and contact details."
  },
  {
    icon: MapPin,
    title: "Google Business Profile",
    text: "Help customers find your shop, see your hours and get directions."
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Business",
    text: "Set up your business profile, product catalogue and quick replies."
  },
  {
    icon: Camera,
    title: "Social media setup",
    text: "Get started with Instagram and Facebook using useful, consistent posts."
  },
  {
    icon: Package,
    title: "Digital catalogue",
    text: "Showcase your products and services in a shareable digital catalogue."
  },
  {
    icon: BarChart3,
    title: "Digital basics",
    text: "Understand online payments, customer enquiries and simple business insights."
  }
];

const steps = [
  ["01", "Tell us about your shop", "A short conversation about your business and what you need."],
  ["02", "We make a simple plan", "We suggest practical digital tools that fit your goals and budget."],
  ["03", "Get set up and learn", "We help you get started and show you how to manage it yourself."]
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", shop: "", need: "I want to take my shop online" });

  const whatsappLink = (message) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  function submitEnquiry(event) {
    event.preventDefault();
    const message = `Hello Digital Dukaan! My name is ${form.name}. My shop/business is ${form.shop}. I need help with: ${form.need}.`;
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="site-shell">
      <header className="header">
        <a className="brand" href="#home" aria-label="Digital Dukaan home">
          <span className="brand-mark"><Store size={21} /></span>
          <span>digital<span className="brand-accent">dukaan</span></span>
        </a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#services" onClick={() => setMenuOpen(false)}>What we do</a>
          <a href="#how" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Talk to us <ArrowRight size={16} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> DIGITAL HELP FOR LOCAL BUSINESSES</div>
            <h1>Your shop deserves<br />to be <span className="highlight">online.</span></h1>
            <p className="hero-text">We help local shopkeepers take their first steps into the digital world — simply, affordably, and with a real person by your side.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#contact">Make my shop digital <ArrowRight size={18} /></a>
              <a className="text-link" href="#services">Explore services <ArrowRight size={16} /></a>
            </div>
            <div className="trust-note"><span className="avatar-stack"><i>✓</i><i>₹</i><i>店</i></span><span>Practical help. Local business focus.</span></div>
          </div>
          <div className="hero-art" aria-label="Illustration of a local shop going digital">
            <div className="sun-shape" />
            <div className="floating-card card-top"><span className="mini-icon"><MapPin size={16} /></span><span><b>Find us online</b><small>Easy to discover</small></span><BadgeCheck className="verified" size={19} /></div>
            <div className="shop-illustration">
              <div className="shop-sign">YOUR SHOP</div>
              <div className="awning"><span /><span /><span /><span /><span /><span /></div>
              <div className="shop-front">
                <div className="window"><div className="shelf" /><div className="shelf lower" /><div className="plant">✿</div></div>
                <div className="door"><div className="door-glass" /><div className="knob" /></div>
              </div>
              <div className="shop-base" />
            </div>
            <div className="floating-card card-bottom"><span className="phone-icon"><Smartphone size={19} /></span><span><b>More customers</b><small>One tap away</small></span><span className="growth">↗</span></div>
            <div className="sparkle sparkle-one">✳</div><div className="sparkle sparkle-two">✦</div>
          </div>
        </section>

        <section className="stats-strip">
          <div><strong>Local first</strong><span>Made for neighbourhood businesses</span></div>
          <div><strong>Easy to use</strong><span>No technical knowledge needed</span></div>
          <div><strong>By your side</strong><span>Guidance from setup to handover</span></div>
        </section>

        <section className="section-wrap services-section" id="services">
          <div className="section-heading">
            <div><div className="eyebrow">WHAT WE CAN HELP WITH</div><h2>Small digital steps.<br /><span className="muted-heading">Big possibilities.</span></h2></div>
            <p>You don't need to do everything at once. Start with what will help your shop most.</p>
          </div>
          <div className="service-grid">
            {services.map(({ icon: Icon, title, text }, index) => (
              <article className="service-card" key={title}>
                <div className={`service-icon icon-${index}`}><Icon size={22} /></div>
                <h3>{title}</h3><p>{text}</p>
                <a href="#contact" aria-label={`Ask about ${title}`}>Let's talk <ArrowRight size={15} /></a>
              </article>
            ))}
          </div>
        </section>

        <section className="how-section" id="how">
          <div className="section-wrap how-inner">
            <div className="how-intro"><div className="eyebrow light-eyebrow">SIMPLE FROM DAY ONE</div><h2>Going digital<br />is easier <span>together.</span></h2><p>We keep things clear and explain every step in everyday language.</p><a className="button button-light" href="#contact">Start a conversation <ArrowRight size={17} /></a></div>
            <div className="steps">
              {steps.map(([number, title, text]) => <div className="step" key={number}><span className="step-number">{number}</span><div><h3>{title}</h3><p>{text}</p></div><Check className="step-check" size={20} /></div>)}
            </div>
          </div>
        </section>

        <section className="section-wrap about-section" id="about">
          <div className="about-symbol"><ShoppingBag size={38} /><span>+</span></div>
          <div><div className="eyebrow">WHY DIGITAL DUKAAN?</div><h2>Technology should<br />work for <span className="highlight">everyone.</span></h2></div>
          <p>Local shops are the heart of every neighbourhood. Our goal is to make useful digital tools accessible to shopkeepers — without jargon, confusion or unnecessary complexity.</p>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div className="contact-copy"><div className="eyebrow light-eyebrow">YOUR NEXT STEP STARTS HERE</div><h2>Let's bring your<br />shop <span>online.</span></h2><p>Tell us a little about your business. We'll get back to you and figure out the next step together.</p><div className="contact-promise"><Clock3 size={17} /> Friendly, no-pressure conversation</div></div>
            <form className="contact-form" onSubmit={submitEnquiry}>
              <h3>Tell us about your shop</h3>
              <label>Your name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Rahul" /></label>
              <label>Shop / business name<input required value={form.shop} onChange={e => setForm({ ...form, shop: e.target.value })} placeholder="e.g. Rahul General Stores" /></label>
              <label>What do you need help with?
                <select value={form.need} onChange={e => setForm({ ...form, need: e.target.value })}>
                  <option>I want to take my shop online</option><option>Google Business Profile</option><option>WhatsApp Business</option><option>Website or digital catalogue</option><option>Social media setup</option><option>I'm not sure yet</option>
                </select>
              </label>
              <button className="button button-dark form-submit" type="submit">Send enquiry on WhatsApp <ArrowRight size={17} /></button>
              <small>You'll be redirected to WhatsApp to send your message.</small>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark"><Store size={20} /></span><span>digital<span className="brand-accent">dukaan</span></span></a>
        <span>Making local businesses future-ready.</span>
        <a href={whatsappLink("Hello! I'd like to know more about Digital Dukaan.")} target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp us</a>
        <span className="copyright">© {new Date().getFullYear()} Digital Dukaan</span>
      </footer>
    </div>
  );
}

export default App;